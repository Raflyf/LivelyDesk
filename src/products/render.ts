import { products, type ProductSlug } from './content.ts';
import { escapeHtml, renderBlock, renderSiteHeader, renderSiteFooter } from '../docs/render.ts';
import { docSources } from '../docs/content.ts';
import { renderPageMetadata, siteOrigin, type PageLanguage } from '../seo.ts';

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
        label: 'Desktop & Spotify Sync',
        base: 'ferric-home',
        version: 'v3',
        width: 1024,
        height: 558,
        caption: 'Ruang kerja Ferric v0.1.1 dengan Windows 11 Native Acrylic, Adaptive Acrylic Tint, playlist Spotify tersinkron di sidebar, Quick Picks, Recommended Stations, Queue, dan bar pemutar bawah (1.0x, OPUS 144k).',
        alt: 'Ruang kerja desktop Ferric v0.1.1 menampilkan Windows 11 Native Acrylic, playlist Spotify tersinkron, Quick Picks, Recommended Stations, panel antrean, dan bar pemutar bawah',
      },
      {
        id: 'lyrics',
        label: 'Fullscreen Lyrics',
        base: 'ferric-lyrics',
        version: 'v1',
        width: 1024,
        height: 558,
        caption: 'Fullscreen Synced Lyrics v0.1.1: latar aurora adaptif warna sampul, telemetri jalur sinyal real-time (OPUS 16b/44.1k -> 10.0s Bass-Swap Automix -> 10-Band EQ -> WASAPI 48.0 kHz), lirik LRCLIB tersinkron, dan kontrol geser waktu (-0.5s / +0.5s).',
        alt: 'Tampilan Fullscreen Synced Lyrics Ferric v0.1.1 dengan jalur sinyal audio real-time, lirik tersinkron LRCLIB, visualizer, dan latar aurora adaptif',
      },
      {
        id: 'taskmgr-lyrics',
        label: 'Lirik Task Manager (51.6 MB)',
        base: 'ferric-taskmgr-lyrics',
        version: 'v1',
        width: 1024,
        height: 555,
        caption: 'Task Manager Windows 11 berdampingan dengan Fullscreen Synced Lyrics + visualizer aktif pada Ferric v0.1.1: 51.6 MB memori, 2.8% CPU, 0 MB/s disk.',
        alt: 'Task Manager Windows 11 menampilkan Ferric v0.1.1 saat Fullscreen Synced Lyrics aktif di 51.6 MB memori dan 2.8% CPU',
      },
      {
        id: 'taskmgr-tray',
        label: 'Pemutaran Tray (13.3 MB)',
        base: 'ferric-taskmgr-tray',
        version: 'v1',
        width: 1024,
        height: 551,
        caption: 'Task Manager dan system tray Windows 11 saat Ferric v0.1.1 memutar lagu di latar belakang: 13.3 MB memori, 0.5% CPU, 0% GPU dengan pemangkasan working set otomatis.',
        alt: 'Task Manager dan system tray Windows 11 menampilkan Ferric v0.1.1 memutar di latar belakang pada 13.3 MB memori dan 0.5% CPU',
      },
    ];
  }
  return [
    {
      id: 'home',
      label: 'Desktop & Spotify Sync',
      base: 'ferric-home',
      version: 'v3',
      width: 1024,
      height: 558,
      caption: 'Ferric v0.1.1 desktop workspace with Windows 11 Native Acrylic, Adaptive Acrylic Tint, synced Spotify playlists in the sidebar, Quick Picks, Recommended Stations, live Queue, and bottom player bar (1.0x, OPUS 144k).',
      alt: 'Ferric v0.1.1 desktop workspace showing Windows 11 Native Acrylic, synced Spotify playlists, Quick Picks, Recommended Stations, Queue panel, and bottom player bar',
    },
    {
      id: 'lyrics',
      label: 'Fullscreen Lyrics',
      base: 'ferric-lyrics',
      version: 'v1',
      width: 1024,
      height: 558,
      caption: 'Fullscreen Synced Lyrics v0.1.1: cover-colored aurora stage, real-time signal path telemetry (OPUS 16b/44.1k -> 10.0s Bass-Swap Automix -> 10-Band EQ -> WASAPI 48.0 kHz), LRCLIB synced lyrics, timing offset (-0.5s / +0.5s), and docked video toggle.',
      alt: 'Ferric v0.1.1 Fullscreen Synced Lyrics stage showing live signal path telemetry, LRCLIB time-synced lyrics, visualizer, and ambient aurora backdrop',
    },
    {
      id: 'taskmgr-lyrics',
      label: 'Lyrics Task Manager (51.6 MB)',
      base: 'ferric-taskmgr-lyrics',
      version: 'v1',
      width: 1024,
      height: 555,
      caption: 'Windows 11 Task Manager alongside Ferric v0.1.1 Fullscreen Synced Lyrics + visualizer active: 51.6 MB memory, 2.8% CPU, 0 MB/s disk.',
      alt: 'Windows 11 Task Manager showing Ferric v0.1.1 during Fullscreen Synced Lyrics at 51.6 MB memory and 2.8% CPU',
    },
    {
      id: 'taskmgr-tray',
      label: 'Tray Playback (13.3 MB)',
      base: 'ferric-taskmgr-tray',
      version: 'v1',
      width: 1024,
      height: 551,
      caption: 'Windows 11 Task Manager and system tray showing Ferric v0.1.1 playing in the background at 13.3 MB memory, 0.5% CPU, and 0% GPU with automatic working-set trimming.',
      alt: 'Windows 11 Task Manager and system tray showing Ferric v0.1.1 playing in background at 13.3 MB memory and 0.5% CPU',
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
  const source = docSources.find(item => item.name === product.name) ?? {
    name: product.name,
    revision: 'main',
    url: product.repository + '/blob/main/README.md',
  };
  const screenshotUrl = slug === 'wallpaperlive'
    ? siteOrigin + '/images/opt/showcase-library-1280-v2.webp'
    : slug === 'ferric'
      ? siteOrigin + '/images/opt/ferric-home-1280-v3.webp'
      : siteOrigin + '/images/opt/desktop-preview-1200-v3.webp';
  const appCategory = slug === 'ferric' ? 'MultimediaApplication' : 'UtilitiesApplication';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': canonical + '#page', url: canonical, name: copy.title, description: copy.description, inLanguage: lang,
        isPartOf: { '@id': siteOrigin + '/#website' }, mainEntity: { '@id': canonical + '#app' } },
      { '@type': 'SoftwareApplication', '@id': canonical + '#app', name: product.name, url: canonical, description: copy.intro,
        softwareVersion: product.version,
        screenshot: screenshotUrl,
        operatingSystem: 'Windows 10, Windows 11 (x64)', applicationCategory: appCategory, isAccessibleForFree: true,
        image: siteOrigin + product.icon, downloadUrl: product.repository + '/releases/latest', sameAs: product.repository,
        license: product.license === 'MIT' ? 'https://opensource.org/license/mit' : 'https://www.gnu.org/licenses/gpl-3.0.html',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: product.repository + '/releases/latest' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'LivelyDesk', item: siteOrigin + home },
        { '@type': 'ListItem', position: 2, name: product.name, item: canonical },
      ] },
    ],
  };
  const ogImage = slug === 'wallpaperlive'
    ? '/images/og-wallpaperlive-v1.jpg'
    : slug === 'ferric'
      ? '/images/og-ferric-v5.jpg'
      : '/images/og-transparentbar-v2.jpg';
  const ogImageAlt = slug === 'wallpaperlive'
    ? (id
        ? 'WallpaperLive - Wallpaper bergerak 4K GPU cache dan Day Clock untuk Windows 10 & 11'
        : 'WallpaperLive - 4K GPU-cached live wallpapers and Day Clock for Windows 10 & 11')
    : slug === 'ferric'
      ? (id
          ? 'Ferric - Pemutar musik native Rust untuk Windows 10 & 11 dengan login dan sinkronisasi library Spotify, lirik tersinkron, dan Acrylic'
          : 'Ferric - Native Rust music player for Windows 10 & 11 with Spotify login, library sync, synced lyrics, and Acrylic')
      : (id
          ? 'TransparentBar - Taskbar transparan ringan 0.2 MB untuk Windows 10 & 11'
          : 'TransparentBar - Lightweight 0.2 MB transparent taskbar for Windows 10 & 11');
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
    : slug === 'ferric'
      ? '/icons/ferric-256-v2.webp'
      : '/icons/transparentbar-256-v2.webp';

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

    previewBlock = '<figure data-reveal class="product-preview" data-product-gallery>' +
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

    const primaryVer = primary.version ?? 'v3';
    previewBlock = '<figure data-reveal class="product-preview" data-product-gallery>' +
      '<picture>' +
      '<source type="image/webp" data-gallery-source srcSet="' + escapeHtml('/images/opt/' + primary.base + '-640-' + primaryVer + '.webp 640w, /images/opt/' + primary.base + '-1280-' + primaryVer + '.webp 1024w') + '" sizes="(max-width: 768px) 92vw, 1040px" />' +
      '<img class="motion-card" data-gallery-img src="' + escapeHtml('/images/opt/' + primary.base + '-1280-' + primaryVer + '.webp') + '" alt="' + escapeHtml(primary.alt) + '" width="1024" height="558" fetchpriority="high" decoding="async" />' +
      '</picture>' +
      '<figcaption data-gallery-caption>' + escapeHtml(primary.caption) + ' ' + escapeHtml(id ? 'Sampul album dan judul lagu milik pemiliknya masing-masing dan tidak disertakan dalam unduhan aplikasi.' : 'Album artwork and track titles belong to their respective owners and are not included in the app download.') + '</figcaption>' +
      '<div class="product-gallery-thumbs" role="group" aria-label="' + escapeHtml(id ? 'Galeri cuplikan Ferric' : 'Ferric screenshot gallery') + '">' + buttons + '</div>' +
      '</figure>';
  } else {
    previewBlock = '<figure data-reveal class="product-preview"><picture><source type="image/webp" srcSet="/images/opt/desktop-preview-640-v3.webp 640w, /images/opt/desktop-preview-1200-v3.webp 1200w" sizes="(max-width: 768px) 92vw, 1040px" /><img class="motion-card" src="/images/opt/desktop-preview-1200-v3.webp" alt="' + escapeHtml(id ? 'Pratinjau desktop mode gelap Windows 11 TransparentBar v0.2.7 dengan detail taskbar transparan.' : 'TransparentBar v0.2.7 dark-mode Windows 11 desktop preview with transparent taskbar detail.') + '" width="1200" height="925" fetchpriority="high" decoding="async" /></picture><figcaption>' + escapeHtml(id ? 'Pratinjau desktop mode gelap Windows 11 (v0.2.7, 27 November 2026) dengan detail taskbar transparan. Artwork bukan bagian unduhan aplikasi.' : 'Dark-mode Windows 11 desktop preview (v0.2.7, 27 November 2026) with transparent taskbar detail. Artwork is not included in the app download.') + '</figcaption></figure>';
  }

  const signingPolicy = '<section data-reveal class="docs-section" id="code-signing-policy"><h2>' +
    escapeHtml(id ? 'Verifikasi rilis & build unsigned' : 'Release verification & unsigned builds') + '</h2>' +
    '<p>' + escapeHtml(id ? 'Rilis yang diterbitkan saat ini bersifat unsigned (belum memakai sertifikat Authenticode berbayar). Semua rilis dibangun otomatis dari kode sumber repositori publik melalui GitHub Actions.' : 'Published releases are currently unsigned (no Authenticode code-signing certificate is active). All official releases are built transparently from public source via GitHub Actions.') + '</p>' +
    '<ul><li><strong>' + escapeHtml(id ? 'Checksum SHA-256:' : 'SHA-256 checksums:') + '</strong> ' + escapeHtml(id ? 'Cocokkan hash file lokal Anda dengan SHA256SUMS.txt pada halaman rilis sebelum menjalankan pemasang.' : 'Compare your local file digest against SHA256SUMS.txt on each GitHub Release before running Setup.') + '</li>' +
    '<li><strong>' + escapeHtml(id ? 'Pengelola:' : 'Maintainer:') + '</strong> <a href="https://github.com/Raflyf">Rafly Firmansyah (@Raflyf)</a></li>' +
    '<li><strong>' + escapeHtml(id ? 'Perlindungan Windows:' : 'Windows protections:') + '</strong> ' + escapeHtml(id ? 'Jangan menonaktifkan antivirus atau Windows Defender SmartScreen, dan jangan menjalankan Setup sebagai Administrator.' : 'Keep antivirus and Windows Defender protections enabled, and do not run Setup as Administrator.') + '</li></ul>' +
    '<div class="docs-links"><a href="' + escapeHtml(product.repository + '#code-signing-policy') + '">' + escapeHtml(product.name + (id ? ' - Verifikasi rilis' : ' Release verification')) + '</a></div></section>';

  const privacyText = slug === 'wallpaperlive'
    ? (id
        ? 'WallpaperLive tidak mengumpulkan atau mengirim data pribadi, telemetri, atau path media lokal ke server pengembang maupun pihak ketiga. Pengaturan, pustaka, thumbnail, dan cache tersimpan lokal di %LOCALAPPDATA%\\WallpaperLive. Saat cek pembaruan aktif atau dipicu manual, aplikasi hanya mengirim permintaan HTTPS GET baca-saja ke api.github.com/repos/Raflyf/WallpaperLive/releases/latest tanpa path media atau identitas pribadi; pembaruan terverifikasi dan dekoder libmpv diunduh dari GitHub hanya atas persetujuan pengguna disertai verifikasi SHA-256.'
        : 'WallpaperLive does not collect or transmit personal data, telemetry, or local media paths to developer servers or third parties. Settings, library entries, thumbnails, and cache stay locally under %LOCALAPPDATA%\\WallpaperLive. Update checks send only read-only HTTPS GET requests to api.github.com/repos/Raflyf/WallpaperLive/releases/latest without media paths or personal identifiers; verified updates and the libmpv decoder download from GitHub only with user consent and SHA-256 verification.')
    : slug === 'ferric'
      ? (id
          ? 'Ferric tidak mengumpulkan atau mengirim telemetri, analitik, atau path pustaka lokal ke server pengembang. Database SQLite, cache sampul/stream, dan pengaturan tersimpan lokal di %LOCALAPPDATA%\\LivelyDesk\\Ferric dengan kredensial akun terenkripsi Windows DPAPI. Saat dijalankan, aplikasi memeriksa rilis di api.github.com (dapat dimatikan di Settings > About) dan memuat feed Home dari music.youtube.com serta CDN sampul (ditambah Spotify Pathfinder jika masuk akun Spotify). Pemutaran online memakai www.youtube.com / *.googlevideo.com, lirik memakai lrclib.net / api.lyrics.ovh bila berkas lokal tidak tersedia, sementara login Google/Spotify/Subsonic, Discord IPC lokal, dan discovery LAN UDP 43821 hanya aktif atas tindakan pengguna.'
          : 'Ferric does not collect or transmit telemetry, analytics, or local library paths to developer servers. Your SQLite database, caches, and settings stay locally under %LOCALAPPDATA%\\LivelyDesk\\Ferric with saved account credentials encrypted using Windows DPAPI. On startup, Ferric checks api.github.com for releases (opt-out in Settings > About) and loads Home shelves from music.youtube.com plus artwork CDNs (and Spotify Pathfinder when signed in to Spotify). On-demand playback uses www.youtube.com / *.googlevideo.com, lyrics query lrclib.net / api.lyrics.ovh when no local lyrics exist, while Google/Spotify/Subsonic sign-in, local Discord IPC, and Connect LAN UDP 43821 operate strictly on user action.')
      : (id
          ? 'TransparentBar tidak mengumpulkan atau mengirim data pribadi, telemetri, atau tangkapan layar ke server pengembang. Preferensi tersimpan lokal di HKCU\\Software\\TransparentBar (termasuk CheckUpdatesAtStartup) dan log startup terpangkas otomatis di %LOCALAPPDATA%\\TransparentBar\\startup.log. Sampel tepi layar konektor hanya diproses di memori. Cek pembaruan hanya mengirim permintaan HTTPS baca-saja ke github.com dan api.github.com untuk membandingkan tag rilis.'
          : 'TransparentBar does not collect or transmit personal data, telemetry, or screen captures to developer servers. Preferences stay locally under HKCU\\Software\\TransparentBar (including CheckUpdatesAtStartup) and auto-trimmed startup diagnostics under %LOCALAPPDATA%\\TransparentBar\\startup.log. Connector edge samples remain in memory only. Update checks send only read-only HTTPS requests to github.com and api.github.com to compare release tags.');

  const privacyHeading = id ? 'Kebijakan privasi' : 'Privacy policy';
  const privacyPolicy = '<section data-reveal class="docs-section" id="privacy-policy"><h2>' + escapeHtml(privacyHeading) + '</h2>' +
    '<p>' + escapeHtml(privacyText) + '</p>' +
    '<div class="docs-links"><a href="' + escapeHtml(product.repository + '#privacy-policy') + '">' + escapeHtml(product.name + ' - ' + privacyHeading) + '</a></div></section>';

  const body = '<a class="docs-skip" href="#docs-main">' + escapeHtml(id ? 'Langsung ke isi' : 'Skip to content') + '</a>' + renderSiteHeader(lang, paths) +
    '<main id="docs-main" tabindex="-1" class="product-page">' +
    '<nav class="docs-breadcrumbs" aria-label="' + escapeHtml(id ? 'Jejak navigasi' : 'Breadcrumb') + '"><a href="' + escapeHtml(home) + '">LivelyDesk</a><span aria-hidden="true">/</span><span aria-current="page">' + escapeHtml(product.name) + '</span></nav>' +
    '<div class="product-intro hero-line"><div><p class="product-name">' + escapeHtml(product.name) + '</p><h1>' + escapeHtml(copy.heading) + '</h1><p>' + escapeHtml(copy.intro) + '</p></div><img class="product-page-icon" src="' + escapeHtml(iconWebp) + '" alt="" width="128" height="128" decoding="async" /></div>' +
    '<p class="product-license">Windows 10/11 x64 · ' + escapeHtml(id ? 'Gratis' : 'Free') + ' · ' + escapeHtml(product.license) + '</p>' +
    '<div class="product-actions"><a class="product-download motion-button" href="' + escapeHtml(product.repository + '/releases/latest') + '">' + escapeHtml((id ? 'Unduh ' : 'Download ') + product.name) + '</a><a href="' + escapeHtml(guide + '#' + copy.guideSection) + '">' + escapeHtml(id ? 'Panduan penggunaan' : 'Read the user guide') + '</a><a href="' + escapeHtml(product.repository) + '">GitHub</a></div>' +
    '<div data-reveal role="note" class="docs-note"><p>' + escapeHtml(copy.boundary) + '</p><p>' + escapeHtml(id ? 'Rilis resmi belum bertanda tangan digital (unsigned). Ikuti kebijakan keamanan perangkat dan periksa checksum SHA-256 sebelum pemasangan; jangan menonaktifkan antivirus atau proteksi Windows.' : 'Official builds are unsigned. Follow your device security policy and verify SHA-256 checksums before installing; do not disable antivirus or Windows protection.') + ' <a href="#code-signing-policy">' + escapeHtml(id ? 'Verifikasi rilis' : 'Release verification') + '</a>.</p></div>' +
    '<nav data-reveal class="product-contents" aria-label="' + escapeHtml(id ? 'Pada halaman ini' : 'On this page') + '">' + copy.sections.map(section => '<a href="#' + escapeHtml(section.id) + '">' + escapeHtml(section.title) + '</a>').join('') + '<a href="#code-signing-policy">' + escapeHtml(id ? 'Verifikasi rilis' : 'Release verification') + '</a><a href="#privacy-policy">' + escapeHtml(privacyHeading) + '</a></nav>' +
    previewBlock +
    '<div class="product-copy">' + sections + signingPolicy + privacyPolicy +
    '<section data-reveal class="docs-section" id="help"><h2>' + escapeHtml(id ? 'Panduan dan bantuan' : 'Guides and help') + '</h2><div class="docs-links"><a href="' + escapeHtml(guide + '#' + copy.guideSection) + '">' + escapeHtml((id ? 'Instalasi dan penggunaan ' : 'Install and use ') + product.name) + '</a><a href="' + escapeHtml(guide + '#troubleshooting') + '">' + escapeHtml(id ? 'Pemecahan masalah' : 'Troubleshooting') + '</a><a href="' + escapeHtml(product.repository + '/issues') + '">' + escapeHtml(id ? 'Laporkan masalah' : 'Report an issue') + '</a><a href="' + escapeHtml(source.url) + '">' + escapeHtml(id ? 'Dokumentasi sumber' : 'Source documentation') + '</a></div></section></div></main>' + renderSiteFooter(lang);
  return { head, body };
}
