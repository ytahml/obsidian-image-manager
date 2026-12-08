import type { RequestUrlResponse } from 'obsidian';
import type { GitHubConfig } from '../types';
import { RemoteProviderError, codeForHttpStatus } from '../remote/errors';
import { RemoteRequestClient } from '../remote/request';
import { encodePublicPath } from '../uploaders/public-url';
import { isGitHubPath, isValidGitHubConfig, type ResolveSecret } from './config';

export interface GitHubTreeEntry {
    path: string;
    mode: string;
    type: string;
    sha: string;
    size?: number;
}

interface RepositoryWrites {
    pending: Promise<unknown>;
    nextWriteAt: number;
    limitedUntil: number;
}

const repositories = new Map<string, RepositoryWrites>();
const WRITE_INTERVAL_MS = 1000;

export function isGitHubSha(value: unknown): value is string {
    return typeof value === 'string' && /^[a-f0-9]{40}$/i.test(value);
}

export function isRegularFile(entry: GitHubTreeEntry): boolean {
    return entry.type === 'blob' && (entry.mode === '100644' || entry.mode === '100755');
}

export class GitHubClient {
    private readonly repository: string;

    constructor(
        readonly config: GitHubConfig,
        private readonly resolveSecret?: ResolveSecret,
        private readonly requester = new RemoteRequestClient(),
    ) {
        this.repository = `${config.owner}/${config.repository}`;
    }

    async assertPublic(): Promise<void> {
        const response = await this.request('');
        const repository = response.json as { private?: boolean; visibility?: string };
        if (repository?.private !== false || repository.visibility !== 'public') {
            throw new RemoteProviderError('permission', { retryable: false });
        }
    }

    async branchTree(): Promise<string> {
        const response = await this.request(`/branches/${encodeURIComponent(this.config.branch)}`);
        const branch = response.json as { commit?: { commit?: { tree?: { sha?: unknown } } } };
        const sha = branch?.commit?.commit?.tree?.sha;
        if (!isGitHubSha(sha)) throw new RemoteProviderError('parsing');
        return sha;
    }

    async tree(sha: string): Promise<GitHubTreeEntry[]> {
        if (!isGitHubSha(sha)) throw new RemoteProviderError('parsing');
        const response = await this.request(`/git/trees/${sha}`);
        const tree = response.json as { tree?: GitHubTreeEntry[]; truncated?: boolean };
        if (tree?.truncated !== false || !Array.isArray(tree.tree) || !tree.tree.every(
            (entry) => entry && typeof entry.path === 'string' && !entry.path.includes('/') &&
                typeof entry.type === 'string' && typeof entry.mode === 'string' && isGitHubSha(entry.sha),
        )) {
            throw new RemoteProviderError('parsing');
        }
        return tree.tree;
    }

    async find(path: string): Promise<GitHubTreeEntry | undefined> {
        if (!isGitHubPath(path)) throw new RemoteProviderError('configuration');
        const segments = path.split('/');
        let sha = await this.branchTree();
        for (const [index, segment] of segments.entries()) {
            const entry = (await this.tree(sha)).find((item) => item.path === segment);
            if (!entry || index === segments.length - 1) return entry;
            if (entry.type !== 'tree') throw new RemoteProviderError('configuration');
            sha = entry.sha;
        }
        return undefined;
    }

    async readBlob(sha: string): Promise<ArrayBuffer> {
        if (!isGitHubSha(sha)) throw new RemoteProviderError('parsing');
        const response = await this.request(`/git/blobs/${sha}`, 'GET', undefined, 'application/vnd.github.raw+json');
        return response.arrayBuffer;
    }

    mutate<T>(perform: () => Promise<T>): Promise<T> {
        const writes = this.writeState();
        const operation = writes.pending.then(perform);
        writes.pending = operation.catch(() => undefined);
        return operation;
    }

    async write(
        key: string,
        change: { content: string } | { sha: string },
        beforeWrite?: () => boolean | Promise<boolean>,
    ): Promise<boolean> {
        if (!isGitHubPath(key)) throw new RemoteProviderError('configuration');
        const writes = this.writeState();
        const delay = writes.nextWriteAt - Date.now();
        if (delay > 0) await new Promise<void>((resolve) => window.setTimeout(resolve, delay));
        await this.assertPublic();
        if (beforeWrite && !await beforeWrite()) return false;
        // Even a timed-out request may have committed.
        writes.nextWriteAt = Date.now() + WRITE_INTERVAL_MS;
        const create = 'content' in change;
        await this.request(
            `/contents/${encodePublicPath(`${this.config.directory}/${key}`)}`,
            create ? 'PUT' : 'DELETE',
            { ...change, branch: this.config.branch, message: create ? 'Add image' : 'Remove image' },
        );
        return true;
    }

    private writeState(): RepositoryWrites {
        const key = this.repository.toLowerCase();
        let state = repositories.get(key);
        if (!state) {
            state = { pending: Promise.resolve(), nextWriteAt: 0, limitedUntil: 0 };
            repositories.set(key, state);
        }
        return state;
    }

    private async request(
        path: string,
        method = 'GET',
        body?: object,
        accept = 'application/vnd.github+json',
    ): Promise<RequestUrlResponse> {
        if (!isValidGitHubConfig(this.config)) throw new RemoteProviderError('configuration');
        const token = this.resolveSecret?.(this.config.secretId)?.trim();
        if (!token) throw new RemoteProviderError('authentication');
        const writes = repositories.get(this.repository.toLowerCase());
        if (writes && writes.limitedUntil > Date.now()) throw new RemoteProviderError('rate-limit', { retryable: false });
        const response = await this.requester.request({
            url: `https://api.github.com/repos/${this.repository}${path}`,
            method,
            headers: {
                Accept: accept,
                Authorization: `Bearer ${token}`,
                // Repository visibility and a branch head must be revalidated after writes.
                ...(path === '' || path.startsWith('/branches/') ? { 'Cache-Control': 'no-cache' } : {}),
            },
            ...(body ? { contentType: 'application/json', body: JSON.stringify(body) } : {}),
            throw: false,
        });
        if (response.status >= 200 && response.status < 300) return response;
        const retryAfter = header(response, 'retry-after');
        const noQuota = header(response, 'x-ratelimit-remaining') === '0';
        if (response.status === 429 || response.status === 403 && (retryAfter || noQuota || /secondary rate limit/i.test(response.text))) {
            const state = this.writeState();
            const retryTime = retryAfter && Number.isFinite(Number(retryAfter)) ? Date.now() + Number(retryAfter) * 1000 : 0;
            const resetTime = noQuota ? Number(header(response, 'x-ratelimit-reset')) * 1000 || 0 : 0;
            state.limitedUntil = Math.max(Date.now() + (retryTime || resetTime ? 0 : 60_000), retryTime, resetTime);
            throw new RemoteProviderError('rate-limit', { status: response.status, retryable: false });
        }
        throw new RemoteProviderError(codeForHttpStatus(response.status), { status: response.status });
    }
}

function header(response: RequestUrlResponse, name: string): string | undefined {
    return Object.entries(response.headers).find(([key]) => key.toLowerCase() === name)?.[1];
}
