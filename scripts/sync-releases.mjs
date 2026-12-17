import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const MANIFEST_PATH = resolve(import.meta.dirname, '..', 'src', 'release-manifest.json');
const OWNER = 'Raflyf';
const TAG_RE = /^(?:android-)?v?\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const SAFE_FILE_RE = /^[A-Za-z0-9._-]+$/;
const REQUEST_TIMEOUT_MS = 10_000;
const strict = process.argv.includes('--strict');

function formatSizeMb(bytes) {
  if (typeof bytes !== 'number' || !Number.isSafeInteger(bytes) || bytes <= 0) {
    throw new Error('Invalid asset byte size');
  }
  return (bytes / 1_000_000).toFixed(1) + ' MB';
}

function validateTag(raw) {
  if (typeof raw !== 'string') throw new Error('Release tag must be a string');
  const tag = raw.trim();
  if (!tag || tag.includes('..') || !TAG_RE.test(tag)) {
    throw new Error(`Invalid release tag: ${raw}`);
  }
  return tag;
}

function validateAssetName(raw) {
  if (typeof raw !== 'string' || !SAFE_FILE_RE.test(raw) || raw.includes('..')) {
    throw new Error(`Unsafe asset name: ${raw}`);
  }
  return raw;
}

function githubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'LivelyDesk-Build-Sync',
  };
  const token = (process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '').trim();
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error(`Timeout fetching ${url}`)), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal, headers: githubHeaders() });
    if (!res.ok) {
      throw new Error(`GitHub API HTTP ${res.status} for ${url}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function extractEntry(release, isAndroid) {
  if (!release || typeof release !== 'object' || release.draft !== false || release.prerelease !== false) {
    throw new Error('Release must be published and non-prerelease');
  }
  const tag = validateTag(release.tag_name);
  const version = tag.replace(/^(?:android-)?v/i, '');
  const publishedAt = typeof release.published_at === 'string' && !Number.isNaN(Date.parse(release.published_at))
    ? release.published_at
    : null;
  const assets = Array.isArray(release.assets) ? release.assets : [];

  const installer = isAndroid
    ? (assets.find(a => typeof a?.name === 'string' && /-arm64-v8a\.apk$/i.test(a.name))
      ?? assets.find(a => typeof a?.name === 'string' && /\.apk$/i.test(a.name) && !/universal/i.test(a.name)))
    : assets.find(a => typeof a?.name === 'string' && /(?:setup|installer).*\.(?:msi|exe)$/i.test(a.name));

  const portable = isAndroid
    ? assets.find(a => typeof a?.name === 'string' && /universal.*\.apk$/i.test(a.name))
    : assets.find(a => typeof a?.name === 'string' && /\.zip$/i.test(a.name));

  if (!installer) {
    throw new Error(`Missing installer asset for ${tag}`);
  }

  return {
    version,
    tag,
    publishedAt,
    installerName: validateAssetName(installer.name),
    installerSizeMb: formatSizeMb(installer.size),
    portableName: portable ? validateAssetName(portable.name) : null,
    portableSizeMb: portable ? formatSizeMb(portable.size) : null,
  };
}

function pickLatestPublishedDate(entries) {
  let latestMs = 0;
  for (const entry of entries) {
    if (!entry.publishedAt) continue;
    const ms = Date.parse(entry.publishedAt);
    if (Number.isFinite(ms) && ms > latestMs) latestMs = ms;
  }
  return latestMs > 0 ? new Date(latestMs).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
}

const MAX_FERRIC_PAGES = 5;

async function findFerricReleases() {
  let ferricDesktop = null;
  let ferricAndroid = null;

  for (let page = 1; page <= MAX_FERRIC_PAGES; page++) {
    const batch = await fetchJson(`https://api.github.com/repos/${OWNER}/Ferric/releases?per_page=50&page=${page}`);
    if (!Array.isArray(batch)) {
      throw new Error('Expected release array for Ferric');
    }
    for (const r of batch) {
      if (!r || r.draft !== false || r.prerelease !== false || !Array.isArray(r.assets)) continue;
      if (
        !ferricDesktop
        && typeof r.tag_name === 'string'
        && /^v/i.test(r.tag_name)
        && r.assets.some(a => typeof a?.name === 'string' && /(?:setup|installer).*\.(?:msi|exe)$/i.test(a.name))
      ) {
        ferricDesktop = r;
      }
      if (
        !ferricAndroid
        && r.assets.some(a => typeof a?.name === 'string' && /\.apk$/i.test(a.name))
      ) {
        ferricAndroid = r;
      }
      if (ferricDesktop && ferricAndroid) break;
    }
    if ((ferricDesktop && ferricAndroid) || batch.length < 50) break;
  }

  if (!ferricDesktop || !ferricAndroid) {
    throw new Error('Missing stable Desktop or Android release in Raflyf/Ferric');
  }
  return { ferricDesktop, ferricAndroid };
}

async function buildManifest() {
  const [wlLatest, tbLatest, { ferricDesktop, ferricAndroid }] = await Promise.all([
    fetchJson(`https://api.github.com/repos/${OWNER}/WallpaperLive/releases/latest`),
    fetchJson(`https://api.github.com/repos/${OWNER}/TransparentBar/releases/latest`),
    findFerricReleases(),
  ]);

  const WallpaperLive = extractEntry(wlLatest, false);
  const TransparentBar = extractEntry(tbLatest, false);
  const Ferric = extractEntry(ferricDesktop, false);
  const FerricAndroid = extractEntry(ferricAndroid, true);

  return {
    latestPublishedDate: pickLatestPublishedDate([WallpaperLive, TransparentBar, Ferric, FerricAndroid]),
    WallpaperLive,
    TransparentBar,
    Ferric,
    FerricAndroid,
  };
}

try {
  const next = await buildManifest();
  const nextJson = JSON.stringify(next, null, 2) + '\n';
  let prevJson = '';
  try {
    prevJson = readFileSync(MANIFEST_PATH, 'utf8').replace(/\r\n/g, '\n');
  } catch {
    // Manifest missing; write fresh copy.
  }

  if (nextJson === prevJson) {
    console.log('release-manifest: already up to date.');
  } else {
    writeFileSync(MANIFEST_PATH, nextJson, 'utf8');
    console.log(
      `release-manifest: updated (WallpaperLive ${next.WallpaperLive.tag}, TransparentBar ${next.TransparentBar.tag}, Ferric ${next.Ferric.tag}, FerricAndroid ${next.FerricAndroid.tag}).`,
    );
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  if (strict) {
    console.error(`release-manifest sync failed: ${message}`);
    process.exit(1);
  }
  console.warn(`release-manifest: keeping existing snapshot (${message})`);
}
