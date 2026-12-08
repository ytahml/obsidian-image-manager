import type { RequestUrlParam, RequestUrlResponse } from 'obsidian';
import { describe, expect, it, vi } from 'vitest';
import type { GitHubConfig, ImageHostingConfig } from '../src/types';
import { GitHubUploader } from '../src/uploaders/github';
import { GitHubRemoteObjectProvider } from '../src/remote/providers/github-remote';
import { RemoteRequestClient } from '../src/remote/request';
import { createRemoteObjectReferenceLookup, indexRemoteReference } from '../src/remote/object-reference-matcher';
import { getRemoteDeleteConfigFingerprint } from '../src/remote/delete-policy';

vi.mock('obsidian', () => ({ requestUrl: vi.fn() }));

const root = '1'.repeat(40);
const images = '2'.repeat(40);
const nested = '3'.repeat(40);
const blob = '4'.repeat(40);
const changed = '5'.repeat(40);
const file = '角 #?.png';
const bytes = new Uint8Array([128, 255, 0, 1]).buffer;
const branch = 'assets/current';
const raw = 'https://raw.githubusercontent.com/example';
let repositoryNumber = 0;

function config(): ImageHostingConfig {
    return {
        id: 'github', name: 'GitHub', type: 'github', enabled: true, uploadPath: '', urlPrefix: '',
        config: { owner: 'example', repository: `images-${++repositoryNumber}`, branch, directory: 'images', secretId: 'github-test' },
        remoteManagement: { enabled: true, prefix: '', pageSize: 100, previewMode: 'viewport', previewAccess: 'public', publicUrlAliases: [] },
    };
}

function directory(path: string, sha: string) {
    return { path, sha, type: 'tree', mode: '040000' };
}

function image(path: string, sha = blob) {
    return { path, sha, type: 'blob', mode: '100644', size: bytes.byteLength };
}

function reply(status: number, json: unknown, buffer = new ArrayBuffer(0), headers: Record<string, string> = {}): RequestUrlResponse {
    return { status, json, headers, text: JSON.stringify(json), arrayBuffer: buffer };
}

function fixture(config: ImageHostingConfig, options: {
    entries?: ReturnType<typeof image>[];
    private?: boolean;
    cutTree?: boolean;
    fileData?: ArrayBuffer;
    change?: (request: RequestUrlParam) => RequestUrlResponse | Promise<RequestUrlResponse>;
} = {}) {
    const { repository } = config.config as GitHubConfig;
    const base = `https://api.github.com/repos/example/${repository}`;
    const fetch = vi.fn(async (request: RequestUrlParam) => {
        expect(request.url.startsWith(base)).toBe(true);
        expect(request.headers?.Authorization).toBe('Bearer test-secret');
        const path = request.url.slice(base.length);
        if (request.method === 'PUT' || request.method === 'DELETE') {
            return options.change?.(request) ?? reply(request.method === 'PUT' ? 201 : 200, {});
        }
        if (path === '' || path === '/branches/assets%2Fcurrent') {
            expect(request.headers?.['Cache-Control']).toBe('no-cache');
            if (path) return reply(200, { commit: { commit: { tree: { sha: root } } } });
            return reply(200, { private: options.private ?? false, visibility: options.private ? 'private' : 'public' });
        }
        if (path === `/git/trees/${root}`) return reply(200, { truncated: false, tree: [directory('images', images), image('outside.png')] });
        if (path === `/git/trees/${images}`) return reply(200, {
            truncated: options.cutTree ?? false,
            tree: [directory('nested', nested), ...(options.entries ?? []), { ...image('link.png'), mode: '120000' }],
        });
        if (path === `/git/trees/${nested}`) return reply(200, { truncated: false, tree: [image('one.png'), image('two.png')] });
        if (path === `/git/blobs/${blob}`) {
            expect(request.headers?.Accept).toBe('application/vnd.github.raw+json');
            return reply(200, null, options.fileData ?? bytes);
        }
        throw new Error('Unexpected request');
    });
    const requester = new RemoteRequestClient(fetch);
    const secret = vi.fn(() => 'test-secret');
    const writes = () => fetch.mock.calls.map(([request]) => request).filter((request) => ['PUT', 'DELETE'].includes(request.method ?? ''));
    return { requester, secret, writes, fetch };
}

function parseBody(body: RequestUrlParam['body']): unknown {
    if (typeof body !== 'string') throw new Error('Expected a JSON request body');
    return JSON.parse(body) as unknown;
}

describe('GitHub public image hosting', () => {
    it('creates only within the image directory and returns a credential-free branch URL', async () => {
        const target = config();
        const f = fixture(target);
        const uploader = new GitHubUploader(target, 'images/{filename}.{ext}', f.secret, f.requester);
        const result = await uploader.upload(bytes, file);
        expect(result).toMatchObject({
            success: true, objectKey: file,
            url: `${raw}/${(target.config as GitHubConfig).repository}/refs/heads/${branch}/images/%E8%A7%92%20%23%3F.png`,
        });
        const [request] = f.writes();
        expect(request?.url).toMatch(/\/contents\/images\/%E8%A7%92%20%23%3F\.png$/);
        expect(parseBody(request?.body)).toEqual({ branch, message: 'Add image', content: 'gP8AAQ==' });
        expect(f.secret).toHaveBeenCalledWith('github-test');
    });

    it('reuses identical bytes and refuses to overwrite a different blob', async () => {
        const target = config();
        const f = fixture(target, { entries: [image(file)] });
        const uploader = new GitHubUploader(target, '{filename}.{ext}', f.secret, f.requester);
        expect(await uploader.upload(bytes, file)).toMatchObject({ success: true, objectKey: file });
        expect(await uploader.upload(new Uint8Array([1]).buffer, file)).toMatchObject({ success: false, retryable: false });
        expect(f.writes()).toEqual([]);
    });

    it('serializes separate uploader instances targeting the same repository', async () => {
        const target = config();
        const entries: ReturnType<typeof image>[] = [];
        let startWrite!: () => void;
        let finishWrite!: () => void;
        const started = new Promise<void>((resolve) => { startWrite = resolve; });
        const release = new Promise<void>((resolve) => { finishWrite = resolve; });
        const f = fixture(target, { entries, change: async () => {
            startWrite();
            await release;
            entries.push(image(file));
            return reply(201, {});
        } });
        const upload = () => new GitHubUploader(target, '{filename}.{ext}', f.secret, f.requester).upload(bytes, file);
        const first = upload();
        await started;
        const requestsBeforeSecond = f.fetch.mock.calls.length;
        const second = upload();
        try {
            await new Promise<void>((resolve) => {
                const channel = new MessageChannel();
                channel.port1.onmessage = () => {
                    channel.port1.close();
                    channel.port2.close();
                    resolve();
                };
                channel.port2.postMessage(null);
            });
            expect(f.fetch.mock.calls.length).toBe(requestsBeforeSecond);
        } finally {
            finishWrite();
        }
        expect(await Promise.all([first, second])).toEqual([
            expect.objectContaining({ success: true, objectKey: file }),
            expect.objectContaining({ success: true, objectKey: file }),
        ]);
        expect(f.writes()).toHaveLength(1);
    });

    it('recognizes a successful create whose HTTP response was lost', async () => {
        const target = config();
        const entries: ReturnType<typeof image>[] = [];
        const f = fixture(target, { entries, change: () => {
            entries.push(image(file));
            throw new Error('connection closed');
        } });
        const uploader = new GitHubUploader(target, '{filename}.{ext}', f.secret, f.requester);
        expect(await uploader.upload(bytes, file)).toMatchObject({ success: true, objectKey: file });
        expect(f.writes()).toHaveLength(1);
    });

    it('rejects private repositories and paths escaping the configured directory', async () => {
        const target = config();
        const f = fixture(target, { private: true });
        const upload = new GitHubUploader(target, '{filename}.{ext}', f.secret, f.requester);
        const escape = new GitHubUploader(target, 'nested/../{filename}.{ext}', f.secret, f.requester);
        expect(await upload.upload(bytes, file)).toMatchObject({ success: false, retryable: false });
        expect(await escape.upload(bytes, file)).toMatchObject({ success: false, retryable: false });
        const remote = new GitHubRemoteObjectProvider(target, f.secret, f.requester);
        await expect(remote.listObjects({ prefix: '', limit: 20 })).rejects.toMatchObject({ code: 'permission' });
        expect(f.writes()).toEqual([]);
    });

    it('resumes a scoped tree across provider instances, lists directories, and ignores symlinks', async () => {
        const target = config();
        const f = fixture(target, { entries: [image(file)] });
        const provider = () => new GitHubRemoteObjectProvider(target, f.secret, f.requester);
        const objects: string[] = [];
        let cursor: string | undefined;
        for (let page = 0; page < 6; page++) {
            const result = await provider().listObjects({ prefix: '', limit: 1, cursor });
            objects.push(...result.objects.map((object) => object.key));
            cursor = result.nextCursor;
            if (!result.isTruncated) break;
        }
        expect(cursor).toBeUndefined();
        expect(objects).toEqual(['nested/one.png', 'nested/two.png', file]);
        expect(await provider().listFolders({ prefix: '', limit: 10 })).toEqual({ prefixes: ['nested'], isTruncated: false });
        expect(await provider().listObjects({ prefix: 'nested', limit: 10 })).toMatchObject({
            objects: [{ key: 'nested/one.png', etag: blob, size: bytes.byteLength }, { key: 'nested/two.png' }], isTruncated: false,
        });
    });

    it('fails closed when the upstream tree is incomplete', async () => {
        const target = config();
        const f = fixture(target, { cutTree: true });
        const remote = new GitHubRemoteObjectProvider(target, f.secret, f.requester);
        await expect(remote.listObjects({ prefix: '', limit: 20 })).rejects.toMatchObject({ code: 'parsing' });
    });

    it('maps public and historical URL bases to the same relative key', async () => {
        const target = config();
        target.urlPrefix = 'cdn.example.test/pictures';
        target.remoteManagement!.publicUrlAliases = ['https://old.example.test/'];
        const remote = new GitHubRemoteObjectProvider(target);
        const object = { hostingId: target.id, key: 'space #.png', size: 1, etag: blob };
        const preview = await remote.createPreviewUrl(object);
        expect(preview).toEqual({ access: 'public', url: 'https://cdn.example.test/pictures/space%20%23.png' });
        for (const url of [preview.url, 'https://old.example.test/space%20%23.png',
            `${raw}/${(target.config as GitHubConfig).repository}/refs/heads/${branch}/images/space%20%23.png`]) {
            const reference = indexRemoteReference(url, 'markdown-image');
            expect(reference).not.toBeNull();
            const lookup = createRemoteObjectReferenceLookup(remote.referenceMapping, [reference!], { isComplete: true });
            expect(lookup.classify(object)).toBe('referenced');
        }
    });

    it('writes a delete commit with the scanned blob SHA and rechecks eligibility before sending', async () => {
        const target = config();
        const f = fixture(target, { entries: [image(file), image('drift.png', changed)] });
        const remote = new GitHubRemoteObjectProvider(target, f.secret, f.requester);
        const object = { hostingId: target.id, key: file, size: bytes.byteLength, etag: blob };
        const current = vi.fn().mockReturnValueOnce(true).mockReturnValueOnce(false);
        expect(await remote.deleteObject(object, current)).toMatchObject({ success: false, failureCode: 'precondition' });
        expect(await remote.deleteObject({ ...object, key: 'drift.png' })).toMatchObject({ success: false, failureCode: 'precondition' });
        expect(f.writes()).toEqual([]);
        expect(await remote.deleteObject(object, () => true)).toMatchObject({ success: true, status: 200, deletionKind: 'unknown' });
        expect(parseBody(f.writes()[0]?.body)).toEqual({ branch, message: 'Remove image', sha: blob });
        const before = getRemoteDeleteConfigFingerprint(target);
        (target.config as GitHubConfig).branch = 'other';
        expect(getRemoteDeleteConfigFingerprint(target)).not.toBe(before);
    });

    it('stops issuing requests during a GitHub rate limit and keeps provider data out of the result', async () => {
        const target = config();
        const f = fixture(target, { change: () => reply(429, { message: 'private provider body' }, undefined, { 'Retry-After': '60' }) });
        const upload = new GitHubUploader(target, '{filename}.{ext}', f.secret, f.requester);
        expect(await upload.upload(bytes, file)).toMatchObject({ success: false, retryable: false, error: 'GitHub HTTP 429' });
        const previous = f.fetch.mock.calls.length;
        expect(await upload.upload(bytes, file)).toMatchObject({ success: false, retryable: false });
        expect(f.fetch.mock.calls.length).toBe(previous);
    });
});
