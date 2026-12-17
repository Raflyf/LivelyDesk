export type ProductRepo = 'WallpaperLive' | 'TransparentBar' | 'Ferric' | 'FerricAndroid';

export interface ReleasePayload {
  status: 'ready';
  version: string;
  downloadUrl: string | null;
  sizeMb: string | null;
  portableUrl: string | null;
  portableSizeMb: string | null;
  downloads: number | null;
}

export interface ReleaseState {
  status: 'loading' | 'ready' | 'unavailable';
  version: string | null;
  downloadUrl: string | null;
  sizeMb: string | null;
  portableUrl: string | null;
  portableSizeMb: string | null;
  downloads: number | null;
}

export type ProductReleases = Record<ProductRepo, ReleaseState>;

export const ALLOWED_REPOS = new Set<ProductRepo>([
  'WallpaperLive',
  'TransparentBar',
  'Ferric',
  'FerricAndroid',
]);

export const TAG_NAME_RE = /^(?:android-)?v?\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
export const ASSET_EXT_RE = /\.(?:msi|exe|txt|zip|apk)$/i;
export const MAX_RELEASE_PAGES = 10;

export function githubRepoName(repo: ProductRepo): string {
  return repo === 'FerricAndroid' ? 'Ferric' : repo;
}

export function asRecord(value: unknown, errorMessage = 'Invalid GitHub release payload'): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(errorMessage);
  }
  return value as Record<string, unknown>;
}

export function validateTagName(value: unknown): string {
  if (typeof value !== 'string') throw new Error('Invalid release tag');
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes('..') || !TAG_NAME_RE.test(trimmed)) {
    throw new Error('Invalid release tag format');
  }
  return trimmed;
}

export function formatSizeMb(bytes: number): string {
  return (bytes / 1_000_000).toFixed(1) + ' MB';
}

export function safeDownloadUrl(repo: ProductRepo, href: unknown): string {
  if (typeof href !== 'string') throw new Error('Invalid download URL');
  const url = new URL(href);
  const expectedPrefix = `/Raflyf/${githubRepoName(repo)}/releases/download/`;
  if (
    url.protocol !== 'https:' ||
    url.port !== '' ||
    url.host !== 'github.com' ||
    url.username !== '' ||
    url.password !== '' ||
    url.search !== '' ||
    url.hash !== '' ||
    !url.pathname.startsWith(expectedPrefix)
  ) {
    throw new Error('Unexpected download URL');
  }

  const remainder = url.pathname.slice(expectedPrefix.length);
  if (!remainder || remainder.includes('..') || remainder.includes('\\')) {
    throw new Error('Invalid download path');
  }
  const segments = remainder.split('/');
  if (segments.length !== 2 || !segments[0] || !segments[1]) {
    throw new Error('Invalid download path segments');
  }
  let decodedTag: string;
  let decodedFile: string;
  try {
    decodedTag = decodeURIComponent(segments[0]);
    decodedFile = decodeURIComponent(segments[1]);
  } catch {
    throw new Error('Malformed download path encoding');
  }
  validateTagName(decodedTag);
  if (
    decodedFile.includes('/') ||
    decodedFile.includes('\\') ||
    decodedFile.includes('..') ||
    !ASSET_EXT_RE.test(decodedFile)
  ) {
    throw new Error('Disallowed asset filename');
  }

  return url.href;
}

export function isInstallerAsset(repo: ProductRepo, name: string): boolean {
  if (repo === 'FerricAndroid') {
    return /-arm64-v8a\.apk$/i.test(name) || (/\.apk$/i.test(name) && !/universal/i.test(name));
  }
  return /(?:setup|installer).*\.(?:msi|exe)$/i.test(name);
}

export function isPortableAsset(repo: ProductRepo, name: string): boolean {
  if (repo === 'FerricAndroid') {
    return /universal.*\.apk$/i.test(name);
  }
  return /\.zip$/i.test(name);
}

export function isDownloadCountAsset(repo: ProductRepo, name: string): boolean {
  return repo === 'FerricAndroid' ? /\.apk$/i.test(name) : /\.(?:exe|msi|zip)$/i.test(name);
}

export function parseApiRelease(repo: ProductRepo, value: unknown): Omit<ReleasePayload, 'downloads'> {
  const release = asRecord(value);
  if (
    release.draft !== false ||
    release.prerelease !== false ||
    !Array.isArray(release.assets)
  ) {
    throw new Error('Invalid latest stable release');
  }
  const version = validateTagName(release.tag_name);
  const assets = release.assets.map(item => asRecord(item));
  const installer = repo === 'FerricAndroid'
    ? (assets.find(asset => typeof asset.name === 'string' && /-arm64-v8a\.apk$/i.test(asset.name))
      ?? assets.find(asset => typeof asset.name === 'string' && /\.apk$/i.test(asset.name) && !/universal/i.test(asset.name)))
    : assets.find(asset => typeof asset.name === 'string' && /(?:setup|installer).*\.(?:msi|exe)$/i.test(asset.name));
  const portable = repo === 'FerricAndroid'
    ? assets.find(asset => typeof asset.name === 'string' && /universal.*\.apk$/i.test(asset.name))
    : assets.find(asset => typeof asset.name === 'string' && /\.zip$/i.test(asset.name));

  let downloadUrl: string | null = null;
  let sizeMb: string | null = null;
  if (installer) {
    if (typeof installer.size !== 'number' || !Number.isSafeInteger(installer.size) || installer.size <= 0) {
      throw new Error('Invalid installer metadata');
    }
    downloadUrl = safeDownloadUrl(repo, installer.browser_download_url);
    sizeMb = formatSizeMb(installer.size);
  }

  let portableUrl: string | null = null;
  let portableSizeMb: string | null = null;
  if (portable) {
    if (typeof portable.size !== 'number' || !Number.isSafeInteger(portable.size) || portable.size <= 0) {
      throw new Error('Invalid portable metadata');
    }
    portableUrl = safeDownloadUrl(repo, portable.browser_download_url);
    portableSizeMb = formatSizeMb(portable.size);
  }

  return {
    status: 'ready',
    version,
    downloadUrl,
    sizeMb,
    portableUrl,
    portableSizeMb,
  };
}

export async function sumPaginatedDownloads(
  repo: ProductRepo,
  fetchPage: (page: number) => Promise<unknown>,
  maxPages = MAX_RELEASE_PAGES,
): Promise<number> {
  let total = 0;
  for (let page = 1; page <= maxPages; page++) {
    const releases = await fetchPage(page);
    if (!Array.isArray(releases)) throw new Error('Invalid release list');
    for (const item of releases) {
      const release = asRecord(item);
      if (release.draft === true) continue;
      if (!Array.isArray(release.assets)) throw new Error('Invalid release assets');
      for (const rawAsset of release.assets) {
        const asset = asRecord(rawAsset);
        if (typeof asset.name !== 'string' || !isDownloadCountAsset(repo, asset.name)) continue;
        if (
          typeof asset.download_count !== 'number' ||
          !Number.isSafeInteger(asset.download_count) ||
          asset.download_count < 0
        ) {
          throw new Error('Invalid download count');
        }
        total += asset.download_count;
        if (!Number.isSafeInteger(total) || total < 0) {
          throw new Error('Download count out of safe range');
        }
      }
    }
    if (releases.length < 100) break;
  }
  if (!Number.isSafeInteger(total) || total < 0) {
    throw new Error('Invalid total download count');
  }
  return total;
}

/**
 * Scans paginated releases for shared-repo products (Ferric Desktop & Ferric Android)
 * so an Android-only release never breaks Desktop release discovery and vice versa.
 */
export async function scanSharedRepoRelease(
  repo: 'Ferric' | 'FerricAndroid',
  fetchPage: (page: number) => Promise<unknown>,
  maxPages = MAX_RELEASE_PAGES,
): Promise<ReleasePayload> {
  let latest: Omit<ReleasePayload, 'downloads'> | null = null;
  let total = 0;
  for (let page = 1; page <= maxPages; page++) {
    const releases = await fetchPage(page);
    if (!Array.isArray(releases)) throw new Error('Invalid release list');
    for (const item of releases) {
      const release = asRecord(item);
      if (release.draft === true) continue;
      if (!Array.isArray(release.assets)) throw new Error('Invalid release assets');
      const assets = release.assets.map(raw => asRecord(raw));
      const matchingAssets = assets.filter(
        asset => typeof asset.name === 'string' && isDownloadCountAsset(repo, asset.name),
      );
      const hasPrimaryOrPortable = assets.some(
        asset =>
          typeof asset.name === 'string' &&
          (isInstallerAsset(repo, asset.name) || isPortableAsset(repo, asset.name)),
      );
      if (latest === null && release.prerelease === false && hasPrimaryOrPortable) {
        latest = parseApiRelease(repo, release);
      }
      for (const asset of matchingAssets) {
        if (
          typeof asset.download_count !== 'number' ||
          !Number.isSafeInteger(asset.download_count) ||
          asset.download_count < 0
        ) {
          throw new Error('Invalid download count');
        }
        total += asset.download_count;
        if (!Number.isSafeInteger(total) || total < 0) {
          throw new Error('Download count out of safe range');
        }
      }
    }
    if (releases.length < 100) break;
  }
  if (!latest) throw new Error(`No stable ${repo} release found`);
  return { ...latest, downloads: total };
}
