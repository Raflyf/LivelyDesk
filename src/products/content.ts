import type { DocBlock } from '../docs/content.ts';
import releaseManifest from '../release-manifest.json';

export type ProductSlug = 'wallpaperlive' | 'transparentbar' | 'ferric' | 'ferric-android';
interface ProductCopy {
  title: string;
  heading: string;
  description: string;
  intro: string;
  boundary: string;
  guideSection: string;
  sections: { id: string; title: string; blocks: DocBlock[] }[];
}
interface Product {
  name: string;
  version: string;
  icon: string;
  license: string;
  repository: string;
  copy: Record<'en' | 'id', ProductCopy>;
}

export const products: Record<ProductSlug, Product> = {
  wallpaperlive: {
    name: 'WallpaperLive', version: releaseManifest.WallpaperLive.version, icon: '/icons/wallpaperlive.png', license: 'GPL-3.0-or-later', repository: 'https://github.com/Raflyf/WallpaperLive',
    copy: {
      en: {
        title: 'WallpaperLive: Live Wallpaper App for Windows 11 & 10 | LivelyDesk',
        heading: 'Live wallpaper for Windows 11 and Windows 10',
        description: 'Turn your own videos, GIFs, and images into Windows live wallpapers with WallpaperLive. GPU-accelerated 4K caching, Volume %, Slideshow rotation, smoked Ink Black Acrylic UI, Day Clock, and auto-pause.',
        intro: 'WallpaperLive is a native Windows app for playing local media behind your desktop icons. Import files or watched folders, pick a GPU preference, set Volume % or Slideshow intervals, and apply wallpapers per monitor without changing other displays.',
        boundary: 'The download is the application, not a wallpaper collection. Wallpapers and the libmpv decoder are not bundled. Use files from creators you trust and respect their licenses.',
        guideSection: 'wallpaperlive-first-wallpaper',
        sections: [
          { id: 'features', title: 'Control your desktop wallpaper', blocks: [
            {kind:'ul',items:[
              'Use videos, animated GIFs, or still images. The file picker accepts MP4, WebM, MKV, MOV, GIF, APNG, PNG, JPG, and other documented formats; still images skip FPS filtering with zero idle GPU wakeups.',
              'Import individual files or auto-synced folders (discovering newly added files and pruning deleted ones when opening the panel) and browse nine thumbnails per page across up to 4096 entries.',
              'Choose Fill or Fit, cap playback at 24, 30, 45, or 60 FPS, pick a 5-tier Quality preset (Native, High, Optimize, Medium, Low), choose GPU preference (Auto, High Performance, Power Saving), adjust Sound Volume (Off, 15%-100%), or enable auto-cycling Slideshows (Off / 5m / 15m / 30m / 1h).',
              'Switch between Smoked Ink Black Acrylic and solid mode in Settings, enable the Desktop Day Clock widget (Anurati typography, HSV + Hex Confirm), and control TransparentBar live via its per-user Named Pipe menu IPC.',
              'Auto-pause independently per monitor for fullscreen/maximized apps via 2D occlusion checks, choose Battery Saver only vs Always (on battery), and pause cleanly on session lock or display sleep.',
              'Keep playback in the system tray. Start with Windows is optional; in-app update notifications verify SHA-256 checksums before launching official MSI updates.'
            ]},
            {kind:'p',text:'WallpaperLive uses Rust and Win32 for its interface and libmpv for decoding. It is a separate project from Lively Wallpaper and does not supply an online wallpaper gallery.'}
          ]},
          { id:'setup',title:'How to set a video or GIF as your wallpaper',blocks:[
            {kind:'ol',items:[
              `Open the official Releases page and choose the Windows x64 MSI installer (${releaseManifest.WallpaperLive.installerName}). Verify the hash against SHA256SUMS.txt on unsigned installers.`,
              'Run Setup for your user account without administrator privileges. When applying a video without libmpv-2.dll present, review the in-app Acrylic consent prompt to download and verify the pinned decoder (or run scripts\\Get-Decoder.ps1 / place mpv-dev.7z offline).',
              'Save a compatible video, GIF, or image on your PC. Choose Add wallpaper or Add folder in WallpaperLive.',
              'Select its thumbnail, choose the target display or All displays, then select Set wallpaper. Choosing a thumbnail alone only changes the preview.',
              'Adjust Placement, FPS, Quality, GPU preference, and Sound, or customize the Day Clock tab. Use Stop to remove live playback or Exit to close the app.'
            ]},
            {kind:'p',text:'Where to find wallpapers opens a panel of third-party browsing links. Those sites provide their own media and terms; WallpaperLive does not download their wallpapers for you.'}
          ]},
          { id:'requirements',title:'Requirements, GPU cache, and resource use',blocks:[
            {kind:'table',headings:['Item','What to know'],rows:[['Operating system','Windows 10 or Windows 11 on an x64 PC.'],['Decoder','Separate libmpv decoder, reused locally when compatible or downloaded with explicit in-app consent and SHA-256 verification (or via Get-Decoder.ps1).'],['GPU & CPU Cache','Oversized SDR videos drop excess frames before scaling and encode display-sized H.264/AAC cache copies via h264_nvenc, h264_amf, or h264_qsv (fed by CPU decode to avoid GPU readback stalls) with automatic multi-threaded libx264 CPU fallback. Native mode bypasses caching.'],['Multiple displays','Each active display has its own decoder. More screens can increase memory and GPU use.'],['Pause','The last frame and decoder remain attached for resume; pause does not mean all memory or VRAM is released.']]},
            {kind:'p',text:'21 November 2026 Windows 11 Task Manager captures: v0.2.5 4K GPU cache preparation showed 449.8 MB / 12.8% CPU during the ~16 s encode and 35.4 MB / 1.8% CPU once cached; v0.2.4 tray playback with Day Clock showed 24.3 MB / 1.5% CPU; v0.2.5 paused playback showed 2.1 MB / 0% CPU. These are individual observations, not guarantees.'}
          ]},
          {id:'questions',title:'Common questions before installing',blocks:[
            {kind:'note',title:'Can I use it without downloaded wallpaper packs?',text:'Yes. You bring your own compatible media. Imported library entries point to your local files; removing an entry from the Library does not delete the original.'},
            {kind:'note',title:'Why did the wallpaper stop moving?',text:'Check manual pause, fullscreen or maximized windows, battery power, and display sleep first. The guide covers playback and decoder troubleshooting.'},
            {kind:'note',title:'Can I change FPS without converting again?',text:'Yes. The runtime FPS cap changes on running players without a reload. It is a cap, not frame interpolation and not a playback-speed control.'}
          ]}
        ]
      },
      id: {
        title: 'WallpaperLive: Aplikasi Wallpaper Bergerak Windows 11 & 10 | LivelyDesk',
        heading: 'Wallpaper bergerak untuk Windows 11 dan Windows 10',
        description: 'Jadikan video, GIF, dan gambar milik Anda sebagai wallpaper bergerak di Windows. Cache 4K akselerasi GPU, kontrol Volume %, rotasi Slideshow, jeda Battery Saver, UI Smoked Ink Black Acrylic, dan Day Clock.',
        intro: 'WallpaperLive adalah aplikasi Windows untuk memutar media lokal di belakang ikon desktop. Impor berkas atau folder tersinkron otomatis, tentukan preferensi GPU, Volume % atau Slideshow, lalu terapkan wallpaper per monitor tanpa mengganggu monitor lain.',
        boundary: 'Unduhan ini berisi aplikasi, bukan koleksi wallpaper. Media dan decoder libmpv tidak disertakan. Gunakan berkas dari kreator yang Anda percaya dan perhatikan lisensinya.',
        guideSection: 'wallpaperlive-first-wallpaper',
        sections: [
          {id:'features',title:'Atur wallpaper desktop Anda',blocks:[
            {kind:'ul',items:[
              'Gunakan video, GIF animasi, atau gambar statis. Pemilih berkas menerima MP4, WebM, MKV, MOV, GIF, APNG, PNG, JPG, dan format lain dalam dokumentasi; gambar statis melewati filter FPS dengan nol wakeup GPU saat diam.',
              'Impor berkas atau folder tersinkron otomatis (mendeteksi berkas baru & membersihkan yang terhapus saat panel dibuka) serta telusuri sembilan thumbnail per halaman hingga 4096 entri.',
              'Pilih Fill atau Fit, batasi 24-60 FPS, pilih 5 preset Quality (Native, High, Optimize, Medium, Low), atur preferensi GPU, kontrol Volume suara (Off, 15%-100%), atau aktifkan Slideshow otomatis (Off / 5m / 15m / 30m / 1h).',
              'Pilih gaya panel Smoked Ink Black Acrylic atau mode solid di Settings, aktifkan widget Desktop Day Clock (tipografi Anurati, HSV + Hex Confirm), serta kendalikan TransparentBar langsung lewat Named Pipe menu IPC.',
              'Auto-pause bekerja terpisah per layar menggunakan deteksi oklusi 2D untuk aplikasi fullscreen/maximized, mendukung mode Battery Saver only maupun Always (on battery), serta jeda otomatis saat kunci sesi atau layar tidur.',
              'Pemutaran tetap berjalan di system tray. Start with Windows bersifat opsional; notifikasi pembaruan di dalam aplikasi memverifikasi checksum SHA-256 sebelum menjalankan pembaruan MSI resmi.'
            ]},
            {kind:'p',text:'Antarmuka WallpaperLive memakai Rust dan Win32, sedangkan decoding ditangani libmpv. Proyek ini berbeda dari Lively Wallpaper dan tidak menyediakan galeri wallpaper online.'}
          ]},
          {id:'setup',title:'Cara memasang wallpaper bergerak di PC atau laptop',blocks:[
            {kind:'ol',items:[
              `Buka halaman Releases resmi dan pilih pemasang MSI Windows x64 (${releaseManifest.WallpaperLive.installerName}). Verifikasi hash berkas dengan SHA256SUMS.txt sebelum memasang.`,
              'Jalankan Setup untuk akun Anda tanpa hak administrator. Saat menerapkan video tanpa libmpv-2.dll, tinjau dialog persetujuan Acrylic di dalam aplikasi untuk mengunduh serta memverifikasi decoder resmi (atau jalankan scripts\\Get-Decoder.ps1 / salin mpv-dev.7z secara offline).',
              'Simpan video, GIF, atau gambar yang kompatibel di PC. Pilih Add wallpaper atau Add folder di WallpaperLive.',
              'Pilih thumbnail, tentukan monitor atau All displays, lalu tekan Set wallpaper. Memilih thumbnail saja hanya mengganti pratinjau.',
              'Sesuaikan Placement, FPS, Quality, preferensi GPU, dan Sound, atau atur tab Day Clock. Gunakan Stop untuk menghentikan wallpaper aktif atau Exit untuk menutup aplikasi.'
            ]},
            {kind:'p',text:'Where to find wallpapers membuka panel tautan situs pihak ketiga. Media dan ketentuannya berasal dari situs tersebut; WallpaperLive tidak mengunduh wallpaper dari sana untuk Anda.'}
          ]},
          {id:'requirements',title:'Kebutuhan sistem, cache GPU, dan sumber daya',blocks:[
            {kind:'table',headings:['Bagian','Yang perlu diketahui'],rows:[['Sistem operasi','Windows 10 atau Windows 11 pada PC x64.'],['Decoder','libmpv terpisah, digunakan dari berkas lokal yang cocok atau diunduh atas persetujuan eksplisit di dalam aplikasi disertai verifikasi SHA-256 (atau lewat Get-Decoder.ps1).'],['Cache GPU & CPU','Video SDR besar memangkas kelebihan frame sebelum penskalaan dan disandikan ke salinan H.264/AAC ukuran layar melalui h264_nvenc, h264_amf, atau h264_qsv (dari decode CPU agar bebas jeda readback GPU) dengan fallback otomatis libx264 CPU multi-thread. Mode Native melewati cache.'],['Banyak monitor','Setiap layar aktif memiliki decoder sendiri. Tambahan layar dapat meningkatkan penggunaan memori dan GPU.'],['Pause','Frame terakhir dan decoder tetap terpasang untuk melanjutkan pemutaran; pause bukan berarti seluruh memori atau VRAM dilepas.']]},
            {kind:'p',text:'Tangkapan Task Manager Windows 11 pada 21 November 2026: persiapan cache GPU 4K v0.2.5 menunjukkan 449.8 MB / 12.8% CPU selama konversi ~16 detik dan 35.4 MB / 1.8% CPU saat selesai; pemutaran tray dengan Day Clock v0.2.4 menunjukkan 24.3 MB / 1.5% CPU; kondisi dijeda v0.2.5 sebesar 2.1 MB / 0% CPU. Angka berasal dari sistem penguji, bukan batas baku perangkat Anda.'}
          ]},
          {id:'questions',title:'Pertanyaan sebelum memasang aplikasi',blocks:[
            {kind:'note',title:'Apakah perlu mengunduh paket wallpaper?',text:'Tidak. Anda menggunakan media kompatibel milik sendiri. Entri Library merujuk ke berkas lokal; menghapus entri dari Library tidak menghapus berkas aslinya.'},
            {kind:'note',title:'Kenapa wallpaper berhenti bergerak?',text:'Periksa pause manual, jendela fullscreen atau dimaksimalkan, daya baterai, dan status layar tidur. Panduan menjelaskan masalah pemutaran dan decoder.'},
            {kind:'note',title:'Apakah mengganti FPS perlu konversi ulang?',text:'Tidak. Batas FPS diterapkan pada pemutar aktif tanpa reload. Pengaturan ini membatasi FPS, bukan menambah frame atau mengubah kecepatan video.'}
          ]}
        ]
      }
    }
  },
  transparentbar: {
    name:'TransparentBar',version:releaseManifest.TransparentBar.version,icon:'/icons/transparentbar.png',license:'MIT',repository:'https://github.com/Raflyf/TransparentBar',
    copy: {
      en: {
        title:'TransparentBar: Transparent Taskbar App for Windows 11 & 10 | LivelyDesk',
        heading:'A transparent taskbar for Windows 11 and Windows 10',
        description:'Make your Windows taskbar transparent with TransparentBar, a free Rust app (0.2 MB host) with per-monitor Solid on maximize, Pause transparency, tray controls, and a window connector.',
        intro:'TransparentBar removes the taskbar background while keeping Windows icons and system controls in place. Control per-monitor Solid on maximized window, Pause transparency, and the maximized-window connector directly from the tray menu or WallpaperLive Named Pipe IPC.',
        boundary:'This is a Windows x64 application, not a registry-only tweak. It supports legacy and XAML taskbar paths. Windows updates and other shell tools can affect compatibility.',
        guideSection:'transparentbar-install',
        sections:[
          {id:'features',title:'Taskbar transparency with tray controls',blocks:[
            {kind:'ul',items:[
              'Apply a clear taskbar background without blur or color effects, while preserving the existing Windows icons and controls.',
              'Enable Solid on maximized window to restore the normal solid taskbar independently per monitor whenever that display shows a maximized app window, or choose Pause transparency to pause effects cleanly without exiting.',
              'Optionally enable a connector strip along the visible bottom edge of a maximized window (16 ms active, 64 ms settled, 250 ms static backoff with raw-frame change skipping); fullscreen windows and solid monitors hide the strip.',
              'Share live tray options and check states via the secured per-user Named Pipe IPC (\\\\.\\pipe\\Raflyf.TransparentBar.Menu.v1) with companion apps like WallpaperLive.',
              'Enable Run at sign-in (off by default) and Check updates at launch independently from the tray menu; Buy me a coffee opens only when selected.'
            ]},
            {kind:'p',text:'The interface is built with Rust and Windows APIs, without a browser engine. Screen samples for the connector stay in memory rather than being saved or uploaded.'}
          ]},
          {id:'setup',title:'How to make the Windows taskbar transparent',blocks:[
            {kind:'ol',items:[
              `Choose the per-user MSI installer (${releaseManifest.TransparentBar.installerName}) or portable ZIP from the official Releases page. Normal use does not require administrator access.`,
              'For portable use, extract the entire ZIP into a permanent folder and keep the executable and versioned bridge DLL together. MSI upgrades keep the loaded bridge DLL intact without restarting Explorer and clean up older unlocked DLLs on startup.',
              'Close other taskbar customization tools, then open TransparentBar. Find its tray icon near the clock or in the tray overflow menu.',
              'Use Taskbar connector, Solid on maximized window, and Pause transparency from the tray menu (or WallpaperLive Settings). Set Run at sign-in only if you want it.',
              'Choose Exit from the tray to restore the saved taskbar appearance. If Windows rejects restoration, the app reports an error and retains its saved state.'
            ]}
          ]},
          {id:'requirements',title:'Compatibility and connector limits',blocks:[
            {kind:'table',headings:['Item','Supported scope'],rows:[['Operating system','Windows 10 or Windows 11 on x64. ARM64 is not supported.'],['Taskbar','Separate legacy and XAML paths. Compatibility can change after Windows updates.'],['Solid on maximize','Restores the solid taskbar per monitor when an uncloaked maximized window is present and hides the connector there.'],['Connector','Primary and secondary bottom-docked taskbars with auto-hide off. Other placements and fullscreen windows hide it.'],['Screen sampling','A thin band above the overlay (16 ms active, 64 ms settled, 250 ms static), not a capture of the whole application. Display sleep and session lock pause sampling.'],['Portable updates','Keep EXE and versioned bridge DLL together. If you move the folder, disable and re-enable startup from the new location.']]},
            {kind:'p',text:'The v0.2.7 Task Manager capture showed 0.2 MB for the host and 0% rounded CPU, excluding the bridge inside Explorer. It is one snapshot, not a fixed memory budget or a guarantee for other Windows setups.'}
          ]},
          {id:'questions',title:'Common taskbar questions',blocks:[
            {kind:'note',title:'Why is the taskbar still opaque?',text:'Close other taskbar tools and check whether Pause transparency or Solid on maximized window is active (or if a Windows update changed the taskbar). The guide covers startup logs and the --diagnose command.'},
            {kind:'note',title:'Can I use this without installing an app?',text:'TransparentBar must run to manage transparency. The portable ZIP avoids an installer but still runs the application and its bridge.'},
            {kind:'note',title:'What happens when I exit?',text:'Exit attempts to restore the saved appearance. The XAML bridge also watches for the host process to exit. A restoration failure is reported rather than discarded.'}
          ]}
        ]
      },
      id: {
        title:'TransparentBar: Aplikasi Taskbar Transparan Windows 11 & 10 | LivelyDesk',
        heading:'Taskbar transparan untuk Windows 11 dan Windows 10',
        description:'Buat taskbar Windows transparan dengan TransparentBar. Aplikasi Rust gratis (host 0.2 MB) dengan Solid on maximize per monitor, Pause transparency, menu tray, dan konektor jendela.',
        intro:'TransparentBar menghapus latar taskbar tanpa menghilangkan ikon dan kontrol Windows. Atur Solid on maximized window per monitor, Pause transparency, dan konektor jendela langsung lewat menu tray maupun Named Pipe IPC dari WallpaperLive.',
        boundary:'Ini aplikasi Windows x64, bukan perubahan registry tanpa aplikasi. TransparentBar mendukung taskbar legacy dan XAML. Pembaruan Windows serta alat shell lain dapat memengaruhi kompatibilitas.',
        guideSection:'transparentbar-install',
        sections:[
          {id:'features',title:'Taskbar transparan dengan pengaturan tray',blocks:[
            {kind:'ul',items:[
              'Terapkan latar taskbar bening tanpa blur atau efek warna, dengan ikon dan kontrol Windows tetap di tempatnya.',
              'Aktifkan Solid on maximized window untuk mengembalikan taskbar solid per monitor secara independen saat ada jendela maximized aktif, atau pilih Pause transparency untuk menjeda transparansi tanpa keluar aplikasi.',
              'Aktifkan strip konektor opsional pada tepi bawah jendela yang dimaksimalkan (16 ms aktif, 64 ms tenang, 250 ms saat statis dengan skip frame identik); jendela fullscreen dan monitor solid menyembunyikan strip.',
              'Bagikan item menu tray real-time melalui Named Pipe IPC aman per pengguna (\\\\.\\pipe\\Raflyf.TransparentBar.Menu.v1) untuk aplikasi pendamping seperti WallpaperLive.',
              'Atur Run at sign-in (mati default) dan Check updates at launch secara terpisah dari menu tray; tautan Buy me a coffee hanya terbuka saat dipilih.'
            ]},
            {kind:'p',text:'Antarmuka memakai Rust dan API Windows tanpa mesin browser. Sampel layar untuk konektor berada di memori, tidak disimpan atau diunggah.'}
          ]},
          {id:'setup',title:'Cara membuat taskbar transparan di Windows',blocks:[
            {kind:'ol',items:[
              `Pilih pemasang MSI per pengguna (${releaseManifest.TransparentBar.installerName}) atau ZIP portable dari halaman Releases resmi. Pemakaian normal tidak memerlukan hak administrator.`,
              'Untuk versi portable, ekstrak seluruh ZIP ke folder permanen lalu simpan EXE dan DLL bridge berversi bersama. Pembaruan MSI mempertahankan DLL bridge yang sedang dimuat agar Explorer tidak perlu restart dan otomatis membersihkan DLL lama yang tidak terkunci saat aplikasi dimulai.',
              'Tutup alat kustomisasi taskbar lain, lalu buka TransparentBar. Cari ikon tray di dekat jam atau pada menu ikon tersembunyi.',
              'Atur Taskbar connector, Solid on maximized window, dan Pause transparency dari tray (atau Settings WallpaperLive). Pilih Run at sign-in hanya jika diperlukan.',
              'Pilih Exit dari tray untuk memulihkan tampilan taskbar yang tersimpan. Jika Windows menolak pemulihan, aplikasi menampilkan error dan mempertahankan status tersimpan.'
            ]}
          ]},
          {id:'requirements',title:'Kompatibilitas dan batas konektor',blocks:[
            {kind:'table',headings:['Bagian','Cakupan dukungan'],rows:[['Sistem operasi','Windows 10 atau Windows 11 x64. ARM64 tidak didukung.'],['Taskbar','Jalur legacy dan XAML terpisah. Kompatibilitas dapat berubah setelah pembaruan Windows.'],['Solid on maximize','Mengembalikan taskbar solid khusus pada monitor yang memiliki jendela maximized aktif dan menyembunyikan konektornya.'],['Konektor','Taskbar bawah pada monitor utama dan sekunder, dengan auto-hide dimatikan. Posisi lain dan fullscreen menyembunyikan konektor.'],['Sampling layar','Pita tipis di atas overlay (16 ms aktif, 64 ms tenang, 250 ms statis), bukan tangkapan seluruh aplikasi. Layar tidur dan sesi terkunci menjeda sampling.'],['Pembaruan portable','Simpan EXE dan DLL bridge berversi bersama. Jika folder dipindah, matikan lalu aktifkan startup dari lokasi baru.']]},
            {kind:'p',text:'Cuplikan Task Manager v0.2.7 menunjukkan host sebesar 0.2 MB dan CPU dibulatkan 0%, tanpa bridge di dalam Explorer. Ini satu cuplikan, bukan anggaran memori tetap atau jaminan untuk sistem Windows lain.'}
          ]},
          {id:'questions',title:'Pertanyaan tentang taskbar',blocks:[
            {kind:'note',title:'Kenapa taskbar belum transparan?',text:'Tutup alat taskbar lain dan cek apakah Pause transparency atau Solid on maximized window sedang aktif (atau pembaruan Windows mengubah taskbar). Panduan menjelaskan log startup dan perintah --diagnose.'},
            {kind:'note',title:'Bisa dipakai tanpa memasang aplikasi?',text:'TransparentBar harus berjalan untuk mengatur transparansi. ZIP portable tidak membutuhkan installer, tetapi tetap menjalankan aplikasi beserta bridge-nya.'},
            {kind:'note',title:'Apa yang terjadi saat keluar?',text:'Exit mencoba memulihkan tampilan tersimpan. Bridge XAML juga memantau keluarnya proses host. Kegagalan pemulihan ditampilkan, bukan diabaikan.'}
          ]}
        ]
      }
    }
  },
  ferric: {
    name: 'Ferric',
    version: releaseManifest.Ferric.version,
    icon: '/icons/ferric.png',
    license: 'MIT',
    repository: 'https://github.com/Raflyf/Ferric',
    copy: {
      en: {
        title: 'Ferric: Native Rust Music Player with Spotify Library Sync | LivelyDesk',
        heading: 'Native Rust music player with Spotify library sync for Windows',
        description: 'Sign in and sync your Spotify library (Free & Premium) alongside local lossless music and YouTube Music with Ferric. Dual-deck crossfade, 10-band EQ, synced lyrics, and Windows 11 Acrylic.',
        intro: 'Ferric is a native Windows desktop music player built in Rust with DirectX 11 hardware UI, a pure-Rust dual-deck audio engine, and local SQLite storage. Sign in with your Spotify account (Free & Premium) to sync your playlists and library alongside local FLAC/MP3/Opus folders, YouTube Music discovery, and synchronized lyrics without Electron.',
        boundary: 'Ferric is a desktop audio player and library controller. No copyrighted music files are bundled; local folders and optional YouTube Music, Spotify, or OpenSubsonic accounts belong to the user.',
        guideSection: 'ferric-install',
        sections: [
          {
            id: 'features',
            title: 'Spotify library sync, audiophile playback, and Windows 11 Acrylic',
            blocks: [
              {
                kind: 'ul',
                items: [
                  'Two-way cloud sync & local playback: sign in directly with Spotify (Free or Premium) or YouTube Music to mirror Liked Songs, playlists, and Recommended Stations automatically, connect OpenSubsonic/Navidrome (with Disconnect), scan local lossless folders (FLAC/ALAC/Opus/MP3/WAV/AIFF), and hot-switch WASAPI audio output devices live.',
                  'High-precision dual-deck audio engine: 64-bit DirectForm1 parametric 10-band EQ integrated cleanly into Native Acrylic with adaptive artwork tint, 256-tap Blackman-Harris sinc resampling, TPDF dither, stereo-linked peak limiting, opt-in ReplayGain, 24 AutoEq profiles, APO presets, 0-12 s Automix crossfade, and 0.75x-1.5x Playback Speed.',
                  'Ferric Connect TOFU X25519 & HD artwork: bidirectional queue/like sync and seamless speaker handoff over LAN or E2EE relay with 1-click TOFU Device Approval (per-device keys encrypted via DPAPI), Trusted Devices management, 3 background cover workers with w600 HD upgrades, zero-clone O(1) search, and Fullscreen Synced Lyrics.',
                  '4-stage synchronized lyrics waterfall (local .lrc sidecar, embedded tags, LRCLIB, Lyrics.ovh) with timing offset buttons (-0.5s / +0.5s), Fullscreen Synced Lyrics aurora stage with live signal path telemetry, and optional docked HD music video clips.',
                  'Four themes (AMOLED Black default, Native Acrylic, Obsidian Studio, Warm Cream Light) with GPU HSV tint picker, Adaptive Artwork Accent, and Adaptive Acrylic Tint calibrated for WCAG AA contrast.',
                  'Full Windows SMTC integration (album cover art, live timeline position, and seekbar support for Quick Settings, Nusa Pro, NotchPixel, and ModernFlyouts), taskbar thumbnail media buttons, and device-theme-aware dark/light system tray controls.',
                  'Integrated-GPU-first DX11 policy keeps discrete laptop GPUs asleep, while Windows DPAPI encrypts saved Spotify and account credentials at rest and full MSI uninstall cleans all Ferric user data cleanly.'
                ]
              },
              {
                kind: 'p',
                text: 'Ferric is built in Rust with makepad-widgets (DX11 + DirectComposition), Symphonia, pure-Rust Opus, Rubato, and SQLite. Optional Discord Rich Presence and Ferric Connect LAN pairing stay inactive unless you turn them on.'
              }
            ]
          },
          {
            id: 'setup',
            title: 'How to install and sync your Spotify or local library',
            blocks: [
              {
                kind: 'ol',
                items: [
                  `Download the per-user Windows x64 MSI installer (${releaseManifest.Ferric.installerName}) or portable ZIP (${releaseManifest.Ferric.portableName}) from the official GitHub Release and verify its SHA-256 digest against SHA256SUMS.txt.`,
                  'Run Setup for your user account without administrator privileges, or extract the portable ZIP into a permanent folder.',
                  'Open Settings > Accounts and sign in through the unified Spotify Account (Free & Premium) card to sync your Spotify playlists and library, or connect YouTube Music / OpenSubsonic. Add local music folders under Settings > Storage.',
                  'Open Settings > Appearance to switch between AMOLED Black, Native Acrylic, Obsidian Studio, and Warm Cream Light, or adjust UI zoom (Ctrl - / Ctrl + / Ctrl 0).',
                  'Use Space to play/pause, Shift+Left/Right to skip tracks, L for Lyrics, F for Fullscreen Lyrics, and Ctrl+K for the Command Palette.'
                ]
              }
            ]
          },
          {
            id: 'requirements',
            title: 'Requirements and observed resource use',
            blocks: [
              {
                kind: 'table',
                headings: ['Item', 'Details'],
                rows: [
                  ['Operating system', 'Windows 10 or Windows 11 on a 64-bit (x86_64) PC. No administrator rights needed.'],
                  ['Native Acrylic', 'Hardware DirectComposition Acrylic works best on Windows 11; solid themes work on both Windows 10 and Windows 11.'],
                  ['GPU policy', 'Prefers the integrated GPU on hybrid systems so discrete NVIDIA/AMD GPUs stay asleep (0 dGPU DLLs loaded in idle test).'],
                  ['UI open, idle (v0.1.1)', '6.0 MB memory, 0.0% CPU, 0.0% GPU (iGPU only, 0 dGPU DLLs loaded, measured 10 s after launch).'],
                  ['Active streaming playback, UI open (v0.1.1)', '49.0 MB memory, 0.3% CPU, 0 MB/s disk, 0 Mbps steady after buffer (35.5 - 49.5 MB across track switches).'],
                  ['Fullscreen Synced Lyrics active (v0.1.1)', '51.6 MB memory, 2.8% CPU, 0 MB/s disk with live ambient aurora shader and real-time visualizer on iGPU.'],
                  ['Minimized to tray, playing (v0.1.1)', '13.3 MB memory, 0.5% CPU, 0.0% GPU with automatic working-set trimming (6.5 - 17.1 MB across track switches).']
                ]
              },
              {
                kind: 'p',
                text: 'Observed on the author\'s Windows 11 laptop (x86_64, Intel iGPU + hybrid dGPU), not fixed ceilings or guarantees. Actual memory, CPU, and GPU depend on library size, display DPI, graphics driver, streaming codec, and Fullscreen Lyrics or video clip usage.'
              }
            ]
          },
          {
            id: 'questions',
            title: 'Questions before installing Ferric',
            blocks: [
              {
                kind: 'note',
                title: 'Can I sign in with Spotify and sync my Spotify playlists?',
                text: 'Yes. Open Settings > Accounts and sign in with your Spotify account (both Free and Premium are supported in one unified sign-in card) to sync your playlists and library into Ferric. Credentials are encrypted locally with Windows DPAPI, and signing in remains optional if you only want local lossless files or public YouTube Music discovery.'
              },
              {
                kind: 'note',
                title: 'What happens when I uninstall or upgrade?',
                text: 'Upgrading preserves your SQLite library database, equalizer presets, and themes under %LOCALAPPDATA%\\LivelyDesk\\Ferric. Performing a full uninstall via Windows Apps removes Ferric binaries, caches, logs, and user data cleanly without touching sibling LivelyDesk apps.'
              },
              {
                kind: 'note',
                title: 'Does Ferric wake my discrete laptop GPU or run Electron?',
                text: 'No. Ferric is compiled natively in Rust with a DirectX 11 UI and an integrated-GPU-first adapter policy (0 dGPU DLLs loaded in idle testing), with zero Chromium or Electron runtime overhead.'
              }
            ]
          }
        ]
      },
      id: {
        title: 'Ferric: Pemutar Musik Native Rust & Sinkronisasi Library Spotify | LivelyDesk',
        heading: 'Pemutar musik native Rust dengan login dan sinkronisasi library Spotify',
        description: 'Login dan sinkronkan library Spotify (Free & Premium) bersama koleksi lossless lokal dan YouTube Music di Ferric. Dual-deck crossfade, EQ 10-band, lirik tersinkron, dan Windows 11 Acrylic.',
        intro: 'Ferric adalah pemutar musik desktop native Windows yang dibangun dengan Rust, antarmuka DirectX 11, engine audio dual-deck murni Rust, dan penyimpanan SQLite lokal. Masuk dengan akun Spotify Anda (Free & Premium) untuk menyinkronkan playlist dan library Spotify bersama folder FLAC/MP3/Opus lokal, eksplorasi YouTube Music, dan lirik tersinkron tanpa Electron.',
        boundary: 'Ferric adalah pemutar audio desktop dan pengelola pustaka. Tidak ada berkas musik berhak cipta yang disertakan; folder lokal serta akun YouTube Music, Spotify, atau OpenSubsonic opsional sepenuhnya milik pengguna.',
        guideSection: 'ferric-install',
        sections: [
          {
            id: 'features',
            title: 'Sinkronisasi library Spotify, pemutaran audiophile, dan Windows 11 Acrylic',
            blocks: [
              {
                kind: 'ul',
                items: [
                  'Sinkronisasi cloud dua arah & pemutaran lokal: login langsung dengan akun Spotify (Free atau Premium) maupun YouTube Music untuk menyinkronkan Liked Songs, playlist, dan Recommended Stations secara otomatis, sambungkan OpenSubsonic/Navidrome (lengkap dengan Disconnect), pindai folder lossless lokal (FLAC/ALAC/Opus/MP3/WAV/AIFF), serta ganti perangkat output WASAPI secara langsung saat memutar.',
                  'Engine audio presisi tinggi: EQ parametrik 10-band 64-bit DirectForm1 menyatu dengan Native Acrylic serta aksen sampul adaptif, resampling sinc 256-tap Blackman-Harris, dither TPDF, peak limiter stereo, ReplayGain opt-in, 24 profil AutoEq, impor/ekspor APO, crossfade Automix 0-12 dtk, dan Playback Speed 0.75x-1.5x.',
                  'Ferric Connect TOFU X25519 & sampul HD: sinkronisasi antrean/like dua arah dan handoff speaker mulus via LAN atau relay E2EE dengan persetujuan perangkat TOFU sekali klik (kunci per perangkat terenkripsi DPAPI), manajemen Trusted Devices, 3 worker sampul HD w600, pencarian nol-kloning O(1), serta Fullscreen Synced Lyrics.',
                  'Lirik tersinkron 4 tahap (berkas .lrc lokal, tag tertanam, LRCLIB, Lyrics.ovh) lengkap dengan geser waktu (-0.5s / +0.5s), tampilan Fullscreen Synced Lyrics berlatar aurora beserta telemetri jalur sinyal real-time, serta pemutar klip video HD opsional.',
                  'Empat preset tema (AMOLED Black bawaan, Native Acrylic, Obsidian Studio, Warm Cream Light) dengan pemilih warna HSV GPU, Adaptive Artwork Accent, dan Adaptive Acrylic Tint yang menjaga kontras WCAG AA.',
                  'Integrasi penuh Windows SMTC (sampul album, posisi timeline real-time, dan seek untuk Quick Settings, Nusa Pro, NotchPixel, ModernFlyouts), tombol kontrol di thumbnail taskbar, serta menu tray dark/light mengikuti tema Windows.',
                  'Kebijakan DX11 prioritas iGPU menjaga GPU diskrit laptop tetap tidur, kredensial Spotify dan akun terenkripsi lokal memakai Windows DPAPI, dan uninstall MSI penuh membersihkan seluruh data Ferric sampai ke akar.'
                ]
              },
              {
                kind: 'p',
                text: 'Ferric dibuat dengan Rust, makepad-widgets (DX11 + DirectComposition), Symphonia, Opus murni Rust, Rubato, dan SQLite. Discord Rich Presence dan Ferric Connect LAN hanya aktif jika Anda menyalakannya.'
              }
            ]
          },
          {
            id: 'setup',
            title: 'Cara memasang dan menyinkronkan library Spotify atau musik lokal',
            blocks: [
              {
                kind: 'ol',
                items: [
                  `Unduh pemasang MSI per pengguna Windows x64 (${releaseManifest.Ferric.installerName}) atau ZIP portable (${releaseManifest.Ferric.portableName}) dari GitHub Release resmi, lalu cocokkan hash SHA-256 dengan SHA256SUMS.txt.`,
                  'Jalankan Setup untuk akun pengguna Anda tanpa hak administrator, atau ekstrak ZIP portable ke folder permanen.',
                  'Buka Settings > Accounts lalu login melalui kartu terpadu Spotify Account (Free & Premium) untuk menyinkronkan playlist dan library Spotify Anda, atau hubungkan YouTube Music / OpenSubsonic. Tambahkan folder musik lokal lewat Settings > Storage.',
                  'Buka Settings > Appearance untuk beralih antara AMOLED Black, Native Acrylic, Obsidian Studio, dan Warm Cream Light, atau atur zoom UI (Ctrl - / Ctrl + / Ctrl 0).',
                  'Gunakan Space untuk play/pause, Shift+Left/Right untuk ganti lagu, L untuk panel Lirik, F untuk Fullscreen Lyrics, dan Ctrl+K untuk Command Palette.'
                ]
              }
            ]
          },
          {
            id: 'requirements',
            title: 'Kebutuhan sistem dan penggunaan sumber daya terukur',
            blocks: [
              {
                kind: 'table',
                headings: ['Bagian', 'Detail'],
                rows: [
                  ['Sistem operasi', 'Windows 10 atau Windows 11 64-bit (x86_64). Tidak memerlukan hak administrator.'],
                  ['Native Acrylic', 'Efek Acrylic DirectComposition bekerja paling optimal di Windows 11; tema solid berjalan penuh di Windows 10 maupun Windows 11.'],
                  ['Kebijakan GPU', 'Memprioritaskan iGPU pada sistem hybrid agar GPU diskrit tetap tidur (0 DLL dGPU termuat saat uji idle).'],
                  ['UI terbuka, idle (v0.1.1)', '6.0 MB memori, 0.0% CPU, 0.0% GPU (iGPU saja, 0 DLL dGPU termuat, diukur 10 detik setelah dibuka).'],
                  ['Pemutaran streaming aktif, UI terbuka (v0.1.1)', '49.0 MB memori, 0.3% CPU, 0 MB/s disk, 0 Mbps stabil setelah buffer (35.5 - 49.5 MB lintas ganti lagu).'],
                  ['Fullscreen Synced Lyrics aktif (v0.1.1)', '51.6 MB memori, 2.8% CPU, 0 MB/s disk dengan shader aurora adaptif dan visualizer real-time di iGPU.'],
                  ['Di system tray sambil memutar (v0.1.1)', '13.3 MB memori, 0.5% CPU, 0.0% GPU dengan pemangkasan working set otomatis (6.5 - 17.1 MB lintas ganti lagu).']
                ]
              },
              {
                kind: 'p',
                text: 'Diamati di laptop Windows 11 pengembang (x86_64, Intel iGPU + hybrid dGPU), bukan batas baku atau jaminan. Pemakaian memori, CPU, dan GPU aktual bergantung pada ukuran pustaka, skala DPI, driver grafis, codec streaming, serta penggunaan Fullscreen Lyrics atau klip video.'
              }
            ]
          },
          {
            id: 'questions',
            title: 'Pertanyaan sebelum memasang Ferric',
            blocks: [
              {
                kind: 'note',
                title: 'Apakah bisa login akun Spotify dan menyinkronkan playlist Spotify?',
                text: 'Ya. Buka Settings > Accounts dan masuk memakai akun Spotify Anda (mendukung Free maupun Premium dalam satu kartu login terpadu) untuk menyinkronkan playlist dan library Spotify langsung ke Ferric. Kredensial dienkripsi lokal dengan Windows DPAPI, dan login tetap opsional jika Anda hanya ingin memutar folder lossless lokal atau feed publik YouTube Music.'
              },
              {
                kind: 'note',
                title: 'Apa yang terjadi saat upgrade atau uninstall?',
                text: 'Upgrade mempertahankan database pustaka SQLite, preset EQ, dan tema di %LOCALAPPDATA%\\LivelyDesk\\Ferric. Uninstall penuh lewat Windows Apps menghapus biner, cache, log, dan data Ferric secara bersih tanpa menyentuh aplikasi LivelyDesk lainnya.'
              },
              {
                kind: 'note',
                title: 'Apakah Ferric membangunkan GPU diskrit laptop atau memakai Electron?',
                text: 'Tidak. Ferric dikompilasi native dengan Rust, antarmuka DirectX 11, dan kebijakan prioritas iGPU (0 DLL dGPU termuat saat uji idle), tanpa runtime Chromium maupun Electron.'
              }
            ]
          }
        ]
      }
    }
  },
  'ferric-android': {
    name: 'Ferric Android',
    version: releaseManifest.FerricAndroid.version,
    icon: '/icons/ferric.png',
    license: 'MIT',
    repository: 'https://github.com/Raflyf/Ferric',
    copy: {
      en: {
        title: 'Ferric Android: Liquid Glass, Share Studio & Rust Oboe Music Player | LivelyDesk',
        heading: 'Native Rust Oboe, AGSL Liquid Glass & Share Studio for Android',
        description: 'Android 9+ companion music player in Jetpack Compose with AGSL Liquid Glass + LegacyFrostBlur, 64-bit sinc Oboe audio, Share Studio MP4 & 9-effect ML Kit 3D Posters, TOFU QR Connect, and in-app APK updates.',
        intro: 'Ferric Android pairs a Jetpack Compose interface and single-pass AGSL Liquid Glass optics (with LegacyFrostBlur fallback on Android 9-12) with the same 64-bit pure-Rust audio engine behind Ferric Desktop, outputting over Google Oboe (AAudio / OpenSL ES) and Media3 foreground sessions. Sign in and sync Spotify (Free & Premium), YouTube Music, or OpenSubsonic, use 1-click TOFU X25519 Connect with Google QR scanning, export lyric clips or 3D Posters in Share Studio, and update APKs directly in-app.',
        boundary: 'Ferric Android is a client music player and library manager for Android 9+ (API 28+). No copyrighted audio files are bundled; local storage folders and optional streaming accounts belong strictly to the user.',
        guideSection: 'ferric-android-install',
        sections: [
          {
            id: 'features',
            title: 'AGSL Liquid Glass, Share Studio, 64-bit Oboe audio & TOFU Connect',
            blocks: [
              {
                kind: 'ul',
                items: [
                  'Unified Music Discovery, HD Covers & Queue Control: browse YouTube Music Home/Search/Smart Radio, sign in with Spotify (Free & Premium) or OpenSubsonic/Navidrome, view w120-w1200 HD artwork with 4:3 crop, keep Queue play history + Refresh Up Next, and download offline directly from the Full Player.',
                  '64-Bit Pure-Rust Oboe Engine (ferric_mobile_ffi) & Studio Equalizer: 64-bit DirectForm1 parametric 10-band EQ, 256-tap Blackman-Harris sinc resampling, TPDF dither, stereo-linked peak limiting, opt-in ReplayGain, and Oboe SampleRateConversionQuality::Best paired with AndroidX Media3.',
                  'Android 9-15 Optical & Frosted Rendering: API-gated @RequiresApi AGSL Liquid Glass lenses across held & idle navigation pill states, LegacyFrostBlur software frost for Android 9-12 devices, 4 complete themes, and WCAG AA+ (>= 5.2:1) adaptive accents.',
                  'Share Studio (Photo, Video MP4 & 3D Poster Studio): adjustable 65%-105% Card Size with pixel-accurate scaling, PNG cards, 10s-60s H.264/AAC .mp4 lyric videos (9:16 & 1:1 with live audio preview & 64-bar scrubber), multi-card 3D Posters with multi-subject ML Kit Behind-Subject styles, and 9 Poster vector effects (Stars, Hearts, Embers, Bokeh, Leaks, Prism, Grain, Beams, Confetti).',
                  'TOFU X25519 Connect, Google QR Scan & In-App Updates: Connect On/Off toggle, 1-click Device Approval & Trusted Devices revocation, camera-permission-free Google Code Scanner QR pairing + ferric://pair deep-links, automatic ConnectivityManager reconnect, and direct in-app SHA-256 APK updates.',
                  'Three Home Screen App Widgets: Ferric Strip (4x1), Ferric Cover (2x2), and Ferric Glass (4x2) with realtime Chronometer elapsed clock, desktop handoff sync, and Android Keystore AES-256-GCM encryption.'
                ]
              },
              {
                kind: 'p',
                text: 'Built in Kotlin, Jetpack Compose, AndroidX Media3, and Rust FFI inside the shared Raflyf/Ferric monorepo (apps/ferric-android), published in parallel with Ferric Desktop under unified v* releases.'
              }
            ]
          },
          {
            id: 'setup',
            title: 'How to choose and install the Ferric Android APK',
            blocks: [
              {
                kind: 'ol',
                items: [
                  `Open the latest ${releaseManifest.FerricAndroid.tag} unified Ferric release and pick ${releaseManifest.FerricAndroid.installerName} (${releaseManifest.FerricAndroid.installerSizeMb}) for modern 64-bit Android phones (Android 9+ / API 28+), or ${releaseManifest.FerricAndroid.portableName} (${releaseManifest.FerricAndroid.portableSizeMb}) if your device needs armeabi-v7a or x86_64.`,
                  'Compare your downloaded APK SHA-256 checksum against SHA256SUMS.txt on the release page (future releases can also update and verify SHA-256 right inside Ferric About).',
                  'Open the APK on your phone, approve installation from your browser/file manager if prompted, and grant Notification + Audio access (Scoped Storage via MediaStore or Folder picker). Note: upgrading from debug builds requires uninstalling the debug app once before installing a release-signed APK.',
                  'Open the You Hub tab to sign in and sync Spotify or YouTube Music, open Studio Equalizer or Theme Studio, use Share from any playing track for Photo/Video/Poster export, or pair Ferric Connect via QR code.',
                  'Long-press your Android home screen and add Ferric Strip (4x1), Ferric Cover (2x2), or Ferric Glass (4x2).'
                ]
              }
            ]
          },
          {
            id: 'requirements',
            title: 'Android compatibility and release artifacts',
            blocks: [
              {
                kind: 'table',
                headings: ['Item', 'Specification'],
                rows: [
                  ['Minimum / Target OS', 'Android 9.0 (API 28) minimum; compiled against SDK 36, targeting Android 15 (targetSdk 35). AGSL Liquid Glass optics active on Android 13+; LegacyFrostBlur on Android 9-12.'],
                  ['arm64-v8a APK', `${releaseManifest.FerricAndroid.installerName} (${releaseManifest.FerricAndroid.installerSizeMb}; verify digest against SHA256SUMS.txt). Recommended for modern 64-bit phones.`],
                  ['Universal APK', `${releaseManifest.FerricAndroid.portableName} (${releaseManifest.FerricAndroid.portableSizeMb}; verify digest against SHA256SUMS.txt). Bundles arm64-v8a, armeabi-v7a, and x86_64.`],
                  ['16 KB Page Size', 'libferric_mobile_ffi.so verified 16 KB ELF aligned for Android 15+ devices on arm64-v8a and x86_64.'],
                  ['Keystore Certificate', 'Signed official release APK (CN=Rafly Firmansyah, OU=Ferric, O=LivelyDesk, C=ID · Cert SHA-256 04c02b35...7fc5d).']
                ]
              },
              {
                kind: 'p',
                text: `Ferric Android ${releaseManifest.FerricAndroid.tag} is verified across the unified release.yml workflow and actual Android device captures shown above. No fabricated RAM or battery benchmark numbers are claimed.`
              }
            ]
          },
          {
            id: 'questions',
            title: 'Questions before installing Ferric Android',
            blocks: [
              {
                kind: 'note',
                title: 'Do I need root or Google Play Services?',
                text: 'No. Ferric Android uses standard Android Media3, Oboe/AAudio, Scoped Storage (MediaStore + SAF), on-device ML Kit Subject Segmentation + Selfie fallback for Poster cutouts, and Android Keystore hardware encryption without root access.'
              },
              {
                kind: 'note',
                title: 'How does Ferric Connect sync with Ferric on Windows?',
                text: 'Turn on Connect in You > Ferric Connect and pair via QR code (Google Code Scanner with zero camera permission prompt) or ferric://pair link. Once approved with 1-click TOFU Device Approval, communication uses per-device X25519 encrypted keys across local Wi-Fi or E2EE relay.'
              },
              {
                kind: 'note',
                title: 'Does Ferric Android use the same account login as Desktop?',
                text: 'Yes. Sign into Spotify (Free or Premium), YouTube Music, or OpenSubsonic independently inside You Hub; tokens are sealed locally inside Android Keystore AES-256-GCM.'
              }
            ]
          }
        ]
      },
      id: {
        title: 'Ferric Android: Pemutar Musik Liquid Glass, Share Studio & Rust Oboe | LivelyDesk',
        heading: 'Pemutar musik Android dengan AGSL Liquid Glass, Share Studio & Rust Oboe',
        description: 'Aplikasi Android 9+ berantarmuka Jetpack Compose AGSL Liquid Glass + LegacyFrostBlur, core Oboe sinc 64-bit, Share Studio MP4 & Poster 3D 9 efek, pairing QR TOFU, serta update APK langsung.',
        intro: 'Ferric Android memadukan antarmuka Jetpack Compose dengan efek lensa optik AGSL Liquid Glass (dan fallback LegacyFrostBlur di Android 9-12) di atas core audio 64-bit murni Rust yang sama dengan Ferric Desktop, berjalan via Google Oboe (AAudio / OpenSL ES) dan layanan Media3. Login serta sinkronkan Spotify (Free & Premium), YouTube Music, atau OpenSubsonic, gunakan pairing QR X25519 TOFU sekali klik, buat klip MP4 & Poster 3D di Share Studio, dan perbarui APK langsung di dalam aplikasi.',
        boundary: 'Ferric Android adalah pemutar musik dan pengelola pustaka untuk Android 9+ (API 28+). Tidak ada berkas musik berhak cipta yang disertakan; folder lokal serta akun streaming opsional sepenuhnya milik pengguna.',
        guideSection: 'ferric-android-install',
        sections: [
          {
            id: 'features',
            title: 'AGSL Liquid Glass, Share Studio, core Oboe 64-bit & TOFU Connect',
            blocks: [
              {
                kind: 'ul',
                items: [
                  'Eksplorasi Terpadu, Sampul HD & Kontrol Antrean: jelajahi YouTube Music Home/Search/Smart Radio, masuk Spotify (Free & Premium) atau OpenSubsonic/Navidrome, nikmati sampul HD w120-w1200 dengan crop 4:3, riwayat antrean + Refresh Up Next, dan unduhan offline langsung dari Full Player.',
                  'Engine Oboe Sinc 64-Bit (ferric_mobile_ffi) & Studio Equalizer: EQ parametrik 10-band DirectForm1<f64>, resampling sinc 256-tap Blackman-Harris, dither TPDF, peak limiter stereo, ReplayGain opt-in, serta kualitas resampling Oboe::Best dengan AndroidX Media3.',
                  'Rendering Optik Android 9-15: lensa AGSL Liquid Glass terlindungi @RequiresApi untuk pill navigasi saat diam maupun digeser, LegacyFrostBlur software frost di Android 9-12, empat tema penuh, dan aksen WCAG AA+ (>= 5.2:1).',
                  'Share Studio (Photo, Video MP4 & Poster Studio 3D): pengatur Card Size 65%-105% akurat piksel, kartu Foto PNG, video lirik H.264/AAC .mp4 10-60 dtk (9:16 & 1:1 dengan pratinjau audio & scrubber 64-bar), kolase Poster 3D multi-subjek ML Kit dengan 6 gaya outline/stiker, serta 9 efek vektor (Stars, Hearts, Embers, Bokeh, Leaks, Prism, Grain, Beams, Confetti).',
                  'TOFU X25519 Connect, Scan QR & Update APK di Aplikasi: sakelar Connect On/Off, persetujuan perangkat TOFU sekali klik & pencabutan Trusted Devices, scan QR Google Code Scanner tanpa izin kamera + deep-link ferric://pair, auto-reconnect saat pindah jaringan, dan update APK SHA-256 langsung di aplikasi.',
                  'Tiga Widget Layar Utama: Ferric Strip (4x1), Ferric Cover (2x2), dan Ferric Glass (4x2) dengan pewaktu Chronometer real-time, sinkronisasi handoff Desktop, dan enkripsi Android Keystore AES-256-GCM.'
                ]
              },
              {
                kind: 'p',
                text: 'Dibangun dengan Kotlin, Jetpack Compose, AndroidX Media3, dan Rust FFI dalam monorepo terpadu Raflyf/Ferric (apps/ferric-android) dan dirilis paralel bersama Ferric Desktop lewat tag v*.'
              }
            ]
          },
          {
            id: 'setup',
            title: 'Cara memilih varian dan memasang APK Ferric Android',
            blocks: [
              {
                kind: 'ol',
                items: [
                  `Buka rilis terpadu terbaru ${releaseManifest.FerricAndroid.tag} dan pilih ${releaseManifest.FerricAndroid.installerName} (${releaseManifest.FerricAndroid.installerSizeMb}) untuk mayoritas ponsel Android 64-bit modern (minimal Android 9 / API 28+), atau ${releaseManifest.FerricAndroid.portableName} (${releaseManifest.FerricAndroid.portableSizeMb}) bila perangkat membutuhkan armeabi-v7a atau x86_64.`,
                  'Verifikasi hash SHA-256 APK yang Anda unduh terhadap SHA256SUMS.txt pada halaman rilis (mulai v0.1.4 pembaruan APK dapat diunduh & diverifikasi SHA-256 langsung dari menu About).',
                  'Buka berkas APK di ponsel, izinkan pemasangan aplikasi dari sumber browser/file manager jika diminta, lalu berikan izin Notifikasi serta akses Audio (Scoped Storage via MediaStore atau Folder picker). Catatan: upgrade dari build debug mengharuskan uninstall versi debug sekali sebelum memasang APK rilis bertanda tangan.',
                  'Buka tab You untuk login dan sinkronisasi Spotify atau YouTube Music, buka Studio Equalizer atau Theme Studio, akses Share dari lagu aktif untuk membuat Video MP4 / Poster 3D, atau pasangkan Ferric Connect via QR.',
                  'Tekan tahan layar utama Android untuk menambahkan widget Ferric Strip (4x1), Ferric Cover (2x2), atau Ferric Glass (4x2).'
                ]
              }
            ]
          },
          {
            id: 'requirements',
            title: 'Kompatibilitas Android dan artefak rilis',
            blocks: [
              {
                kind: 'table',
                headings: ['Bagian', 'Spesifikasi'],
                rows: [
                  ['OS Minimum / Target', 'Minimum Android 9.0 (API 28); dikompilasi dengan SDK 36, target Android 15 (targetSdk 35). Optik AGSL Liquid Glass aktif di Android 13+; LegacyFrostBlur di Android 9-12.'],
                  ['APK arm64-v8a', `${releaseManifest.FerricAndroid.installerName} (${releaseManifest.FerricAndroid.installerSizeMb}; verifikasi digest di SHA256SUMS.txt). Disarankan untuk mayoritas HP 64-bit.`],
                  ['APK Universal', `${releaseManifest.FerricAndroid.portableName} (${releaseManifest.FerricAndroid.portableSizeMb}; verifikasi digest di SHA256SUMS.txt). Memuat arm64-v8a, armeabi-v7a, dan x86_64.`],
                  ['Page Alignment 16 KB', 'libferric_mobile_ffi.so terverifikasi selaras halaman ELF 16 KB untuk Android 15+ pada arm64-v8a dan x86_64.'],
                  ['Sertifikat Keystore', 'APK rilis resmi bertanda tangan digital (CN=Rafly Firmansyah, OU=Ferric, O=LivelyDesk, C=ID · SHA-256 04c02b35...7fc5d).']
                ]
              },
              {
                kind: 'p',
                text: `Spesifikasi Ferric Android ${releaseManifest.FerricAndroid.tag} diverifikasi langsung dari repositori, alur build terpadu release.yml, serta tangkapan layar asli perangkat di atas tanpa angka benchmark sintetis.`
              }
            ]
          },
          {
            id: 'questions',
            title: 'Pertanyaan sebelum memasang Ferric Android',
            blocks: [
              {
                kind: 'note',
                title: 'Apakah memerlukan root atau Google Play Services?',
                text: 'Tidak. Ferric Android memanfaatkan Android Media3, Oboe/AAudio, Scoped Storage (MediaStore + SAF), segmentasi subjek ML Kit on-device (dengan fallback Selfie) untuk Poster, serta enkripsi hardware Android Keystore standar tanpa akses root.'
              },
              {
                kind: 'note',
                title: 'Bagaimana cara Ferric Connect terhubung ke Ferric Desktop?',
                text: 'Nyalakan Connect di You > Ferric Connect lalu pindai QR Code (Google Code Scanner tanpa meminta izin kamera) atau tautan ferric://pair. Setelah dikonfirmasi lewat TOFU Device Approval sekali klik, komunikasi berjalan terenkripsi dengan kunci X25519 per perangkat lewat Wi-Fi lokal atau relay E2EE.'
              },
              {
                kind: 'note',
                title: 'Apakah login akun di Android memakai sistem yang sama dengan Desktop?',
                text: 'Ya. Anda dapat masuk ke Spotify (Free & Premium), YouTube Music, atau OpenSubsonic melalui tab You; token disimpan terenkripsi lokal di Android Keystore AES-256-GCM.'
              }
            ]
          }
        ]
      }
    }
  }
};
