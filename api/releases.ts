type ProductRepo = 'WallpaperLive' | 'TransparentBar' | 'Ferric' | 'FerricAndroid';

export interface ReleasePayload {
  status: 'ready';
  version: string;
  downloadUrl: string | null;
  sizeMb: string | null;
  portableUrl: string | null;
  portableSizeMb: string | null;
  downloads: number | null;
}

interface FetchResult {
  payload: ReleasePayload;
  cacheControl: string;
  memoryTtlMs: number;
}

interface CacheEntry {
  payload: ReleasePayload;
  cacheControl: string;
  expiresAt: number;
}

const ALLOWED_REPOS = new Set<ProductRepo>(['WallpaperLive', 'TransparentBar', 'Ferric', 'FerricAndroid']);
const TAG_NAME_RE = /^(?:android-)?v?\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const ASSET_EXT_RE = /\.(?:msi|exe|txt|zip|apk)$/i;

function githubRepoName(repo: ProductRepo): string {
  return repo === 'FerricAndroid' ? 'Ferric' : repo;
}
const MAX_RELEASE_PAGES = 10;
const TOTAL_BUDGET_MS = 8000;
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
const MEMORY_TTL_MS = 60_000;
const FALLBACK_MEMORY_TTL_MS = 15_000;

const responseCache = new Map<ProductRepo, CacheEntry>();
const inflight = new Map<ProductRepo, Promise<FetchResult>>();

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Invalid GitHub release payload');
  }
  return value as Record<string, unknown>;
}

function validateTagName(value: unknown): string {
  if (typeof value !== 'string') throw new Error('Invalid release tag');
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes('..') || !TAG_NAME_RE.test(trimmed)) {
    throw new Error('Invalid release tag format');
  }
  return trimmed;
}

function safeDownloadUrl(repo: ProductRepo, href: unknown): string {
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

function formatSizeMb(bytes: number): string {
  return (bytes / 1_000_000).toFixed(1) + ' MB';
}

function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'LivelyDesk-Release-Proxy',
  };
  const token = typeof process !== 'undefined' ? process.env?.GITHUB_TOKEN?.trim() : undefined;
  if (token) headers.Authorization = 'Bearer ' + token;
  return headers;
}

async function readBoundedText(response: Response, maxBytes: number): Promise<string> {
  const contentLength = response.headers.get('content-length');
  if (contentLength !== null) {
    const parsed = Number(contentLength);
    if (Number.isFinite(parsed) && parsed > maxBytes) {
      await response.body?.cancel();
      throw new Error('Upstream response exceeds byte limit');
    }
  }

  if (!response.body) {
    const text = await response.text();
    if (new TextEncoder().encode(text).byteLength > maxBytes) {
      throw new Error('Upstream response exceeds byte limit');
    }
    return text;
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel();
          throw new Error('Upstream response exceeds byte limit');
        }
        chunks.push(value);
      }
    }
  } finally {
    reader.releaseLock();
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}

async function githubJson(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, {
    redirect: 'manual',
    signal,
    headers: githubHeaders(),
  });
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error('GitHub HTTP ' + response.status);
  }
  const text = await readBoundedText(response, MAX_RESPONSE_BYTES);
  return JSON.parse(text);
}

function parseApiRelease(repo: ProductRepo, value: unknown): Omit<ReleasePayload, 'downloads'> {
  const release = record(value);
  if (
    release.draft !== false ||
    release.prerelease !== false ||
    !Array.isArray(release.assets)
  ) {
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

async function sumDownloads(repo: ProductRepo, signal: AbortSignal): Promise<number> {
  const ghRepo = githubRepoName(repo);
  const assetExtRe = repo === 'FerricAndroid' ? /\.apk$/i : /\.(?:exe|msi|zip)$/i;
  let total = 0;
  for (let page = 1; page <= MAX_RELEASE_PAGES; page++) {
    const releases = await githubJson(
      `https://api.github.com/repos/Raflyf/${ghRepo}/releases?per_page=100&page=${page}`,
      signal,
    );
    if (!Array.isArray(releases)) throw new Error('Invalid release list');
    for (const item of releases) {
      const release = record(item);
      if (release.draft === true) continue;
      if (!Array.isArray(release.assets)) throw new Error('Invalid release assets');
      for (const rawAsset of release.assets) {
        const asset = record(rawAsset);
        if (typeof asset.name !== 'string' || !assetExtRe.test(asset.name)) continue;
        if (typeof asset.download_count !== 'number' || !Number.isSafeInteger(asset.download_count) || asset.download_count < 0) {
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

async function fetchAndroidApiRelease(signal: AbortSignal): Promise<ReleasePayload> {
  let latest: Omit<ReleasePayload, 'downloads'> | null = null;
  let total = 0;
  for (let page = 1; page <= MAX_RELEASE_PAGES; page++) {
    const releases = await githubJson(
      `https://api.github.com/repos/Raflyf/Ferric/releases?per_page=100&page=${page}`,
      signal,
    );
    if (!Array.isArray(releases)) throw new Error('Invalid release list');
    for (const item of releases) {
      const release = record(item);
      if (release.draft === true) continue;
      if (!Array.isArray(release.assets)) throw new Error('Invalid release assets');
      const apkAssets = release.assets
        .map(record)
        .filter(asset => typeof asset.name === 'string' && /\.apk$/i.test(asset.name));
      if (latest === null && release.prerelease === false && apkAssets.length > 0) {
        latest = parseApiRelease('FerricAndroid', release);
      }
      for (const asset of apkAssets) {
        if (typeof asset.download_count !== 'number' || !Number.isSafeInteger(asset.download_count) || asset.download_count < 0) {
          throw new Error('Invalid download count');
        }
        total += asset.download_count;
      }
    }
    if (releases.length < 100) break;
  }
  if (!latest) throw new Error('No stable Ferric Android release found');
  return { ...latest, downloads: total };
}

function parseHtmlAssetSizeMb(itemHtml: string): string | null {
  const sizeMatch = />\s*(\d+(?:\.\d+)?)\s*(Bytes|KB|MB|GB)\s*</i.exec(itemHtml);
  if (!sizeMatch) return null;
  const numeric = Number(sizeMatch[1]);
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  const unit = sizeMatch[2].toUpperCase();
  let mb: number;
  if (unit === 'GB') mb = numeric * 1024;
  else if (unit === 'MB') mb = numeric;
  else if (unit === 'KB') mb = numeric / 1024;
  else mb = numeric / (1024 * 1024);
  return Math.max(0.1, mb).toFixed(1) + ' MB';
}

function parseExpandedAssetsHtml(
  repo: ProductRepo,
  version: string,
  html: string,
): {
  downloadUrl: string | null;
  sizeMb: string | null;
  portableUrl: string | null;
  portableSizeMb: string | null;
} {
  const ghRepo = githubRepoName(repo);
  const prefix = `/Raflyf/${ghRepo}/releases/download/${encodeURIComponent(version)}/`;
  const entries: { href: string; sizeMb: string | null }[] = [];
  const itemRegex = /<li\b[\s\S]*?<\/li>/gi;

  for (let match = itemRegex.exec(html); match; match = itemRegex.exec(html)) {
    const itemHtml = match[0];
    const hrefMatch = /href="([^"]+)"/.exec(itemHtml);
    if (!hrefMatch || !hrefMatch[1].startsWith(prefix)) continue;
    entries.push({
      href: 'https://github.com' + hrefMatch[1],
      sizeMb: parseHtmlAssetSizeMb(itemHtml),
    });
  }

  // Fallback href scan if GitHub changes list container tags (never fetches download URLs).
  if (entries.length === 0) {
    const hrefRegex = /href="([^"]+)"/g;
    for (let match = hrefRegex.exec(html); match; match = hrefRegex.exec(html)) {
      if (match[1].startsWith(prefix)) {
        entries.push({ href: 'https://github.com' + match[1], sizeMb: null });
      }
    }
  }

  const installer = repo === 'FerricAndroid'
    ? (entries.find(entry => /-arm64-v8a\.apk$/i.test(entry.href))
      ?? entries.find(entry => /\.apk$/i.test(entry.href) && !/universal/i.test(entry.href)))
    : entries.find(entry => /(?:setup|installer).*\.(?:msi|exe)$/i.test(entry.href));
  const portable = repo === 'FerricAndroid'
    ? entries.find(entry => /universal.*\.apk$/i.test(entry.href))
    : entries.find(entry => /\.zip$/i.test(entry.href));

  const downloadUrl = installer ? safeDownloadUrl(repo, installer.href) : null;
  const portableUrl = portable ? safeDownloadUrl(repo, portable.href) : null;

  return {
    downloadUrl,
    sizeMb: downloadUrl ? installer?.sizeMb ?? null : null,
    portableUrl,
    portableSizeMb: portableUrl ? portable?.sizeMb ?? null : null,
  };
}

async function resolveLatestRedirectTag(ghRepo: string, signal: AbortSignal): Promise<string> {
  const latestRes = await fetch(`https://github.com/Raflyf/${ghRepo}/releases/latest`, {
    method: 'HEAD',
    redirect: 'manual',
    signal,
    headers: { 'User-Agent': 'LivelyDesk-Release-Proxy' },
  });
  const location = latestRes.headers.get('location');
  await latestRes.body?.cancel();
  if (!location) throw new Error('Missing release redirect location');

  const redirectUrl = new URL(location, 'https://github.com');
  const expectedTagPrefix = `/Raflyf/${ghRepo}/releases/tag/`;
  if (
    redirectUrl.protocol !== 'https:' ||
    redirectUrl.port !== '' ||
    redirectUrl.host !== 'github.com' ||
    !redirectUrl.pathname.startsWith(expectedTagPrefix)
  ) {
    throw new Error('Unexpected release redirect location');
  }
  const rawTag = redirectUrl.pathname.slice(expectedTagPrefix.length);
  if (!rawTag || rawTag.includes('/')) {
    throw new Error('Unexpected release tag redirect');
  }
  return validateTagName(decodeURIComponent(rawTag));
}

async function fetchExpandedAssets(
  repo: ProductRepo,
  ghRepo: string,
  version: string,
  signal: AbortSignal,
): Promise<{
  downloadUrl: string | null;
  sizeMb: string | null;
  portableUrl: string | null;
  portableSizeMb: string | null;
}> {
  const assetsRes = await fetch(
    `https://github.com/Raflyf/${ghRepo}/releases/expanded_assets/${encodeURIComponent(version)}`,
    {
      redirect: 'manual',
      signal,
      headers: { 'User-Agent': 'LivelyDesk-Release-Proxy' },
    },
  );
  if (!assetsRes.ok) {
    await assetsRes.body?.cancel();
    throw new Error('Expanded assets HTTP ' + assetsRes.status);
  }
  const html = await readBoundedText(assetsRes, MAX_RESPONSE_BYTES);
  return parseExpandedAssetsHtml(repo, version, html);
}

async function fetchWebFallback(repo: ProductRepo, signal: AbortSignal): Promise<ReleasePayload> {
  const ghRepo = githubRepoName(repo);
  const latestTag = await resolveLatestRedirectTag(ghRepo, signal);
  const latestAssets = await fetchExpandedAssets(repo, ghRepo, latestTag, signal);

  if (repo === 'FerricAndroid' && latestAssets.downloadUrl === null && latestAssets.portableUrl === null) {
    const atomRes = await fetch(`https://github.com/Raflyf/${ghRepo}/releases.atom`, {
      redirect: 'manual',
      signal,
      headers: { 'User-Agent': 'LivelyDesk-Release-Proxy' },
    });
    if (!atomRes.ok) {
      await atomRes.body?.cancel();
      throw new Error('Android releases feed HTTP ' + atomRes.status);
    }
    const feedXml = await readBoundedText(atomRes, MAX_RESPONSE_BYTES);
    const seen = new Set<string>([latestTag]);
    const tagRegex = /\/Raflyf\/Ferric\/releases\/tag\/([^"'<&\s?#]+)/g;
    let checked = 0;
    for (let m = tagRegex.exec(feedXml); m && checked < 5; m = tagRegex.exec(feedXml)) {
      const candidate = validateTagName(decodeURIComponent(m[1]));
      if (seen.has(candidate)) continue;
      seen.add(candidate);
      checked += 1;
      const assets = await fetchExpandedAssets(repo, ghRepo, candidate, signal);
      if (assets.downloadUrl !== null || assets.portableUrl !== null) {
        return { status: 'ready', version: candidate, ...assets, downloads: null };
      }
    }
    throw new Error('Missing Android APK assets in recent GitHub releases');
  }

  return {
    status: 'ready',
    version: latestTag,
    ...latestAssets,
    downloads: null,
  };
}

async function fetchReleaseWithBudget(repo: ProductRepo): Promise<FetchResult> {
  const budgetController = new AbortController();
  const timeout = setTimeout(() => budgetController.abort(new Error('Upstream budget exceeded')), TOTAL_BUDGET_MS);

  try {
    try {
      let payload: ReleasePayload;
      if (repo === 'FerricAndroid') {
        payload = await fetchAndroidApiRelease(budgetController.signal);
      } else {
        const ghRepo = githubRepoName(repo);
        const [latest, downloads] = await Promise.all([
          githubJson(`https://api.github.com/repos/Raflyf/${ghRepo}/releases/latest`, budgetController.signal).then(data =>
            parseApiRelease(repo, data),
          ),
          sumDownloads(repo, budgetController.signal).catch(() => null),
        ]);
        payload = { ...latest, downloads };
      }
      const hasAssets = payload.downloadUrl !== null || payload.portableUrl !== null;
      if (!hasAssets) {
        return { payload, cacheControl: 'no-store', memoryTtlMs: 0 };
      }
      const cacheControl =
        payload.downloads !== null
          ? 'public, max-age=120, s-maxage=300, stale-while-revalidate=1800'
          : 'public, max-age=60, s-maxage=180, stale-while-revalidate=600';
      return { payload, cacheControl, memoryTtlMs: MEMORY_TTL_MS };
    } catch (apiError) {
      if (budgetController.signal.aborted) throw apiError;
      const fallbackPayload = await fetchWebFallback(repo, budgetController.signal);
      const hasAssets = fallbackPayload.downloadUrl !== null || fallbackPayload.portableUrl !== null;
      if (!hasAssets) {
        return { payload: fallbackPayload, cacheControl: 'no-store', memoryTtlMs: 0 };
      }
      return {
        payload: fallbackPayload,
        cacheControl: 'public, max-age=30, s-maxage=30',
        memoryTtlMs: FALLBACK_MEMORY_TTL_MS,
      };
    }
  } finally {
    clearTimeout(timeout);
  }
}

function getOrFetchRelease(repo: ProductRepo): Promise<FetchResult> {
  const existing = inflight.get(repo);
  if (existing) return existing;

  const task = fetchReleaseWithBudget(repo)
    .then(result => {
      if (result.memoryTtlMs > 0) {
        responseCache.set(repo, {
          payload: result.payload,
          cacheControl: result.cacheControl,
          expiresAt: Date.now() + result.memoryTtlMs,
        });
      }
      return result;
    })
    .finally(() => {
      inflight.delete(repo);
    });

  inflight.set(repo, task);
  return task;
}

function raceWithSignal<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T> {
  if (!signal) return promise;
  if (signal.aborted) return Promise.reject(signal.reason ?? new Error('Request aborted'));
  return new Promise<T>((resolve, reject) => {
    const onAbort = () => reject(signal.reason ?? new Error('Request aborted'));
    signal.addEventListener('abort', onAbort, { once: true });
    promise.then(
      value => {
        signal.removeEventListener('abort', onAbort);
        resolve(value);
      },
      err => {
        signal.removeEventListener('abort', onAbort);
        reject(err);
      },
    );
  });
}

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
};

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const params = [...url.searchParams.entries()];
  if (params.length !== 1 || params[0][0] !== 'repo') {
    return Response.json(
      { error: 'Invalid query parameters' },
      { status: 400, headers: { 'Cache-Control': 'no-store', ...SECURITY_HEADERS } },
    );
  }

  const repoParam = params[0][1];
  if (!ALLOWED_REPOS.has(repoParam as ProductRepo)) {
    return Response.json(
      { error: 'Invalid repository parameter' },
      { status: 400, headers: { 'Cache-Control': 'no-store', ...SECURITY_HEADERS } },
    );
  }
  const repo = repoParam as ProductRepo;

  const cached = responseCache.get(repo);
  if (cached && cached.expiresAt > Date.now()) {
    return Response.json(cached.payload, {
      status: 200,
      headers: { 'Cache-Control': cached.cacheControl, ...SECURITY_HEADERS },
    });
  }

  try {
    const result = await raceWithSignal(getOrFetchRelease(repo), request.signal);
    return Response.json(result.payload, {
      status: 200,
      headers: { 'Cache-Control': result.cacheControl, ...SECURITY_HEADERS },
    });
  } catch (error) {
    console.error('Release proxy failed for', repo, error);
    return Response.json(
      { error: 'Release metadata unavailable' },
      { status: 502, headers: { 'Cache-Control': 'no-store', ...SECURITY_HEADERS } },
    );
  }
}
