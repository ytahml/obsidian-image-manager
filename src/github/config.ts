import type { GitHubConfig, ImageHostingConfig } from '../types';
import { encodePublicPath, joinPublicUrl, normalizePublicUrlBase } from '../uploaders/public-url';
import { isValidPublicUrlAlias } from '../remote/management-settings';

export type ResolveSecret = (id: string) => string | null | undefined;

export function isGitHubPath(path: string): boolean {
    if (path.includes('\\') || [...path].some((character) => character < ' ' || character === '\x7f')) return false;
    return path.split('/').every(
        (part) => part && part !== '.' && part !== '..' && part.toLowerCase() !== '.git',
    );
}

export function isValidGitHubConfig(config: GitHubConfig): boolean {
    return /^[a-z0-9][a-z0-9-]*$/i.test(config.owner) &&
        /^[a-z0-9_.-]+$/i.test(config.repository) &&
        config.repository !== '.' && config.repository !== '..' &&
        isGitHubPath(config.branch) && !config.branch.startsWith('refs/') &&
        isGitHubPath(config.directory) && !config.directory.startsWith('.') &&
        Boolean(config.secretId);
}

export function githubRawBase(config: GitHubConfig): string {
    if (!isValidGitHubConfig(config)) return '';
    return `https://raw.githubusercontent.com/${config.owner}/${config.repository}/refs/heads/${encodePublicPath(config.branch)}/${encodePublicPath(config.directory)}`;
}

export function githubPublicBase(config: ImageHostingConfig): string {
    return config.urlPrefix.trim()
        ? (isValidPublicUrlAlias(config.urlPrefix) ? normalizePublicUrlBase(config.urlPrefix) : '')
        : githubRawBase(config.config as GitHubConfig);
}

export function githubPublicUrl(config: ImageHostingConfig, key: string): string {
    return joinPublicUrl(githubPublicBase(config), encodePublicPath(key));
}

export function githubReferenceBases(config: GitHubConfig): string[] {
    const raw = githubRawBase(config);
    if (!raw) return [];
    const repository = `https://github.com/${config.owner}/${config.repository}`;
    const path = `${encodePublicPath(config.branch)}/${encodePublicPath(config.directory)}`;
    return [
        raw,
        raw.replace('/refs/heads/', '/'),
        `${repository}/blob/${path}`,
        `${repository}/blob/refs/heads/${path}`,
        `${repository}/raw/${path}`,
        `${repository}/raw/refs/heads/${path}`,
    ];
}
