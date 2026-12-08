import type { GitHubConfig, ImageHostingConfig } from '../../types';
import { GitHubClient, isGitHubSha, isRegularFile } from '../../github/client';
import { githubPublicBase, githubPublicUrl, githubReferenceBases, isGitHubPath, type ResolveSecret } from '../../github/config';
import { normalizePublicUrlBase } from '../../uploaders/public-url';
import { isKeyInRemotePrefix } from '../delete-policy';
import { RemoteProviderError } from '../errors';
import { getRemoteManagementConfig, isValidPublicUrlAlias } from '../management-settings';
import type { RemoteObjectProvider } from '../provider';
import type { RemoteRequestClient } from '../request';
import type { RemoteCapability, RemoteDeleteResult, RemoteFolderListPage, RemoteFolderListRequest, RemoteListPage, RemoteListRequest, RemoteObject, RemotePreviewUrl, RemoteUrlMapping } from '../types';

interface TreeFrame {
    sha: string;
    prefix: string;
    offset: number;
}

export class GitHubRemoteObjectProvider implements RemoteObjectProvider {
    readonly capabilities: ReadonlySet<RemoteCapability> = new Set(['list', 'folders', 'preview', 'delete']);
    readonly referenceMapping: RemoteUrlMapping;
    private readonly client: GitHubClient;

    constructor(private readonly config: ImageHostingConfig, resolveSecret?: ResolveSecret, request?: RemoteRequestClient) {
        const github = config.config as GitHubConfig;
        this.client = new GitHubClient(github, resolveSecret, request);
        const primary = githubPublicBase(config);
        this.referenceMapping = {
            hostingId: config.id,
            urlPrefix: primary,
            publicUrlAliases: primary ? [...new Set([
                ...githubReferenceBases(github),
                ...getRemoteManagementConfig(config).publicUrlAliases.filter(isValidPublicUrlAlias).map(normalizePublicUrlBase),
            ])] : [],
        };
    }

    async listObjects(request: RemoteListRequest): Promise<RemoteListPage> {
        const frames = request.cursor ? readCursor(request.cursor, request.prefix) : await this.start(request.prefix);
        const objects: RemoteObject[] = [];
        const frame = frames[frames.length - 1];
        if (!frame) return { objects, isTruncated: false };

        const tree = await this.client.tree(frame.sha);
        // Walk one tree per page so nested scans can stop or resume between requests.
        const limit = pageLimit(request.limit);
        while (frame.offset < tree.length && objects.length < limit) {
            const entry = tree[frame.offset++]!;
            const key = frame.prefix ? `${frame.prefix}/${entry.path}` : entry.path;
            if (!isGitHubPath(key)) continue;
            if (entry.type === 'tree') {
                frames.push({ sha: entry.sha, prefix: key, offset: 0 });
                break;
            }
            if (isRegularFile(entry)) {
                if (typeof entry.size !== 'number' || !Number.isSafeInteger(entry.size) || entry.size < 0) {
                    throw new RemoteProviderError('parsing');
                }
                objects.push({ hostingId: this.config.id, key, etag: entry.sha, size: entry.size });
            }
        }
        if (frames[frames.length - 1] === frame && frame.offset >= tree.length) frames.pop();
        return { objects, ...pageCursor(frames) };
    }

    async listFolders(request: RemoteFolderListRequest): Promise<RemoteFolderListPage> {
        const frames = request.cursor ? readCursor(request.cursor, request.prefix) : await this.start(request.prefix);
        const frame = frames[0];
        if (!frame) return { prefixes: [], isTruncated: false };
        if (frames.length !== 1 || frame.prefix !== request.prefix) throw new RemoteProviderError('parsing');
        const tree = await this.client.tree(frame.sha);
        const folders = tree.filter((entry) => entry.type === 'tree' && isGitHubPath(entry.path));
        const end = frame.offset + pageLimit(request.limit);
        const prefixes = folders.slice(frame.offset, end).map((entry) =>
            frame.prefix ? `${frame.prefix}/${entry.path}` : entry.path,
        );
        frame.offset = end;
        return { prefixes, ...pageCursor(end < folders.length ? frames : []) };
    }

    createPreviewUrl(object: RemoteObject): Promise<RemotePreviewUrl> {
        if (!this.validObject(object)) return Promise.reject(new RemoteProviderError('configuration'));
        return Promise.resolve({ url: githubPublicUrl(this.config, object.key), access: 'public' });
    }

    async deleteObject(object: RemoteObject, beforeWrite?: () => boolean): Promise<RemoteDeleteResult> {
        const key = object.key;
        const { enabled, prefix } = getRemoteManagementConfig(this.config);
        const sha = object.etag;
        if (!enabled || !this.validObject(object) || !isKeyInRemotePrefix(key, prefix) || !isGitHubSha(sha)) {
            return { key, success: false, failureCode: 'precondition' };
        }
        try {
            const written = await this.client.mutate(() => this.client.write(key, { sha }, async () => {
                if (beforeWrite && !beforeWrite()) return false;
                const current = await this.client.find(`${this.client.config.directory}/${key}`);
                return Boolean(current && isRegularFile(current) && current.sha === sha && (!beforeWrite || beforeWrite()));
            }));
            return written ? { key, success: true, status: 200, deletionKind: 'unknown' } :
                { key, success: false, failureCode: 'precondition' };
        } catch (error) {
            if (!(error instanceof RemoteProviderError)) return { key, success: false, failureCode: 'unknown' };
            return {
                key,
                success: false,
                status: error.status,
                failureCode: error.status === 409 || error.status === 422 ? 'conflict' : error.code,
                retryable: error.retryable,
            };
        }
    }

    private validObject(object: RemoteObject): boolean {
        return object.hostingId === this.config.id && isGitHubPath(object.key) && Boolean(this.referenceMapping.urlPrefix);
    }

    private async start(prefix: string): Promise<TreeFrame[]> {
        if (prefix && !isGitHubPath(prefix)) throw new RemoteProviderError('configuration');
        await this.client.assertPublic();
        const entry = await this.client.find([this.client.config.directory, prefix].filter(Boolean).join('/'));
        return entry?.type === 'tree' ? [{ sha: entry.sha, prefix, offset: 0 }] : [];
    }
}

function pageLimit(limit: number): number {
    return Number.isFinite(limit) ? Math.max(1, Math.min(1000, Math.floor(limit))) : 1000;
}

function pageCursor(frames: TreeFrame[]): { isTruncated: boolean; nextCursor?: string } {
    return frames.length ? { isTruncated: true, nextCursor: JSON.stringify(frames) } : { isTruncated: false };
}

function readCursor(cursor: string, prefix: string): TreeFrame[] {
    try {
        const frames: TreeFrame[] = JSON.parse(cursor) as TreeFrame[];
        if (Array.isArray(frames) && frames.length && frames[0]?.prefix === prefix && frames.every(
            (frame, index) => frame && isGitHubSha(frame.sha) && Number.isSafeInteger(frame.offset) && frame.offset >= 0 &&
                (frame.prefix === '' || isGitHubPath(frame.prefix)) &&
                (index === 0 || frame.prefix.startsWith(frames[index - 1]!.prefix ? `${frames[index - 1]!.prefix}/` : '')),
        )) return frames;
    } catch {
        // Cursors are produced by this provider and must have the expected shape.
    }
    throw new RemoteProviderError('parsing');
}
