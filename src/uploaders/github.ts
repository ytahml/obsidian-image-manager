import type { GitHubConfig, ImageHostingConfig, UploadContext, UploadResult } from '../types';
import { GitHubClient, isRegularFile } from '../github/client';
import { githubPublicBase, githubPublicUrl, isGitHubPath, type ResolveSecret } from '../github/config';
import { RemoteProviderError } from '../remote/errors';
import { RemoteRequestClient } from '../remote/request';
import { UploaderBase } from './uploader-base';
import { resolveUploadPath } from './upload-path';

export class GitHubUploader extends UploaderBase {
    readonly name = 'GitHub';
    private readonly client: GitHubClient;
    private readonly now = new Date();

    constructor(config: ImageHostingConfig, template: string, resolveSecret?: ResolveSecret, requester?: RemoteRequestClient) {
        super(config, template);
        this.client = new GitHubClient(config.config as GitHubConfig, resolveSecret, requester);
    }

    async upload(
        data: ArrayBuffer,
        filename: string,
        context?: UploadContext,
        beforeWrite?: () => boolean | Promise<boolean>,
    ): Promise<UploadResult> {
        try {
            const directory = this.client.config.directory;
            const path = await resolveUploadPath(this.getUploadPathTemplate(), filename, data, context, this.now);
            const key = path.startsWith(`${directory}/`) ? path.slice(directory.length + 1) : path;
            if (!isGitHubPath(key) || !githubPublicBase(this.config)) throw new RemoteProviderError('configuration');

            return await this.client.mutate(async () => {
                if (beforeWrite && !await beforeWrite()) return cancelled(filename);
                // Resolve an existing path before attempting a create-only PUT.
                await this.client.assertPublic();
                const remotePath = `${directory}/${key}`;
                let existing = await this.client.find(remotePath);
                if (!existing) {
                    try {
                        const written = await this.client.write(key, { content: encodeBase64(data) }, beforeWrite);
                        if (!written) return cancelled(filename);
                    } catch (error) {
                        if (!(error instanceof RemoteProviderError) ||
                            ![409, 422].includes(error.status ?? 0) && !error.retryable) throw error;
                        // A conflict, timeout or 5xx can follow a successful create.
                        existing = await this.client.find(remotePath);
                        if (!existing) throw error;
                    }
                }
                if (existing) {
                    if (!isRegularFile(existing) || !sameBytes(data, await this.client.readBlob(existing.sha))) {
                        return { success: false, retryable: false, originalPath: filename, error: 'GitHub image path already exists with different content.' };
                    }
                }
                if (beforeWrite && !await beforeWrite()) return cancelled(filename);
                return { success: true, originalPath: filename, objectKey: key, url: githubPublicUrl(this.config, key) };
            });
        } catch (error) {
            return {
                success: false,
                originalPath: filename,
                retryable: error instanceof RemoteProviderError && error.retryable,
                error: error instanceof RemoteProviderError && error.status !== undefined ? `GitHub HTTP ${error.status}` :
                    error instanceof RemoteProviderError ? error.message : 'GitHub upload failed.',
            };
        }
    }

    async testConnection(): Promise<boolean> {
        try {
            await this.client.assertPublic();
            await this.client.branchTree();
            return true;
        } catch {
            return false;
        }
    }
}

function cancelled(filename: string): UploadResult {
    return { success: false, cancelled: true, originalPath: filename };
}

function encodeBase64(data: ArrayBuffer): string {
    const bytes = new Uint8Array(data);
    const chunks: string[] = [];
    // The chunk size is divisible by three so only the last chunk needs padding.
    const chunkSize = 24_576;
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
        chunks.push(btoa(String.fromCharCode(...bytes.subarray(offset, offset + chunkSize))));
    }
    return chunks.join('');
}

function sameBytes(data: ArrayBuffer, existing: ArrayBuffer): boolean {
    if (data.byteLength !== existing.byteLength) return false;
    const other = new Uint8Array(existing);
    return new Uint8Array(data).every((byte, index) => byte === other[index]);
}
