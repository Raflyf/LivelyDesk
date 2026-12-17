import releaseManifest from './release-manifest.json';
import {
  MAX_RELEASE_PAGES,
  asRecord,
  githubRepoName,
  parseApiRelease,
  safeDownloadUrl,
  scanSharedRepoRelease,
  sumPaginatedDownloads,
  validateTagName,
  type ProductReleases,
  type ProductRepo,
  type ReleaseState,
} from './release-shared';

export type { ProductReleases, ProductRepo, ReleaseState };
export { safeDownloadUrl, validateTagName };

export const emptyRelease: ReleaseState = {
  status: 'loading',
  version: null,
  downloadUrl: null,
  sizeMb: null,
  portableUrl: null,
  portableSizeMb: null,
  downloads: null,
};

function buildManifestRelease(repo: ProductRepo): ReleaseState {
  const entry = releaseManifest[repo];
  const ghRepo = githubRepoName(repo);
  const encodedTag = encodeURIComponent(entry.tag);
  const downloadUrl = entry.installerName
    ? safeDownloadUrl(repo, `https://github.com/Raflyf/${ghRepo}/releases/download/${encodedTag}/${encodeURIComponent(entry.installerName)}`)
    : null;
  const portableUrl = entry.portableName
    ? safeDownloadUrl(repo, `https://github.com/Raflyf/${ghRepo}/releases/download/${encodedTag}/${encodeURIComponent(entry.portableName)}`)
    : null;
  return {
    status: 'loading',
    version: entry.tag,
    downloadUrl,
    sizeMb: entry.installerSizeMb,
    portableUrl,
    portableSizeMb: entry.portableSizeMb,
    downloads: null,
  };
}

export const manifestInitialReleases: ProductReleases = {
  WallpaperLive: buildManifestRelease('WallpaperLive'),
  TransparentBar: buildManifestRelease('TransparentBar'),
  Ferric: buildManifestRelease('Ferric'),
  FerricAndroid: buildManifestRelease('FerricAndroid'),
};

const FETCH_TIMEOUT_MS = 8000;
const CACHE_PREFIX = 'livelydesk:release:v2:';
const CACHE_TTL_MS = 10 * 60 * 1000;
const PARTIAL_TTL_MS = 5 * 60 * 1000;

export function parseLatestRelease(repo: ProductRepo, value: unknown): ReleaseState {
  return { ...parseApiRelease(repo, value), downloads: null };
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
  if (
    data.downloads != null &&
    !(typeof data.downloads === 'number' && Number.isSafeInteger(data.downloads) && data.downloads >= 0)
  ) {
    return null;
  }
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
    const entry = asRecord(JSON.parse(raw), 'Invalid cache entry');
    if (typeof entry.ts !== 'number' || !Number.isFinite(entry.ts)) return null;
    const parsed = validateReleaseState(repo, asRecord(entry.data, 'Invalid cached release'));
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
    const parsed = validateReleaseState(repo, asRecord(await response.json(), 'Invalid proxy response'));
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

    const result: ReleaseState = repo === 'Ferric' || repo === 'FerricAndroid'
      ? await scanSharedRepoRelease(
          repo,
          page => githubJson(`https://api.github.com/repos/Raflyf/Ferric/releases?per_page=100&page=${page}`, signal),
          MAX_RELEASE_PAGES,
        )
      : await (async () => {
          const ghRepo = githubRepoName(repo);
          const [latest, downloads] = await Promise.all([
            githubJson(`https://api.github.com/repos/Raflyf/${ghRepo}/releases/latest`, signal).then(value =>
              parseLatestRelease(repo, value),
            ),
            sumPaginatedDownloads(
              repo,
              page => githubJson(`https://api.github.com/repos/Raflyf/${ghRepo}/releases?per_page=100&page=${page}`, signal),
              MAX_RELEASE_PAGES,
            ).catch(() => null),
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
