export type ProductRepo = 'WallpaperLive' | 'TransparentBar' | 'Ferric' | 'FerricAndroid';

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

export const emptyRelease: ReleaseState = {
  status: 'loading',
  version: null,
  downloadUrl: null,
  sizeMb: null,
  portableUrl: null,
  portableSizeMb: null,
  downloads: null,
};

const TAG_NAME_RE = /^(?:android-)?v?\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const ASSET_EXT_RE = /\.(?:msi|exe|txt|zip|apk)$/i;
const MAX_FALLBACK_PAGES = 5;
const FETCH_TIMEOUT_MS = 8000;

function githubRepoName(repo: ProductRepo): string {
  return repo === 'FerricAndroid' ? 'Ferric' : repo;
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid GitHub release response');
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

export function safeDownloadUrl(repo: ProductRepo, href: unknown): string {
  if (typeof href !== 'string') throw new Error('Invalid installer URL');
  const url = new URL(href);
  const expectedPrefix = '/Raflyf/' + githubRepoName(repo) + '/releases/download/';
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
    throw new Error('Unexpected installer URL');
  }
  const remainder = url.pathname.slice(expectedPrefix.length);
  if (!remainder || remainder.includes('..') || remainder.includes('\\')) {
    throw new Error('Invalid installer path');
  }
  const segments = remainder.split('/');
  if (segments.length !== 2 || !segments[0] || !segments[1]) {
    throw new Error('Invalid installer path segments');
  }
  let decodedTag: string;
  let decodedFile: string;
  try {
    decodedTag = decodeURIComponent(segments[0]);
    decodedFile = decodeURIComponent(segments[1]);
  } catch {
    throw new Error('Malformed installer path encoding');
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

export function parseLatestRelease(repo: ProductRepo, value: unknown): ReleaseState {
  const release = record(value);
  if (release.draft !== false || release.prerelease !== false || !Array.isArray(release.assets)) {
    throw new Error('Invalid latest stable release');
  }
  const version = validateTagName(release.tag_name);
  const assets = release.assets.map(record);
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
    if (typeof installer.size !== 'number' || !Number.isSafeInteger(installer.size) || installer.size <= 0) throw new Error('Invalid installer metadata');
    downloadUrl = safeDownloadUrl(repo, installer.browser_download_url);
    sizeMb = (installer.size / 1_000_000).toFixed(1) + ' MB';
  }

  let portableUrl: string | null = null;
  let portableSizeMb: string | null = null;
  if (portable) {
    if (typeof portable.size !== 'number' || !Number.isSafeInteger(portable.size) || portable.size <= 0) throw new Error('Invalid portable metadata');
    portableUrl = safeDownloadUrl(repo, portable.browser_download_url);
    portableSizeMb = (portable.size / 1_000_000).toFixed(1) + ' MB';
  }

  return { status: 'ready', version, downloadUrl, sizeMb, portableUrl, portableSizeMb, downloads: null };
}

function createTimeoutSignal(parent: AbortSignal, timeoutMs: number): { signal: AbortSignal; cleanup: () => void } {
  const controller = new AbortController();
  const onParentAbort = () => controller.abort(parent.reason ?? new Error('Aborted'));
  if (parent.aborted) {
    onParentAbort();
    return { signal: controller.signal, cleanup: () => {} };
  }
  parent.addEventListener('abort', onParentAbort, { once: true });
  const timer = setTimeout(() => controller.abort(new Error('Request timed out')), timeoutMs);
  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timer);
      parent.removeEventListener('abort', onParentAbort);
    },
  };
}

async function githubJson(url: string, signal: AbortSignal): Promise<unknown> {
  const timed = createTimeoutSignal(signal, FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: timed.signal,
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) throw new Error('GitHub HTTP ' + response.status);
    return await response.json();
  } finally {
    timed.cleanup();
  }
}

async function downloadCount(repo: ProductRepo, signal: AbortSignal): Promise<number> {
  const ghRepo = githubRepoName(repo);
  const assetExtRe = repo === 'FerricAndroid' ? /\.apk$/i : /\.(?:exe|msi|zip)$/i;
  let total = 0;
  for (let page = 1; page <= MAX_FALLBACK_PAGES; page++) {
    const releases = await githubJson('https://api.github.com/repos/Raflyf/' + ghRepo + '/releases?per_page=100&page=' + page, signal);
    if (!Array.isArray(releases)) throw new Error('Invalid release list');
    for (const value of releases) {
      const release = record(value);
      if (release.draft === true) continue;
      if (!Array.isArray(release.assets)) throw new Error('Invalid release assets');
      for (const rawAsset of release.assets) {
        const asset = record(rawAsset);
        if (typeof asset.name !== 'string' || !assetExtRe.test(asset.name)) continue;
        if (typeof asset.download_count !== 'number' || !Number.isSafeInteger(asset.download_count) || asset.download_count < 0) throw new Error('Invalid download count');
        total += asset.download_count;
        if (!Number.isSafeInteger(total) || total < 0) throw new Error('Download count too large');
      }
    }
    if (releases.length < 100) break;
  }
  if (!Number.isSafeInteger(total) || total < 0) throw new Error('Invalid total download count');
  return total;
}

async function fetchAndroidFallback(signal: AbortSignal): Promise<ReleaseState> {
  const releases = await githubJson('https://api.github.com/repos/Raflyf/Ferric/releases?per_page=100&page=1', signal);
  if (!Array.isArray(releases)) throw new Error('Invalid release list');
  let latest: ReleaseState | null = null;
  let total = 0;
  for (const value of releases) {
    const release = record(value);
    if (release.draft === true) continue;
    const assets = Array.isArray(release.assets) ? release.assets.map(record) : [];
    const hasApk = assets.some(asset => typeof asset.name === 'string' && /\.apk$/i.test(asset.name));
    if (latest === null && release.prerelease === false && hasApk) {
      latest = parseLatestRelease('FerricAndroid', release);
    }
    for (const asset of assets) {
      if (typeof asset.name === 'string' && /\.apk$/i.test(asset.name) && typeof asset.download_count === 'number' && Number.isSafeInteger(asset.download_count)) {
        total += asset.download_count;
      }
    }
  }
  if (!latest) throw new Error('No Android release found');
  return { ...latest, downloads: total };
}

const CACHE_PREFIX = 'livelydesk:release:v2:';
const CACHE_TTL_MS = 10 * 60 * 1000;
const PARTIAL_TTL_MS = 5 * 60 * 1000;

function validateReleaseState(repo: ProductRepo, data: Record<string, unknown>): ReleaseState | null {
  if (data.status !== 'ready') return null;
  let version: string;
  try {
    version = validateTagName(data.version);
  } catch {
    return null;
  }
  const downloadUrl = data.downloadUrl == null ? null : safeDownloadUrl(repo, data.downloadUrl);
  if (data.sizeMb != null && typeof data.sizeMb !== 'string') return null;
  const portableUrl = data.portableUrl == null ? null : safeDownloadUrl(repo, data.portableUrl);
  if (data.portableSizeMb != null && typeof data.portableSizeMb !== 'string') return null;
  if (data.downloads != null && !(typeof data.downloads === 'number' && Number.isSafeInteger(data.downloads) && data.downloads >= 0)) return null;
  return {
    status: 'ready',
    version,
    downloadUrl,
    sizeMb: (data.sizeMb as string | null | undefined) ?? null,
    portableUrl,
    portableSizeMb: (data.portableSizeMb as string | null | undefined) ?? null,
    downloads: (data.downloads as number | null | undefined) ?? null,
  };
}

function readCache(repo: ProductRepo, allowStale = false): ReleaseState | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + repo);
    if (!raw) return null;
    const entry = record(JSON.parse(raw));
    if (typeof entry.ts !== 'number' || !Number.isFinite(entry.ts)) return null;
    const parsed = validateReleaseState(repo, record(entry.data));
    if (!parsed) return null;
    const ttl = parsed.downloads === null ? PARTIAL_TTL_MS : CACHE_TTL_MS;
    const age = Date.now() - entry.ts;
    if (!allowStale && (age < 0 || age >= ttl)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(repo: ProductRepo, data: ReleaseState): void {
  if (typeof localStorage === 'undefined' || data.status !== 'ready') return;
  try {
    localStorage.setItem(CACHE_PREFIX + repo, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Storage quota or privacy mode; ignore without breaking fetch.
  }
}

async function loadFromProxy(repo: ProductRepo, signal: AbortSignal): Promise<ReleaseState> {
  const timed = createTimeoutSignal(signal, FETCH_TIMEOUT_MS);
  try {
    const response = await fetch('/api/releases?repo=' + encodeURIComponent(repo), {
      signal: timed.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error('Proxy HTTP ' + response.status);
    const parsed = validateReleaseState(repo, record(await response.json()));
    if (!parsed) throw new Error('Invalid proxy release payload');
    return parsed;
  } finally {
    timed.cleanup();
  }
}

export async function loadRelease(repo: ProductRepo, signal: AbortSignal): Promise<ReleaseState> {
  const cached = readCache(repo);
  if (cached) return cached;

  const canUseProxy = typeof window !== 'undefined' && /^https?:$/.test(window.location?.protocol ?? '');
  try {
    if (canUseProxy) {
      try {
        const proxied = await loadFromProxy(repo, signal);
        writeCache(repo, proxied);
        return proxied;
      } catch (proxyError) {
        if (signal.aborted) throw proxyError;
      }
    }

    const result: ReleaseState = repo === 'FerricAndroid'
      ? await fetchAndroidFallback(signal)
      : await (async () => {
          const [latest, downloads] = await Promise.all([
            githubJson('https://api.github.com/repos/Raflyf/' + githubRepoName(repo) + '/releases/latest', signal).then(value => parseLatestRelease(repo, value)),
            downloadCount(repo, signal).catch(() => null),
          ]);
          return { ...latest, downloads };
        })();
    writeCache(repo, result);
    return result;
  } catch (error) {
    if (!signal.aborted) {
      const stale = readCache(repo, true);
      if (stale) return stale;
    }
    throw error;
  }
}
