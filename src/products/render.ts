import { products, type ProductSlug } from './content.ts';
import { escapeHtml, renderBlock, renderSiteHeader, renderSiteFooter } from '../docs/render.ts';
import { docSources } from '../docs/content.ts';
import { renderPageMetadata, siteOrigin, type PageLanguage } from '../seo.ts';
import releaseManifest from '../release-manifest.json';

interface GalleryShot {
  id: string;
  label: string;
  base: string;
  version?: string;
  width?: number;
  height?: number;
  caption: string;
  alt: string;
}

function getFerricGallery(id: boolean): GalleryShot[] {
  if (id) {
    return [
      {
        id: 'home',
        label: 'Desktop & Liquid Glass',
        base: 'ferric-home',
        version: 'v4',
        width: 1280,
        height: 696,
        caption: 'Ruang kerja Ferric v0.1.5 dengan latar foto kustom, pill & kartu Liquid Glass kristal, efek partikel Snowfall menumpuk di bar pemutar, tombol Recap & Social, playlist Spotify tersinkron, Quick Picks, Recommended Stations, serta sidebar Lirik real-time.',
        alt: 'Ruang kerja desktop Ferric v0.1.5 menampilkan latar foto kustom, Liquid Glass, efek Snowfall, playlist Spotify tersinkron, Quick Picks, Recommended Stations, dan panel lirik tersinkron',
      },
      {
        id: 'lyrics',
        label: 'Fullscreen Lyrics (v0.1.5)',
        base: 'ferric-lyrics',
        version: 'v2',
        width: 1280,
        height: 698,
        caption: 'Fullscreen Synced Lyrics v0.1.5: latar adaptif warna sampul dengan partikel Snowfall, telemetri jalur sinyal real-time (OPUS 16b/44.1k -> 10.0s Bass-Swap Automix -> 10-Band EQ -> WASAPI 48.0 kHz), visualizer gelombang, serta pill Liquid Glass (Cover, Video, -0.5s/+0.5s, Copy, Radio).',
        alt: 'Tampilan Fullscreen Synced Lyrics Ferric v0.1.5 dengan partikel Snowfall, telemetri jalur sinyal audio, visualizer gelombang, dan lirik tersinkron',
      },
      {
        id: 'taskmgr-lyrics',
        label: 'Lirik Task Manager (51.6 MB)',
        base: 'ferric-taskmgr-lyrics',
        version: 'v1',
        width: 1024,
        height: 555,
        caption: 'Task Manager Windows 11 berdampingan dengan Fullscreen Synced Lyrics + visualizer aktif pada tangkapan observasi Ferric v0.1.1: 51.6 MB memori, 2.8% CPU, 0 MB/s disk.',
        alt: 'Task Manager Windows 11 menampilkan Ferric v0.1.1 saat Fullscreen Synced Lyrics aktif di 51.6 MB memori dan 2.8% CPU',
      },
      {
        id: 'taskmgr-tray',
        label: 'Pemutaran Tray (13.3 MB)',
        base: 'ferric-taskmgr-tray',
        version: 'v1',
        width: 1024,
        height: 551,
        caption: 'Task Manager dan system tray Windows 11 saat Ferric memutar lagu di latar belakang (tangkapan observasi v0.1.1): 13.3 MB memori, 0.5% CPU, 0% GPU dengan pemangkasan working set otomatis.',
        alt: 'Task Manager dan system tray Windows 11 menampilkan Ferric v0.1.1 memutar di latar belakang pada 13.3 MB memori dan 0.5% CPU',
      },
    ];
  }
  return [
    {
      id: 'home',
      label: 'Desktop & Liquid Glass',
      base: 'ferric-home',
      version: 'v4',
      width: 1280,
      height: 696,
      caption: 'Ferric v0.1.5 desktop workspace with custom photo backdrop, achromatic Liquid Glass pills and cards, Snowfall ambient FX with player-bar accumulation, Recap & Social pills, synced Spotify playlists, Quick Picks, Recommended Stations, and live Lyrics sidebar.',
      alt: 'Ferric v0.1.5 desktop workspace showing custom photo backdrop, Liquid Glass refraction, Snowfall FX, synced Spotify playlists, Quick Picks, Recommended Stations, and live Lyrics sidebar',
    },
    {
      id: 'lyrics',
      label: 'Fullscreen Lyrics (v0.1.5)',
      base: 'ferric-lyrics',
      version: 'v2',
      width: 1280,
      height: 698,
      caption: 'Fullscreen Synced Lyrics v0.1.5: cover-matched ambient stage with Snowfall FX, live signal path telemetry (OPUS 16b/44.1k -> 10.0s Bass-Swap Automix -> 10-Band EQ -> WASAPI 48.0 kHz), waveform visualizer, and Liquid Glass bottom controls (Cover, Video, -0.5s/+0.5s, Copy, Radio).',
      alt: 'Ferric v0.1.5 Fullscreen Synced Lyrics stage showing Snowfall particles, live signal path telemetry, waveform visualizer, and synced lyrics',
    },
    {
      id: 'taskmgr-lyrics',
      label: 'Lyrics Task Manager (51.6 MB)',
      base: 'ferric-taskmgr-lyrics',
      version: 'v1',
      width: 1024,
      height: 555,
      caption: 'Windows 11 Task Manager alongside Fullscreen Synced Lyrics + visualizer active (v0.1.1 observed capture): 51.6 MB memory, 2.8% CPU, 0 MB/s disk.',
      alt: 'Windows 11 Task Manager showing Ferric v0.1.1 during Fullscreen Synced Lyrics at 51.6 MB memory and 2.8% CPU',
    },
    {
      id: 'taskmgr-tray',
      label: 'Tray Playback (13.3 MB)',
      base: 'ferric-taskmgr-tray',
      version: 'v1',
      width: 1024,
      height: 551,
      caption: 'Windows 11 Task Manager and system tray showing Ferric playing in the background (v0.1.1 observed capture) at 13.3 MB memory, 0.5% CPU, and 0% GPU with automatic working-set trimming.',
      alt: 'Windows 11 Task Manager and system tray showing Ferric v0.1.1 playing in background at 13.3 MB memory and 0.5% CPU',
    },
  ];
}

function getFerricAndroidGallery(id: boolean): GalleryShot[] {
  if (id) {
    return [
      {
        id: 'overview',
        label: 'Ringkasan 3 Layar',
        base: 'ferric-android-overview',
        version: 'v4',
        width: 1280,
        height: 720,
        caption: 'Tampilan 3 layar Ferric Android v0.1.5: Home berlatar foto kustom & Liquid Glass + Snowfall, Full Player dengan sakelar Audio/Video & Wi-Fi Connect, dan Share Studio 3D ekspor MP4 H.264/AAC.',
        alt: 'Tampilan komposit tiga layar Ferric Android v0.1.5 menampilkan Home, Full Player Audio/Video, dan Share Studio 3D',
      },
      {
        id: 'home',
        label: 'Home & Liquid Glass',
        base: 'ferric-android-home',
        version: 'v4',
        width: 1280,
        height: 720,
        caption: 'Layar Home Ferric Android v0.1.5 dengan latar foto kustom, efek partikel Snowfall 120 FPS, pill Social & Connect, Quick Picks, dan dock navigasi AGSL Liquid Glass bergaya iOS 26 (fallback LegacyFrostBlur di Android 9-12).',
        alt: 'Layar Home Ferric Android v0.1.5 dengan foto latar kustom, Snowfall FX, pill Social dan Connect, serta dock Liquid Glass',
      },
      {
        id: 'share',
        label: 'Share Studio 3D (MP4 & Poster)',
        base: 'ferric-android-share',
        version: 'v4',
        width: 1280,
        height: 720,
        caption: 'Share Studio v0.1.5 (Photo | Video | Poster): kemiringan perspektif 3D dengan kesamaan pratinjau-ke-ekspor Liquid Glass RenderNode, Card Size 65%-105%, klip MP4 9:16 & 1:1, 8 templat Poster responsif, Behind-Subject ML Kit, dan 9 frame overlay.',
        alt: 'Layar Lyric Video Share Studio Ferric Android v0.1.5 mode Video menampilkan kartu refraksi Liquid Glass dan kontrol ekspor MP4',
      },
      {
        id: 'you',
        label: 'You Hub, Social & Recap',
        base: 'ferric-android-you',
        version: 'v4',
        width: 1280,
        height: 720,
        caption: 'Tab You Ferric Android v0.1.5: sinkronisasi dua arah YouTube Music, Spotify, dan OpenSubsonic, Ferric Social & Jam, Ferric Connect TOFU, Equalizer 64-bit, Theme Studio, Year in Sound Recap, serta update APK in-app SHA-256.',
        alt: 'Tab You Ferric Android v0.1.5 menampilkan Spotify, YouTube Music, OpenSubsonic, Ferric Social, Ferric Connect, Equalizer, Theme Studio, dan Recap',
      },
    ];
  }
  return [
    {
      id: 'overview',
      label: '3-Screen Overview',
      base: 'ferric-android-overview',
      version: 'v4',
      width: 1280,
      height: 720,
      caption: 'Ferric Android v0.1.5 device captures across Home (custom photo backdrop, Snowfall FX & Liquid Glass dock), Full Player (Audio/Video toggle & Connect route), and 3D Share Studio MP4 export.',
      alt: 'Three-screen composite view of Ferric Android v0.1.5 showing Home, Full Player Audio/Video switcher, and 3D Share Studio',
    },
    {
      id: 'home',
      label: 'Home & Liquid Glass',
      base: 'ferric-android-home',
      version: 'v4',
      width: 1280,
      height: 720,
      caption: 'Ferric Android v0.1.5 Home screen with custom photo backdrop, 120 FPS Snowfall particles, Social & Connect pills, Quick Picks, and iOS 26-style AGSL Liquid Glass navigation dock (LegacyFrostBlur fallback on Android 9-12).',
      alt: 'Ferric Android v0.1.5 Home screen showing custom photo backdrop, Snowfall FX, Social and Connect pills, and Liquid Glass dock',
    },
    {
      id: 'share',
      label: '3D Share Studio (MP4 & Poster)',
      base: 'ferric-android-share',
      version: 'v4',
      width: 1280,
      height: 720,
      caption: 'Share Studio v0.1.5 (Photo | Video | Poster): 3D card tilt with RenderNode Liquid Glass preview-to-export parity, 65%-105% Card Size, 9:16 & 1:1 H.264 MP4 export, 8 responsive Poster templates, ML Kit Behind-Subject layering, and 9 editorial frame overlays.',
      alt: 'Ferric Android v0.1.5 Lyric Video Share Studio showing Liquid Glass refraction card, frame overlay pills, Card Size slider, and MP4 export buttons',
    },
    {
      id: 'you',
      label: 'You Hub, Social & Recap',
      base: 'ferric-android-you',
      version: 'v4',
      width: 1280,
      height: 720,
      caption: 'You Hub in Ferric Android v0.1.5: YouTube Music, Spotify & OpenSubsonic sync, Ferric Social & Jam, TOFU X25519 Connect, 64-bit Studio Equalizer, Theme Studio, Year in Sound Recap, and in-app SHA-256 APK updates.',
      alt: 'Ferric Android v0.1.5 You Hub showing YouTube Music, Spotify, OpenSubsonic, Ferric Social, Ferric Connect, Equalizer, Theme Studio, History, and Recap',
    },
  ];
}

function getWallpaperLiveGallery(id: boolean): GalleryShot[] {
  if (id) {
    return [
      {
        id: 'library',
        label: 'Library & Acrylic',
        base: 'showcase-library',
        caption: 'Panel Smoked Ink Black Acrylic WallpaperLive dengan grid Library 3x3, pemilih FPS/Quality/GPU, dan Day Clock (cuplikan UI v0.2.4, identik dengan v0.2.5).',
        alt: 'Library Smoked Ink Black Acrylic WallpaperLive dengan grid thumbnail 3x3 dan Day Clock aktif',
      },
      {
        id: 'clock',
        label: 'Day Clock Studio',
        base: 'showcase-clock',
        caption: 'Tab Day Clock dengan tipografi Anurati, roda warna HSV dan input hex Confirm (#A31A37), serta lapisan di belakang ikon desktop (cuplikan v0.2.4).',
        alt: 'Tab Day Clock WallpaperLive menampilkan roda warna HSV, input hex, dan jam di desktop',
      },
      {
        id: 'settings',
        label: 'Settings & Cache',
        base: 'showcase-settings',
        caption: 'Pengaturan auto-pause, toggle Acrylic blur, pintasan Open TransparentBar, serta pengelola cache video 2 GiB (cuplikan v0.2.4).',
        alt: 'Tab Settings WallpaperLive dengan kontrol auto-pause, Acrylic blur, dan ukuran cache',
      },
      {
        id: 'cached',
        label: 'Cache 4K Siap (35.4 MB)',
        base: 'showcase-after-cache',
        caption: 'WallpaperLive v0.2.5 setelah cache GPU 4K selesai (~16 detik): Task Manager menunjukkan 35.4 MB RAM dan 1.8% CPU dengan panel terbuka.',
        alt: 'Task Manager WallpaperLive v0.2.5 menampilkan 35.4 MB RAM dan 1.8% CPU setelah cache 4K selesai',
      },
    ];
  }
  return [
    {
      id: 'library',
      label: 'Library & Acrylic',
      base: 'showcase-library',
      caption: 'Smoked Ink Black Acrylic panel with 3x3 Library grid, FPS/Quality/GPU selectors, and Day Clock (v0.2.4 UI capture, matches v0.2.5).',
      alt: 'WallpaperLive smoked Ink Black Acrylic Library with 3x3 thumbnail grid and active Day Clock',
    },
    {
      id: 'clock',
      label: 'Day Clock Studio',
      base: 'showcase-clock',
      caption: 'Day Clock tab with Anurati typography, HSV color wheel and confirmed hex input (#A31A37), and behind-icons desktop layering (v0.2.4 capture).',
      alt: 'WallpaperLive Day Clock tab with HSV wheel, hex picker, and desktop overlay',
    },
    {
      id: 'settings',
      label: 'Settings & Cache',
      base: 'showcase-settings',
      caption: 'Battery/fullscreen pause toggles, Acrylic blur switch, Open TransparentBar launcher, and 2 GiB video cache management (v0.2.4 capture).',
      alt: 'WallpaperLive Settings tab showing pause safeguards, Acrylic blur toggle, and cache size',
    },
    {
      id: 'cached',
      label: '4K Cached (35.4 MB)',
      base: 'showcase-after-cache',
      caption: 'WallpaperLive v0.2.5 ~16 seconds after 4K GPU caching completes: Task Manager shows 35.4 MB RAM and 1.8% CPU with the panel open.',
      alt: 'Task Manager showing WallpaperLive v0.2.5 at 35.4 MB RAM and 1.8% CPU after 4K cache finished',
    },
  ];
}

export function renderProductPage(slug: ProductSlug, lang: PageLanguage) {
  const product = products[slug];
  const copy = product.copy[lang];
  const id = lang === 'id';
  const paths = { en: '/' + slug, id: '/' + slug + '/id' };
  const home = id ? '/id' : '/';
  const guide = id ? '/doc/id' : '/doc';
  const canonical = siteOrigin + paths[lang];
  const releaseUrl = product.repository + '/releases/tag/v' + product.version;
  const source = docSources.find(item => item.name === product.name) ?? {
    name: product.name,
    revision: 'main',
    url: slug === 'ferric-android'
      ? product.repository + '/tree/main/apps/ferric-android'
      : product.repository + '/blob/main/README.md',
  };
  const screenshotUrl = slug === 'wallpaperlive'
    ? siteOrigin + '/images/opt/showcase-library-1280-v2.webp'
    : slug === 'ferric'
      ? siteOrigin + '/images/opt/ferric-home-1280-v4.webp'
      : slug === 'ferric-android'
        ? siteOrigin + '/images/opt/ferric-android-overview-1280-v4.webp'
        : siteOrigin + '/images/opt/desktop-preview-1200-v3.webp';
  const appCategory = slug === 'ferric' || slug === 'ferric-android' ? 'MultimediaApplication' : 'UtilitiesApplication';
  const operatingSystem = slug === 'ferric-android' ? 'Android 9+ (API 28+)' : 'Windows 10, Windows 11 (x64)';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': canonical + '#page', url: canonical, name: copy.title, description: copy.description, inLanguage: lang,
        isPartOf: { '@id': siteOrigin + '/#website' }, mainEntity: { '@id': canonical + '#app' } },
      { '@type': 'SoftwareApplication', '@id': canonical + '#app', name: product.name, url: canonical, description: copy.intro,
        softwareVersion: product.version,
        screenshot: screenshotUrl,
        operatingSystem, applicationCategory: appCategory, isAccessibleForFree: true,
        image: siteOrigin + product.icon, downloadUrl: releaseUrl, sameAs: product.repository,
        license: product.license === 'MIT' ? 'https://opensource.org/license/mit' : 'https://www.gnu.org/licenses/gpl-3.0.html',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: releaseUrl } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'LivelyDesk', item: siteOrigin + home },
        { '@type': 'ListItem', position: 2, name: product.name, item: canonical },
      ] },
    ],
  };
  const ogImage = slug === 'wallpaperlive'
    ? '/images/og-wallpaperlive-v1.jpg'
    : slug === 'ferric'
      ? '/images/og-ferric-v6.jpg'
      : slug === 'ferric-android'
        ? '/images/og-ferric-android-v4.jpg'
        : '/images/og-transparentbar-v3.jpg';
  const ogImageAlt = slug === 'wallpaperlive'
    ? (id
        ? 'WallpaperLive - Wallpaper bergerak 4K GPU cache dan Day Clock untuk Windows 10 & 11'
        : 'WallpaperLive - 4K GPU-cached live wallpapers and Day Clock for Windows 10 & 11')
    : slug === 'ferric'
      ? (id
          ? 'Ferric - Pemutar musik native Rust untuk Windows 10 & 11 dengan Liquid Glass, Social, Year in Sound, dan sinkronisasi Spotify'
          : 'Ferric - Native Rust music player for Windows 10 & 11 with Liquid Glass, Social, Year in Sound, and Spotify sync')
      : slug === 'ferric-android'
        ? (id
            ? 'Ferric Android - Pemutar musik Android 9+ dengan Crystal Liquid Glass, Social, Share Studio 3D, Oboe Rust, dan sinkronisasi Spotify'
            : 'Ferric Android - Android 9+ music player with Crystal Liquid Glass, Social, 3D Share Studio, pure-Rust Oboe engine, and Spotify sync')
        : (id
            ? 'TransparentBar - Taskbar transparan, Blur, dan Acrylic 0.2 MB untuk Windows 10 & 11'
            : 'TransparentBar - Lightweight 0.2 MB transparent, Blur, and Acrylic taskbar for Windows 10 & 11');
  const head = renderPageMetadata({
    title: copy.title,
    description: copy.description,
    lang,
    paths,
    schema,
    image: ogImage,
    imageAlt: ogImageAlt,
  });
  const sections = copy.sections.map(section => '<section data-reveal class="docs-section" id="' + escapeHtml(section.id) + '"><h2>' + escapeHtml(section.title) + '</h2>' + section.blocks.map(block => renderBlock(block, section.title)).join('') + '</section>').join('');
  const iconWebp = slug === 'wallpaperlive'
    ? '/icons/wallpaperlive-256-v1.webp'
    : slug === 'ferric' || slug === 'ferric-android'
      ? '/icons/ferric-256-v2.webp'
      : '/icons/transparentbar-256-v2.webp';

  const fullViewLabel = id ? 'Layar penuh' : 'Full view';
  const stageChromeBar = '<div class="product-stage-bar"><div class="product-stage-id"><span class="product-stage-dot" aria-hidden="true"></span><span>' +
    escapeHtml(product.name + ' v' + product.version) +
    '</span></div><button type="button" class="product-lightbox-open" aria-label="' + escapeHtml(fullViewLabel + ': ' + product.name) + '">' +
    escapeHtml(fullViewLabel) + '</button></div>';

  let previewBlock: string;
  if (slug === 'wallpaperlive') {
    const gallery = getWallpaperLiveGallery(id);
    const primary = gallery[0];
    const buttons = gallery.map((shot, idx) => {
      const thumb640 = '/images/opt/' + shot.base + '-640-v2.webp';
      const full1280 = '/images/opt/' + shot.base + '-1280-v2.webp';
      const fullSrcSet = thumb640 + ' 640w, ' + full1280 + ' 1280w';
      return '<button type="button" class="product-gallery-btn" aria-pressed="' + (idx === 0 ? 'true' : 'false') + '"' +
        ' data-gallery-src="' + escapeHtml(full1280) + '"' +
        ' data-gallery-srcset="' + escapeHtml(fullSrcSet) + '"' +
        ' data-gallery-alt="' + escapeHtml(shot.alt) + '"' +
        ' data-gallery-caption="' + escapeHtml(shot.caption) + '">' +
        '<img src="' + escapeHtml(thumb640) + '" alt="" width="320" height="180" loading="lazy" decoding="async" />' +
        '<span>' + escapeHtml(shot.label) + '</span>' +
        '</button>';
    }).join('');

    previewBlock = '<figure data-reveal data-spotlight class="product-preview product-stage-shell" data-product-gallery>' +
      stageChromeBar +
      '<picture>' +
      '<source type="image/webp" data-gallery-source srcSet="' + escapeHtml('/images/opt/' + primary.base + '-640-v2.webp 640w, /images/opt/' + primary.base + '-1280-v2.webp 1280w') + '" sizes="(max-width: 768px) 92vw, 1040px" />' +
      '<img class="motion-card" data-gallery-img src="' + escapeHtml('/images/opt/' + primary.base + '-1280-v2.webp') + '" alt="' + escapeHtml(primary.alt) + '" width="1280" height="720" fetchpriority="high" decoding="async" />' +
      '</picture>' +
      '<figcaption data-gallery-caption>' + escapeHtml(primary.caption) + ' ' + escapeHtml(id ? 'Artwork bukan bagian unduhan aplikasi.' : 'Artwork is not included in the app download.') + '</figcaption>' +
      '<div class="product-gallery-thumbs" role="group" aria-label="' + escapeHtml(id ? 'Galeri cuplikan WallpaperLive' : 'WallpaperLive screenshot gallery') + '">' + buttons + '</div>' +
      '</figure>';
  } else if (slug === 'ferric') {
    const gallery = getFerricGallery(id);
    const primary = gallery[0];
    const buttons = gallery.map((shot, idx) => {
      const ver = shot.version ?? 'v1';
      const thumb640 = '/images/opt/' + shot.base + '-640-' + ver + '.webp';
      const full1024 = '/images/opt/' + shot.base + '-1280-' + ver + '.webp';
      const fullSrcSet = thumb640 + ' 640w, ' + full1024 + ' ' + String(shot.width ?? 1024) + 'w';
      return '<button type="button" class="product-gallery-btn" aria-pressed="' + (idx === 0 ? 'true' : 'false') + '"' +
        ' data-gallery-src="' + escapeHtml(full1024) + '"' +
        ' data-gallery-srcset="' + escapeHtml(fullSrcSet) + '"' +
        ' data-gallery-alt="' + escapeHtml(shot.alt) + '"' +
        ' data-gallery-caption="' + escapeHtml(shot.caption) + '">' +
        '<img src="' + escapeHtml(thumb640) + '" alt="" width="320" height="174" loading="lazy" decoding="async" />' +
        '<span>' + escapeHtml(shot.label) + '</span>' +
        '</button>';
    }).join('');

    const primaryVer = primary.version ?? 'v4';
    const primaryW = primary.width ?? 1280;
    const primaryH = primary.height ?? 696;
    previewBlock = '<figure data-reveal data-spotlight class="product-preview product-stage-shell" data-product-gallery>' +
      stageChromeBar +
      '<picture>' +
      '<source type="image/webp" data-gallery-source srcSet="' + escapeHtml('/images/opt/' + primary.base + '-640-' + primaryVer + '.webp 640w, /images/opt/' + primary.base + '-1280-' + primaryVer + '.webp ' + String(primaryW) + 'w') + '" sizes="(max-width: 768px) 92vw, 1040px" />' +
      '<img class="motion-card" data-gallery-img src="' + escapeHtml('/images/opt/' + primary.base + '-1280-' + primaryVer + '.webp') + '" alt="' + escapeHtml(primary.alt) + '" width="' + String(primaryW) + '" height="' + String(primaryH) + '" fetchpriority="high" decoding="async" />' +
      '</picture>' +
      '<figcaption data-gallery-caption>' + escapeHtml(primary.caption) + ' ' + escapeHtml(id ? 'Sampul album dan judul lagu milik pemiliknya masing-masing dan tidak disertakan dalam unduhan aplikasi.' : 'Album artwork and track titles belong to their respective owners and are not included in the app download.') + '</figcaption>' +
      '<div class="product-gallery-thumbs" role="group" aria-label="' + escapeHtml(id ? 'Galeri cuplikan Ferric' : 'Ferric screenshot gallery') + '">' + buttons + '</div>' +
      '</figure>';
  } else if (slug === 'ferric-android') {
    const gallery = getFerricAndroidGallery(id);
    const primary = gallery[0];
    const buttons = gallery.map((shot, idx) => {
      const ver = shot.version ?? 'v4';
      const thumb640 = '/images/opt/' + shot.base + '-640-' + ver + '.webp';
      const full1280 = '/images/opt/' + shot.base + '-1280-' + ver + '.webp';
      const fullSrcSet = thumb640 + ' 640w, ' + full1280 + ' ' + String(shot.width ?? 1280) + 'w';
      return '<button type="button" class="product-gallery-btn" aria-pressed="' + (idx === 0 ? 'true' : 'false') + '"' +
        ' data-gallery-src="' + escapeHtml(full1280) + '"' +
        ' data-gallery-srcset="' + escapeHtml(fullSrcSet) + '"' +
        ' data-gallery-alt="' + escapeHtml(shot.alt) + '"' +
        ' data-gallery-caption="' + escapeHtml(shot.caption) + '">' +
        '<img src="' + escapeHtml(thumb640) + '" alt="" width="320" height="180" loading="lazy" decoding="async" />' +
        '<span>' + escapeHtml(shot.label) + '</span>' +
        '</button>';
    }).join('');

    const primaryVer = primary.version ?? 'v4';
    previewBlock = '<figure data-reveal data-spotlight class="product-preview product-stage-shell" data-product-gallery>' +
      stageChromeBar +
      '<picture>' +
      '<source type="image/webp" data-gallery-source srcSet="' + escapeHtml('/images/opt/' + primary.base + '-640-' + primaryVer + '.webp 640w, /images/opt/' + primary.base + '-1280-' + primaryVer + '.webp 1280w') + '" sizes="(max-width: 768px) 92vw, 1040px" />' +
      '<img class="motion-card" data-gallery-img src="' + escapeHtml('/images/opt/' + primary.base + '-1280-' + primaryVer + '.webp') + '" alt="' + escapeHtml(primary.alt) + '" width="1280" height="720" fetchpriority="high" decoding="async" />' +
      '</picture>' +
      '<figcaption data-gallery-caption>' + escapeHtml(primary.caption) + ' ' + escapeHtml(id ? 'Sampul album dan judul lagu milik pemiliknya masing-masing dan tidak disertakan dalam APK.' : 'Album artwork and track titles belong to their respective owners and are not included in the APK.') + '</figcaption>' +
      '<div class="product-gallery-thumbs" role="group" aria-label="' + escapeHtml(id ? 'Galeri cuplikan Ferric Android' : 'Ferric Android screenshot gallery') + '">' + buttons + '</div>' +
      '</figure>';
  } else {
    previewBlock = '<figure data-reveal data-spotlight class="product-preview product-stage-shell" data-product-gallery>' +
      stageChromeBar +
      '<picture><source type="image/webp" data-gallery-source srcSet="/images/opt/desktop-preview-640-v3.webp 640w, /images/opt/desktop-preview-1200-v3.webp 1200w" sizes="(max-width: 768px) 92vw, 1040px" /><img class="motion-card" data-gallery-img src="/images/opt/desktop-preview-1200-v3.webp" alt="' + escapeHtml(id ? 'Pratinjau desktop mode gelap Windows 11 TransparentBar v0.2.7 dengan detail taskbar transparan.' : 'TransparentBar v0.2.7 dark-mode Windows 11 desktop preview with transparent taskbar detail.') + '" width="1200" height="925" fetchpriority="high" decoding="async" /></picture><figcaption data-gallery-caption>' + escapeHtml(id ? 'Pratinjau desktop mode gelap Windows 11 (v0.2.7, 27 November 2026) dengan detail taskbar transparan. Artwork bukan bagian unduhan aplikasi.' : 'Dark-mode Windows 11 desktop preview (v0.2.7, 27 November 2026) with transparent taskbar detail. Artwork is not included in the app download.') + '</figcaption></figure>';
  }

  const signingPolicy = slug === 'ferric-android'
    ? '<section data-reveal class="docs-section" id="code-signing-policy"><h2>' +
      escapeHtml(id ? 'Verifikasi APK & tanda tangan keystore resmi' : 'APK verification & official keystore signing') + '</h2>' +
      '<p>' + escapeHtml(id ? 'APK rilis Ferric Android diterbitkan dengan tanda tangan digital resmi dari keystore rilis LivelyDesk (CN=Rafly Firmansyah, OU=Ferric, O=LivelyDesk, C=ID), dibangun otomatis lewat alur GitHub Actions terpadu release.yml dengan perataan halaman ELF 16 KB.' : 'Official Ferric Android release APKs are cryptographically signed with the LivelyDesk release keystore (CN=Rafly Firmansyah, OU=Ferric, O=LivelyDesk, C=ID), built reproducibly via the public release.yml unified GitHub Actions workflow with 16 KB ELF page alignment verified.') + '</p>' +
      '<ul><li><strong>' + escapeHtml(id ? 'SHA-256 sertifikat APK:' : 'APK signing cert SHA-256:') + '</strong> <code>04c02b3524f84d1c247d9f51380048b315157c2b06344163ab9cfc956637fc5d</code></li>' +
      '<li><strong>' + escapeHtml(id ? 'Manifes SHA256SUMS.txt:' : 'SHA256SUMS.txt manifest:') + '</strong> ' + escapeHtml(id ? 'Cocokkan hash file APK yang Anda unduh dengan SHA256SUMS.txt sebelum memasang (atau verifikasi otomatis lewat updater in-app).' : 'Compare your downloaded APK SHA-256 digest against SHA256SUMS.txt before installing (or update with built-in SHA-256 verification inside About).') + '</li>' +
      '<li><strong>' + escapeHtml(id ? 'Pengelola:' : 'Maintainer:') + '</strong> <a href="https://github.com/Raflyf">Rafly Firmansyah (@Raflyf)</a></li></ul>' +
      '<div class="docs-links"><a href="' + escapeHtml(releaseUrl) + '">' + escapeHtml(id ? 'Halaman rilis APK resmi (v' + product.version + ')' : 'Official APK release (v' + product.version + ')') + '</a></div></section>'
    : '<section data-reveal class="docs-section" id="code-signing-policy"><h2>' +
      escapeHtml(id ? 'Verifikasi rilis & build unsigned' : 'Release verification & unsigned builds') + '</h2>' +
      '<p>' + escapeHtml(id ? 'Rilis yang diterbitkan saat ini bersifat unsigned (belum memakai sertifikat Authenticode berbayar). Semua rilis dibangun otomatis dari kode sumber repositori publik melalui GitHub Actions.' : 'Published releases are currently unsigned (no Authenticode code-signing certificate is active). All official releases are built transparently from public source via GitHub Actions.') + '</p>' +
      '<ul><li><strong>' + escapeHtml(id ? 'Checksum SHA-256:' : 'SHA-256 checksums:') + '</strong> ' + escapeHtml(id ? 'Cocokkan hash file lokal Anda dengan SHA256SUMS.txt pada halaman rilis sebelum menjalankan pemasang.' : 'Compare your local file digest against SHA256SUMS.txt on each GitHub Release before running Setup.') + '</li>' +
      '<li><strong>' + escapeHtml(id ? 'Pengelola:' : 'Maintainer:') + '</strong> <a href="https://github.com/Raflyf">Rafly Firmansyah (@Raflyf)</a></li>' +
      '<li><strong>' + escapeHtml(id ? 'Perlindungan Windows:' : 'Windows protections:') + '</strong> ' + escapeHtml(id ? 'Jangan menonaktifkan antivirus atau Windows Defender SmartScreen, dan jangan menjalankan Setup sebagai Administrator.' : 'Keep antivirus and Windows Defender protections enabled, and do not run Setup as Administrator.') + '</li></ul>' +
      '<div class="docs-links"><a href="' + escapeHtml(slug === 'ferric' ? product.repository + '#privacy--signing-notes' : product.repository + '#code-signing-policy') + '">' + escapeHtml(product.name + (id ? ' - Verifikasi rilis' : ' Release verification')) + '</a></div></section>';

  const privacyText = slug === 'wallpaperlive'
    ? (id
        ? 'WallpaperLive tidak mengumpulkan atau mengirim data pribadi, telemetri, atau path media lokal ke server pengembang maupun pihak ketiga. Pengaturan, pustaka, thumbnail, dan cache tersimpan lokal di %LOCALAPPDATA%\\WallpaperLive. Saat cek pembaruan aktif atau dipicu manual, aplikasi hanya mengirim permintaan HTTPS GET baca-saja ke api.github.com/repos/Raflyf/WallpaperLive/releases/latest tanpa path media atau identitas pribadi; pembaruan terverifikasi dan dekoder libmpv diunduh dari GitHub hanya atas persetujuan pengguna disertai verifikasi SHA-256.'
        : 'WallpaperLive does not collect or transmit personal data, telemetry, or local media paths to developer servers or third parties. Settings, library entries, thumbnails, and cache stay locally under %LOCALAPPDATA%\\WallpaperLive. Update checks send only read-only HTTPS GET requests to api.github.com/repos/Raflyf/WallpaperLive/releases/latest without media paths or personal identifiers; verified updates and the libmpv decoder download from GitHub only with user consent and SHA-256 verification.')
    : slug === 'ferric'
      ? (id
          ? 'Ferric tidak mengumpulkan atau mengirim telemetri, analitik, atau path pustaka lokal ke server pengembang. Database SQLite, cache sampul/stream, dan pengaturan tersimpan lokal di %LOCALAPPDATA%\\LivelyDesk\\Ferric dengan kredensial akun terenkripsi Windows DPAPI. Saat dijalankan, aplikasi memeriksa rilis di api.github.com (dapat dimatikan di Settings > About) dan memuat feed Home dari music.youtube.com serta CDN sampul (ditambah Spotify Pathfinder jika masuk akun Spotify). Pemutaran online memakai www.youtube.com / *.googlevideo.com, lirik memakai lrclib.net / api.lyrics.ovh bila berkas lokal tidak tersedia, sementara login Google/Spotify/Subsonic, Ferric Social & Jam, Discord IPC lokal, dan Ferric Connect (TOFU X25519 via LAN UDP 43821 atau relay E2EE) hanya aktif atas tindakan pengguna.'
          : 'Ferric does not collect or transmit telemetry, analytics, or local library paths to developer servers. Your SQLite database, caches, and settings stay locally under %LOCALAPPDATA%\\LivelyDesk\\Ferric with saved account credentials encrypted using Windows DPAPI. On startup, Ferric checks api.github.com for releases (opt-out in Settings > About) and loads Home shelves from music.youtube.com plus artwork CDNs (and Spotify Pathfinder when signed in to Spotify). On-demand playback uses www.youtube.com / *.googlevideo.com, lyrics query lrclib.net / api.lyrics.ovh when no local lyrics exist, while Google/Spotify/Subsonic sign-in, Ferric Social & Jam, local Discord IPC, and Ferric Connect (TOFU X25519 over LAN UDP 43821 or E2EE relay) operate strictly on user action.')
      : slug === 'ferric-android'
        ? (id
            ? 'Ferric Android tidak mengumpulkan atau mengirim telemetri maupun analitik ke server pengembang. Database pustaka lokal, cache audio offline, serta pengaturan disimpan di direktori privat aplikasi dengan enkripsi token akun memakai Android Keystore hardware (AES-256-GCM) dan akses folder lokal mengikuti Scoped Storage (MediaStore & SAF). Segmentasi subjek ML Kit untuk Poster berjalan lokal di perangkat (offline) dan ekspor Photo/Video/Poster/Recap disimpan ke perangkat hanya atas tindakan pengguna. Koneksi eksternal hanya menuju layanan pilihan Anda (YouTube Music, Spotify, OpenSubsonic, LRCLIB, Ferric Social/Jam) atau sesi terenkripsi Ferric Connect E2EE.'
            : 'Ferric Android collects and transmits zero analytics or telemetry to developer servers. Your SQLite library, offline cache, and settings stay in app-private storage, with account credentials encrypted inside hardware-backed Android Keystore (AES-256-GCM) and local folders accessed exclusively through Scoped Storage (MediaStore and SAF). ML Kit Subject Segmentation for Posters executes strictly on-device, and Share Studio / Recap exports save locally only on user action. Network traffic connects only to services you configure (YouTube Music, Spotify, OpenSubsonic, LRCLIB, Ferric Social/Jam) or user-initiated Ferric Connect E2EE handoff.')
        : (id
            ? 'TransparentBar tidak mengumpulkan atau mengirim data pribadi, telemetri, atau tangkapan layar ke server pengembang. Preferensi tersimpan lokal di HKCU\\Software\\TransparentBar (TaskbarConnector, SolidOnMaximize, PauseTransparency, BackgroundEffect, BackgroundOpacity, CheckUpdatesAtStartup) dan log startup terpangkas otomatis di %LOCALAPPDATA%\\TransparentBar\\startup.log. Sampel tepi layar konektor hanya diproses di memori. Cek pembaruan hanya mengirim permintaan HTTPS baca-saja ke github.com dan api.github.com untuk membandingkan tag rilis.'
            : 'TransparentBar does not collect or transmit personal data, telemetry, or screen captures to developer servers. Preferences stay locally under HKCU\\Software\\TransparentBar (TaskbarConnector, SolidOnMaximize, PauseTransparency, BackgroundEffect, BackgroundOpacity, CheckUpdatesAtStartup) and auto-trimmed startup diagnostics under %LOCALAPPDATA%\\TransparentBar\\startup.log. Connector edge samples remain in memory only. Update checks send only read-only HTTPS requests to github.com and api.github.com to compare release tags.');

  const privacyHeading = id ? 'Kebijakan privasi' : 'Privacy policy';
  const privacyPolicy = '<section data-reveal class="docs-section" id="privacy-policy"><h2>' + escapeHtml(privacyHeading) + '</h2>' +
    '<p>' + escapeHtml(privacyText) + '</p>' +
    '<div class="docs-links"><a href="' + escapeHtml(slug === 'ferric-android' ? product.repository + '#privacy--signing-notes' : slug === 'ferric' ? product.repository + '#privacy--signing-notes' : product.repository + '#privacy-policy') + '">' + escapeHtml(product.name + ' - ' + privacyHeading) + '</a></div></section>';

  const platformSummary = slug === 'ferric-android' ? 'Android 9+ (API 28+)' : 'Windows 10/11 x64';
  const guideHref = copy.guideSection ? guide + '#' + copy.guideSection : '#setup';
  const guideActionLabel = copy.guideSection
    ? (id ? 'Panduan penggunaan' : 'Read the user guide')
    : (id ? 'Cara pasang APK' : 'How to install APK');
  const noteSecurity = slug === 'ferric-android'
    ? (id
        ? 'APK resmi ditandatangani dengan keystore rilis Ferric Android (verifikasi SHA256SUMS.txt dan sidik jari sertifikat 04c02b35...7fc5d sebelum memasang).'
        : 'Official APKs are signed with the Ferric Android release keystore (verify SHA256SUMS.txt and cert fingerprint 04c02b35...7fc5d before installing).')
    : (id
        ? 'Rilis resmi belum bertanda tangan digital (unsigned). Ikuti kebijakan keamanan perangkat dan periksa checksum SHA-256 sebelum pemasangan; jangan menonaktifkan antivirus atau proteksi Windows.'
        : 'Official builds are unsigned. Follow your device security policy and verify SHA-256 checksums before installing; do not disable antivirus or Windows protection.');
  const secondHelpLink = copy.guideSection
    ? '<a href="' + escapeHtml(guide + '#troubleshooting') + '">' + escapeHtml(id ? 'Pemecahan masalah' : 'Troubleshooting') + '</a>'
    : '<a href="' + escapeHtml(guide) + '">' + escapeHtml(id ? 'Dokumentasi suite desktop' : 'Desktop suite documentation') + '</a>';
  const firstHelpLabel = copy.guideSection
    ? (id ? 'Instalasi dan penggunaan ' : 'Install and use ') + product.name
    : (id ? 'Pasang & atur ' : 'Install & set up ') + product.name;
  const codeSigningLabel = slug === 'ferric-android'
    ? (id ? 'Verifikasi APK' : 'APK verification')
    : (id ? 'Verifikasi rilis' : 'Release verification');

  const downloadRepoMap: Record<ProductSlug, string> = {
    wallpaperlive: 'WallpaperLive',
    transparentbar: 'TransparentBar',
    ferric: 'Ferric',
    'ferric-android': 'FerricAndroid',
  };
  const fallbackDownloadHref = home + '#download';

  const telemetryBySlug: Record<ProductSlug, { key: string; value: string; note: string }[]> = {
    wallpaperlive: [
      { key: id ? 'Memori Tray' : 'Tray Memory', value: '24.3 MB', note: id ? '449.8 MB saat cache 4K · 2.1 MB jeda' : '449.8 MB during 4K cache · 2.1 MB paused' },
      { key: id ? 'Pipeline Video' : 'Video Pipeline', value: 'D3D11VA + libmpv', note: id ? 'Cache H.264 native & Day Clock Anurati' : 'Screen-native H.264 cache & Day Clock' },
      { key: id ? 'Versi & Lisensi' : 'Release & License', value: 'v' + product.version + ' · ' + product.license, note: platformSummary },
    ],
    transparentbar: [
      { key: id ? 'Memori Host' : 'Host Memory', value: '0.2 MB', note: id ? '0% CPU & 0% GPU saat idle' : '0% CPU & 0% GPU idle footprint' },
      { key: id ? 'Integrasi OS' : 'OS Integration', value: 'Win32 DWM & XAML', note: id ? 'Mode Bening, Blur, Acrylic (20%-80%) & IPC' : 'Clear, Blur, Acrylic (20%-80%) & IPC' },
      { key: id ? 'Versi & Lisensi' : 'Release & License', value: 'v' + product.version + ' · ' + product.license, note: platformSummary },
    ],
    ferric: [
      { key: id ? 'Memori Idle / Tray' : 'Idle / Tray RAM', value: '6.0 MB / 13.3 MB', note: id ? '51.6 MB Lirik Layar Penuh · 0% GPU tray' : '51.6 MB Fullscreen Lyrics · 0% GPU tray' },
      { key: id ? 'Mesin & UI' : 'Engine & UI', value: 'DX11 Liquid Glass + WASAPI', note: id ? 'Spotify/YTM, Social & Jam, Year in Sound' : 'Spotify/YTM, Social & Jam, Year in Sound' },
      { key: id ? 'Versi & Lisensi' : 'Release & License', value: 'v' + product.version + ' · ' + product.license, note: platformSummary },
    ],
    'ferric-android': [
      { key: id ? 'Ukuran APK Resmi' : 'Release APK', value: releaseManifest.FerricAndroid.installerSizeMb, note: id ? 'arm64-v8a & 4-ABI universal · perataan 16 KB' : 'arm64-v8a & 4-ABI universal · 16 KB aligned' },
      { key: id ? 'Mesin & Optik' : 'Engine & UI', value: '64-Bit Oboe + AGSL', note: id ? 'Liquid Glass, Social, Share 3D & TOFU' : 'Liquid Glass, Social, 3D Share & TOFU' },
      { key: id ? 'Versi & Sertifikat' : 'Release & Keystore', value: 'v' + product.version + ' · ' + product.license, note: id ? 'Signed Release Keystore · ' + platformSummary : 'Signed Release Keystore · ' + platformSummary },
    ],
  };

  const telemetryCells = telemetryBySlug[slug].map(cell =>
    '<div class="product-telemetry-cell">' +
    '<span class="product-telemetry-label">' + escapeHtml(cell.key) + '</span>' +
    '<strong class="product-telemetry-value">' + escapeHtml(cell.value) + '</strong>' +
    '<span class="product-telemetry-note">' + escapeHtml(cell.note) + '</span>' +
    '</div>'
  ).join('');

  const body = '<a class="docs-skip" href="#docs-main">' + escapeHtml(id ? 'Langsung ke isi' : 'Skip to content') + '</a>' + renderSiteHeader(lang, paths, slug) +
    '<main id="docs-main" tabindex="-1" class="product-page">' +
    '<nav class="docs-breadcrumbs" aria-label="' + escapeHtml(id ? 'Jejak navigasi' : 'Breadcrumb') + '"><a href="' + escapeHtml(home) + '">LivelyDesk</a><span aria-hidden="true">/</span><span aria-current="page">' + escapeHtml(product.name) + '</span></nav>' +
    '<section data-spotlight class="product-hero-shell">' +
    '<div class="product-intro"><div><p class="product-name">' + escapeHtml(product.name) + ' · v' + escapeHtml(product.version) + '</p><h1 class="hero-headline-rise">' + escapeHtml(copy.heading) + '</h1><p>' + escapeHtml(copy.intro) + '</p></div><img class="product-page-icon product-icon" src="' + escapeHtml(iconWebp) + '" alt="" width="128" height="128" decoding="async" /></div>' +
    '<div class="product-actions"><a class="product-download motion-button" data-magnetic="true" href="' + escapeHtml(fallbackDownloadHref) + '" data-download-repo="' + escapeHtml(downloadRepoMap[slug]) + '">' + escapeHtml((id ? 'Unduh ' : 'Download ') + product.name) + '</a><a href="' + escapeHtml(guideHref) + '">' + escapeHtml(guideActionLabel) + '</a><a href="' + escapeHtml(slug === 'ferric-android' ? product.repository + '/tree/main/apps/ferric-android' : product.repository) + '">GitHub</a></div>' +
    '<div class="product-telemetry-strip">' + telemetryCells + '</div>' +
    '</section>' +
    '<div data-reveal data-spotlight role="note" class="docs-note"><p>' + escapeHtml(copy.boundary) + '</p><p>' + escapeHtml(noteSecurity) + ' <a href="#code-signing-policy">' + escapeHtml(codeSigningLabel) + '</a>.</p></div>' +
    '<nav data-reveal class="product-contents" aria-label="' + escapeHtml(id ? 'Pada halaman ini' : 'On this page') + '">' + copy.sections.map(section => '<a href="#' + escapeHtml(section.id) + '">' + escapeHtml(section.title) + '</a>').join('') + '<a href="#code-signing-policy">' + escapeHtml(codeSigningLabel) + '</a><a href="#privacy-policy">' + escapeHtml(privacyHeading) + '</a></nav>' +
    previewBlock +
    '<div class="product-copy">' + sections + signingPolicy + privacyPolicy +
    '<section data-reveal class="docs-section" id="help"><h2>' + escapeHtml(id ? 'Panduan dan bantuan' : 'Guides and help') + '</h2><div class="docs-links"><a href="' + escapeHtml(guideHref) + '">' + escapeHtml(firstHelpLabel) + '</a>' + secondHelpLink + '<a href="' + escapeHtml(product.repository + '/issues') + '">' + escapeHtml(id ? 'Laporkan masalah' : 'Report an issue') + '</a><a href="' + escapeHtml(source.url) + '">' + escapeHtml(id ? 'Dokumentasi sumber' : 'Source documentation') + '</a></div></section></div></main>' + renderSiteFooter(lang);
  return { head, body };
}
