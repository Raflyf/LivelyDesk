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
              'Use videos, animated GIFs, or still images. The file picker accepts MP4, WebM, MKV, MOV, GIF, APNG, PNG, JPG, and other documented formats; still images, GIFs, and APNGs skip background cache spawning and idle GPU wakeups.',
              'Import multiple files or auto-synced folders at once (multi-file Add wallpaper, Add folder, or multi-item drag-and-drop), browse nine thumbnails per page across up to 4096 entries with Space/Arrow/Delete hotkeys, remember excluded items from tracked folders, and see per-display Library badges.',
              'Default to All displays so wallpapers auto-extend cleanly onto newly connected monitors or projectors (while preserving explicit per-display assignments), choose Fill or Fit, cap playback at 24, 30, 45, or 60 FPS, pick a 5-tier Quality preset (Native, High, Optimize, Medium, Low), choose GPU preference (Auto, High Performance, Power Saving), adjust Sound Volume (Off, 15%-100%), or enable auto-cycling Slideshows (Off / 5m / 15m / 30m / 1h).',
              'Switch between Smoked Ink Black Acrylic and solid mode in Settings, enable the Desktop Day Clock widget (Anurati typography, HSV + Hex Confirm, resilient Z-order/DPI/wake recovery), and control TransparentBar live via its per-user Named Pipe menu IPC.',
              'Auto-pause independently per monitor for fullscreen/maximized apps via 2D occlusion checks with immediate multi-monitor extend recovery, choose Battery Saver only vs Always (on battery), and pause cleanly on session lock or display sleep.',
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
              'Gunakan video, GIF animasi, atau gambar statis. Pemilih berkas menerima MP4, WebM, MKV, MOV, GIF, APNG, PNG, JPG, dan format lain dalam dokumentasi; gambar statis, GIF, dan APNG melewati proses worker cache serta bebas wakeup GPU saat diam.',
              'Impor banyak berkas atau folder tersinkron otomatis sekaligus (multi-pilih Add wallpaper, Add folder, atau seret-dan-lepas), telusuri sembilan thumbnail per halaman hingga 4096 entri dengan pintasan Space/Panah/Delete, simpan daftar pengecualian item yang dihapus dari folder terpantau, serta lihat lencana per layar di Library.',
              'Secara default memakai All displays agar wallpaper otomatis meluas ke monitor eksternal atau proyektor baru (tetap menghormati penetapan per layar), pilih Fill atau Fit, batasi 24-60 FPS, pilih 5 preset Quality (Native, High, Optimize, Medium, Low), atur preferensi GPU, kontrol Volume suara (Off, 15%-100%), atau aktifkan Slideshow otomatis (Off / 5m / 15m / 30m / 1h).',
              'Pilih gaya panel Smoked Ink Black Acrylic atau mode solid di Settings, aktifkan widget Desktop Day Clock (tipografi Anurati, HSV + Hex Confirm, pemulihan Z-order/DPI/wake tangguh), serta kendalikan TransparentBar langsung lewat Named Pipe menu IPC.',
              'Auto-pause bekerja terpisah per layar menggunakan deteksi oklusi 2D dengan pemulihan cepat saat memperluas layar, mendukung mode Battery Saver only maupun Always (on battery), serta jeda otomatis saat kunci sesi atau layar tidur.',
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
        title:'TransparentBar: Transparent, Blur & Acrylic Taskbar for Windows 11 & 10 | LivelyDesk',
        heading:'Transparent, Blur, and Acrylic taskbar for Windows 11 and Windows 10',
        description:'Make your Windows taskbar clear, pure Blur, or tinted Acrylic with TransparentBar, a free Rust app (0.2 MB host) featuring adjustable Acrylic opacity, per-monitor Solid on maximize, Pause transparency, hover descriptions, and a multi-monitor connector.',
        intro:'TransparentBar removes the taskbar background, or switches it to optional native Blur or theme-tinted Acrylic glass (20%-80% opacity), while keeping Windows icons and system controls crisp. Control glass modes, per-monitor Solid on maximized window, Pause transparency, and the maximized-window connector from the tray menu (with live hover descriptions) or WallpaperLive Named Pipe IPC.',
        boundary:'This is a Windows x64 application, not a registry-only tweak. It supports legacy Windows 10 and Windows 11 XAML taskbar paths. Blur and Acrylic require Windows Transparency effects to be enabled in Settings > Personalization > Colors; Transparent mode works regardless.',
        guideSection:'transparentbar-install',
        sections:[
          {id:'features',title:'Taskbar transparency, Blur, and Acrylic controls',blocks:[
            {kind:'ul',items:[
              'Choose between Transparent background (default clear glass without tint), Blur background (pure untinted blur with TintOpacity = 0 and TintLuminosityOpacity = 0), or Acrylic background (theme-aware dark #202020 / light #f2f2f2 tint + Windows luminosity layer with 20%, 40%, 60%, 80% Acrylic opacity presets; default 60%).',
              'Uses native Windows 11 XAML AcrylicBrush (Backdrop source on BackgroundFill only, adding zero render threads or GPU pipelines) and native Windows 10 accent states; Blur and Acrylic require Windows Transparency effects turned on and pause the connector strip automatically while active.',
              'Enable Solid on maximized window to restore the normal solid taskbar independently per monitor across Extend and Mirror/Duplicate display changes whenever a maximized window is visible, or choose Pause transparency to pause effects cleanly without exiting.',
              'Optionally enable a per-monitor maximized-window connector strip up to 8192 px wide (16 ms active, 64 ms settled, 250 ms static backoff with raw-frame change skipping); fullscreen windows, Show Desktop, Blur/Acrylic, and solid monitors hide the strip.',
              'Hover any tray menu item for theme-aware popup descriptions kept inside the monitor work area, trigger two-choice in-tray updates (download and launch MSI directly or open GitHub), and share live tray controls over secured per-user Named Pipe IPC (\\\\.\\pipe\\Raflyf.TransparentBar.Menu.v1) with WallpaperLive.'
            ]},
            {kind:'p',text:'The interface is built with Rust and Windows APIs, without a browser engine. Screen samples for the connector stay in memory rather than being saved or uploaded.'}
          ]},
          {id:'setup',title:'How to make the Windows taskbar transparent, blurred, or acrylic',blocks:[
            {kind:'ol',items:[
              `Choose the per-user MSI installer (${releaseManifest.TransparentBar.installerName}) or portable ZIP from the official Releases page. Normal use does not require administrator access.`,
              'For portable use, extract the entire ZIP into a permanent folder and keep the executable and build-specific bridge DLL (transparentbar_bridge-<version>-<commit>.dll) together. MSI upgrades automatically close the running instance before InstallValidate, keep Explorer running without restart, and clean up older bridge DLLs on next launch.',
              'Close other taskbar customization tools, then open TransparentBar. Find its tray icon near the clock or in the tray overflow menu.',
              'Pick Transparent background, Blur background, Acrylic background, and Acrylic opacity (20%-80%), or toggle Taskbar connector, Solid on maximized window, and Pause transparency from the tray menu (hover any item for help) or WallpaperLive Settings. Set Run at sign-in only if you want it.',
              'Choose Exit from the tray to restore the saved taskbar appearance. If Windows rejects restoration, the app reports an error and retains its saved state.'
            ]}
          ]},
          {id:'requirements',title:'Compatibility, glass modes, and connector limits',blocks:[
            {kind:'table',headings:['Item','Supported scope'],rows:[['Operating system','Windows 10 or Windows 11 on x64. ARM64 is not supported.'],['Taskbar & glass modes','Separate legacy and XAML paths. Blur and Acrylic require Settings > Personalization > Colors > Transparency effects turned on (otherwise Windows renders solid; Transparent mode still works).'],['Solid on maximize','Uses live per-window monitor resolution across Extend/Duplicate changes to restore the solid taskbar per monitor when maximized (takes priority over Blur/Acrylic and hides the connector there).'],['Connector','Primary and secondary bottom-docked taskbars up to 8192 px wide with auto-hide off, sitting directly behind each transparent taskbar. Pauses automatically under Blur/Acrylic, fullscreen, Show Desktop, or unsupported placements.'],['Screen sampling','A thin four-pixel band above the overlay (16 ms active, 64 ms settled, 250 ms static), not a capture of the whole application. Display sleep and session lock pause sampling.'],['Portable updates','Keep EXE and build-specific bridge DLL together. If you move the folder, disable and re-enable startup from the new location.']]},
            {kind:'p',text:'The v0.2.7 Task Manager capture showed 0.2 MB for the host and 0% rounded CPU, excluding the bridge inside Explorer. It is one snapshot, not a fixed memory budget or a guarantee for other Windows setups.'}
          ]},
          {id:'questions',title:'Common taskbar questions',blocks:[
            {kind:'note',title:'Why does Blur or Acrylic look solid?',text:'Confirm Settings > Personalization > Colors > Transparency effects is enabled and Battery saver is not disabling transparency effects. When Windows disables transparency effects, XAML AcrylicBrush falls back to a solid surface; Transparent background works without that setting.'},
            {kind:'note',title:'Why is the taskbar still opaque in Transparent mode?',text:'Close other taskbar tools and check whether Pause transparency or Solid on maximized window is active (or if a Windows update changed the taskbar). The guide covers startup logs and the --diagnose command.'},
            {kind:'note',title:'What happens when I exit or upgrade?',text:'Exit restores the saved appearance and original XAML BackgroundFill brush. The MSI installer automatically closes the running app before InstallValidate so upgrades need no manual exit or Explorer restart.'}
          ]}
        ]
      },
      id: {
        title:'TransparentBar: Taskbar Transparan, Blur & Acrylic Windows 11 & 10 | LivelyDesk',
        heading:'Taskbar transparan, Blur, dan Acrylic untuk Windows 11 dan Windows 10',
        description:'Buat taskbar Windows bening, Blur murni, atau Acrylic bertint dengan TransparentBar. Aplikasi Rust gratis (host 0.2 MB) dengan opasitas Acrylic 20%-80%, Solid on maximize per monitor, deskripsi hover tray, dan konektor multi-monitor.',
        intro:'TransparentBar menghapus latar taskbar, atau menggantinya dengan efek kaca Blur murni maupun Acrylic bertint tema (opasitas 20%-80%), sambil menjaga ikon dan kontrol Windows tetap tajam. Atur mode kaca, Solid on maximized window per monitor, Pause transparency, dan konektor jendela lewat menu tray (dengan tooltip deskripsi saat hover) atau Named Pipe IPC WallpaperLive.',
        boundary:'Ini aplikasi Windows x64, bukan perubahan registry tanpa aplikasi. TransparentBar mendukung jalur taskbar Windows 10 legacy dan Windows 11 XAML. Blur dan Acrylic memerlukan Transparency effects aktif di Settings > Personalization > Colors; mode Transparent bekerja tanpa syarat tersebut.',
        guideSection:'transparentbar-install',
        sections:[
          {id:'features',title:'Taskbar transparan, Blur, dan Acrylic dari tray',blocks:[
            {kind:'ul',items:[
              'Pilih antara Transparent background (latar bening default tanpa tint), Blur background (blur murni tanpa tint dengan TintOpacity = 0 dan TintLuminosityOpacity = 0), atau Acrylic background (tint mengikuti tema gelap #202020 / terang #f2f2f2 + lapisan luminositas Windows dengan preset opasitas 20%, 40%, 60%, 80%; bawaan 60%).',
              'Memakai XAML AcrylicBrush native Windows 11 (sumber Backdrop hanya pada BackgroundFill, tanpa thread render atau pipeline GPU tambahan) serta status accent native Windows 10; Blur dan Acrylic memerlukan Transparency effects aktif dan otomatis menjeda strip konektor selama digunakan.',
              'Aktifkan Solid on maximized window untuk mengembalikan taskbar solid per monitor secara independen lintas perpindahan Extend maupun Mirror/Duplicate saat ada jendela maximized aktif, atau pilih Pause transparency untuk menjeda efek tanpa keluar aplikasi.',
              'Aktifkan strip konektor jendela maximized per monitor hingga lebar 8192 px (16 ms aktif, 64 ms tenang, 250 ms saat statis dengan skip frame identik); jendela fullscreen, Show Desktop, Blur/Acrylic, dan monitor solid menyembunyikan strip.',
              'Arahkan kursor ke item menu tray mana pun untuk melihat popup deskripsi yang mengikuti tema Windows, jalankan update dua pilihan dari tray (unduh & pasang MSI langsung atau buka GitHub), serta bagikan menu real-time lewat Named Pipe IPC aman per pengguna (\\\\.\\pipe\\Raflyf.TransparentBar.Menu.v1) ke WallpaperLive.'
            ]},
            {kind:'p',text:'Antarmuka memakai Rust dan API Windows tanpa mesin browser. Sampel layar untuk konektor berada di memori, tidak disimpan atau diunggah.'}
          ]},
          {id:'setup',title:'Cara membuat taskbar transparan, blur, atau acrylic di Windows',blocks:[
            {kind:'ol',items:[
              `Pilih pemasang MSI per pengguna (${releaseManifest.TransparentBar.installerName}) atau ZIP portable dari halaman Releases resmi. Pemakaian normal tidak memerlukan hak administrator.`,
              'Untuk versi portable, ekstrak seluruh ZIP ke folder permanen lalu simpan EXE dan DLL bridge berversi build (transparentbar_bridge-<version>-<commit>.dll) bersama. Upgrade MSI otomatis menutup instance berjalan sebelum InstallValidate, tidak perlu restart Explorer, dan membersihkan DLL lama saat peluncuran berikutnya.',
              'Tutup alat kustomisasi taskbar lain, lalu buka TransparentBar. Cari ikon tray di dekat jam atau pada menu ikon tersembunyi.',
              'Pilih Transparent background, Blur background, Acrylic background, dan Acrylic opacity (20%-80%), atau atur Taskbar connector, Solid on maximized window, serta Pause transparency dari tray (hover item untuk bantuan) maupun Settings WallpaperLive. Aktifkan Run at sign-in hanya bila diperlukan.',
              'Pilih Exit dari tray untuk memulihkan tampilan taskbar yang tersimpan. Jika Windows menolak pemulihan, aplikasi menampilkan error dan mempertahankan status tersimpan.'
            ]}
          ]},
          {id:'requirements',title:'Kompatibilitas, mode kaca, dan batas konektor',blocks:[
            {kind:'table',headings:['Bagian','Cakupan dukungan'],rows:[['Sistem operasi','Windows 10 atau Windows 11 x64. ARM64 tidak didukung.'],['Taskbar & mode kaca','Jalur legacy dan XAML terpisah. Blur dan Acrylic memerlukan Settings > Personalization > Colors > Transparency effects aktif (bila mati Windows kembali solid; mode Transparent tetap berjalan).'],['Solid on maximize','Memakai deteksi monitor langsung lintas mode Extend/Duplicate untuk memulihkan taskbar solid per monitor saat jendela dimaksimalkan (memprioritaskan solid di atas Blur/Acrylic dan menyembunyikan konektor).'],['Konektor','Taskbar bawah monitor utama dan sekunder hingga lebar 8192 px dengan auto-hide mati, tepat di belakang taskbar transparan. Otomatis dijeda saat Blur/Acrylic, fullscreen, Show Desktop, atau posisi tidak didukung.'],['Sampling layar','Pita tipis empat piksel di atas overlay (16 ms aktif, 64 ms tenang, 250 ms statis), bukan tangkapan seluruh aplikasi. Layar tidur dan sesi terkunci menjeda sampling.'],['Pembaruan portable','Simpan EXE dan DLL bridge berversi build bersama. Jika folder dipindah, matikan lalu aktifkan startup dari lokasi baru.']]},
            {kind:'p',text:'Cuplikan Task Manager v0.2.7 menunjukkan host sebesar 0.2 MB dan CPU dibulatkan 0%, tanpa bridge di dalam Explorer. Ini satu cuplikan, bukan anggaran memori tetap atau jaminan untuk sistem Windows lain.'}
          ]},
          {id:'questions',title:'Pertanyaan tentang taskbar',blocks:[
            {kind:'note',title:'Kenapa Blur atau Acrylic terlihat solid?',text:'Pastikan Settings > Personalization > Colors > Transparency effects menyala dan Battery saver tidak menonaktifkan efek transparansi. Saat efek transparansi Windows mati, XAML AcrylicBrush fallback ke warna solid; Transparent background tetap berfungsi tanpa pengaturan ini.'},
            {kind:'note',title:'Kenapa taskbar belum transparan pada mode Transparent?',text:'Tutup alat taskbar lain dan cek apakah Pause transparency atau Solid on maximized window sedang aktif (atau pembaruan Windows mengubah taskbar). Panduan menjelaskan log startup dan perintah --diagnose.'},
            {kind:'note',title:'Apa yang terjadi saat keluar atau upgrade?',text:'Exit memulihkan tampilan tersimpan dan brush BackgroundFill XAML asli. Pemasang MSI otomatis menutup aplikasi yang sedang berjalan sebelum InstallValidate sehingga upgrade tidak perlu tutup manual maupun restart Explorer.'}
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
        title: 'Ferric: Native Rust Music Player with Liquid Glass, Social & Spotify Sync | LivelyDesk',
        heading: 'Native Rust music player with Liquid Glass, Ferric Social & Spotify sync for Windows',
        description: 'Sign in and sync your Spotify library (Free & Premium) alongside local lossless music and YouTube Music with Ferric. Crystal Liquid Glass & custom photo backdrops, Ferric Social & Jam, Year in Sound Recap, 7 seasonal ambient effects, 10-band EQ, and synced lyrics.',
        intro: 'Ferric is a native Windows desktop music player built in Rust with DirectX 11 hardware UI, crystal achromatic Liquid Glass & custom photo backdrops, a pure-Rust dual-deck audio engine, and local SQLite storage. Sign in with Spotify (Free & Premium) or YouTube Music, join Ferric Social & Jam rooms, explore Year in Sound Recap, enjoy 7 seasonal ambient particle effects, and play local lossless folders without Electron.',
        boundary: 'Ferric is a desktop audio player and library controller. No copyrighted music files are bundled; local folders and optional YouTube Music, Spotify, or OpenSubsonic accounts belong to the user.',
        guideSection: 'ferric-install',
        sections: [
          {
            id: 'features',
            title: 'Liquid Glass, Ferric Social & Jam, Year in Sound, and audiophile DSP',
            blocks: [
              {
                kind: 'ul',
                items: [
                  'Two-way cloud sync & local playback: sign in directly with Spotify (Free or Premium, with silent token renewal) or YouTube Music to mirror Liked Songs, playlists, and habit-weighted Radio with strict studio track matching, connect OpenSubsonic/Navidrome, scan local lossless folders (FLAC/ALAC/Opus/MP3/WAV/AIFF) with normalized album/artist grouping, switch audio quality, and hot-switch WASAPI outputs live.',
                  'Crystal Liquid Glass, Custom Photo Backdrops & Seasonal FX: pure achromatic full-dome Liquid Glass refraction on DirectX 11, custom background photos with live zoom/pan/dim/blur framing, 7 native-VSync ambient particle effects (Snowfall, Sakura Petals, Autumn Maple, Shooting Stars, Fireflies, Gentle Rain, Soft Bokeh) with interactive UI ledge accumulation and cursor scatter, plus AMOLED Black, Native Acrylic, Obsidian Studio, and Warm Cream Light themes.',
                  'Ferric Social, Blend & Jam: public @handle profiles and Spotify social lookup, live Friend Activity (Listening Now) with 1-tap Play Along, DMs and group chats with Song Drops, Ferric Blend taste mixes, and synchronized Ferric Jam rooms.',
                  'Year in Sound (Annual Recap): cinematic multi-slide listening recap with Top Song Quiz, monthly listening charts, Sound Eras, Wrapped Club, Streaks, cross-device cloud / Connect / portable JSON history sync, and 1080x1920 PNG Recap Poster export.',
                  'High-precision dual-deck audio engine: 64-bit DirectForm1 parametric 10-band EQ with real-time curve plot, 256-tap Blackman-Harris sinc resampling, TPDF dither, stereo-linked peak limiting, opt-in ReplayGain, 24 AutoEq profiles, APO presets, 0-12 s Automix crossfade (Bass-Swap 140Hz / S-Curve Velvet / Equal-Power), and 0.75x-1.5x Playback Speed.',
                  'Synced Lyrics, 1080p Video & Ferric Connect E2EE: 4-stage lyrics waterfall (.lrc, embedded tags, LRCLIB, Lyrics.ovh) with offset controls, Fullscreen Synced Lyrics aurora stage, default 1080p music video clips, bidirectional queue/like sync & speaker handoff with Ferric Android over LAN or ChaCha20-Poly1305 E2EE relay (1-click TOFU X25519 Device Approval + QR pairing).',
                  'Windows 11 native polish & security: full SMTC integration (artwork, timeline, seekbar), taskbar thumbnail media buttons, iGPU-first DX11 policy, DPAPI-encrypted credentials, and clean root-level MSI uninstall.'
                ]
              },
              {
                kind: 'p',
                text: 'Ferric is built in Rust with makepad-widgets (DX11 + DirectComposition), Symphonia, pure-Rust Opus, Rubato, and SQLite. Optional Discord Rich Presence, Ferric Social, and Ferric Connect stay inactive unless you enable them.'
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
                  'Open Settings > Appearance to enable crystal Liquid Glass, pick a Custom Background Photo with zoom/pan/dim/blur framing, choose from 7 Seasonal Ambient Effects (Snowfall, Sakura, Rain, Bokeh, and more), or switch themes and UI zoom (Ctrl - / Ctrl + / Ctrl 0).',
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
        title: 'Ferric: Pemutar Musik Native Rust, Liquid Glass, Social & Sinkron Spotify | LivelyDesk',
        heading: 'Pemutar musik native Rust dengan Liquid Glass, Ferric Social & sinkron Spotify',
        description: 'Login dan sinkronkan library Spotify (Free & Premium) bersama koleksi lossless lokal dan YouTube Music di Ferric. Liquid Glass kristal & latar foto kustom, Ferric Social & Jam, Year in Sound Recap, 7 efek partikel musiman, EQ 10-band, dan lirik tersinkron.',
        intro: 'Ferric adalah pemutar musik desktop native Windows berbahan Rust dengan antarmuka DirectX 11, Liquid Glass akromatik & latar foto kustom, engine audio dual-deck murni Rust, serta penyimpanan SQLite lokal. Masuk dengan Spotify (Free & Premium) atau YouTube Music, ikuti Ferric Social & ruang Jam, jelajahi Year in Sound Recap, nikmati 7 efek partikel musiman, dan putar folder lossless lokal tanpa Electron.',
        boundary: 'Ferric adalah pemutar audio desktop dan pengelola pustaka. Tidak ada berkas musik berhak cipta yang disertakan; folder lokal serta akun YouTube Music, Spotify, atau OpenSubsonic opsional sepenuhnya milik pengguna.',
        guideSection: 'ferric-install',
        sections: [
          {
            id: 'features',
            title: 'Liquid Glass, Ferric Social & Jam, Year in Sound, dan DSP audiophile',
            blocks: [
              {
                kind: 'ul',
                items: [
                  'Sinkronisasi cloud dua arah & pemutaran lokal: login langsung dengan Spotify (Free atau Premium, lengkap dengan pembaruan token senyap) maupun YouTube Music untuk menyinkronkan Liked Songs, playlist, dan Radio berbobot kebiasaan dengan pencocokan trek studio ketat, hubungkan OpenSubsonic/Navidrome, pindai folder lossless lokal (FLAC/ALAC/Opus/MP3/WAV/AIFF) dengan pengelompokan album/artis ternormalisasi, ganti kualitas audio, serta hot-switch perangkat WASAPI secara langsung.',
                  'Liquid Glass Kristal, Latar Foto Kustom & Efek Musiman: refraksi Liquid Glass kubah penuh akromatik di DirectX 11, foto latar kustom dengan kontrol zoom/geser/dim/blur langsung, 7 efek partikel native-VSync (Snowfall, Sakura Petals, Autumn Maple, Shooting Stars, Fireflies, Gentle Rain, Soft Bokeh) dengan tumpukan interaktif di tepi UI dan sebaran kursor, plus tema AMOLED Black, Native Acrylic, Obsidian Studio, dan Warm Cream Light.',
                  'Ferric Social, Blend & Jam: profil @handle publik & pencarian sosial Spotify, Friend Activity real-time (Listening Now) dengan Play Along sekali klik, DM & grup chat dengan Song Drops, campuran selera Ferric Blend, dan ruang dengar bersama Ferric Jam.',
                  'Year in Sound (Recap Tahunan): kilas balik interaktif bergaya Wrapped dengan Top Song Quiz, grafik bulanan, Sound Eras, Wrapped Club, Streaks, sinkronisasi riwayat cloud / Connect / JSON portabel, serta ekspor Poster Recap PNG 1080x1920.',
                  'Engine audio presisi tinggi: EQ parametrik 10-band 64-bit DirectForm1 dengan kurva respons real-time, resampling sinc 256-tap Blackman-Harris, dither TPDF, peak limiter stereo, ReplayGain opt-in, 24 profil AutoEq, impor/ekspor APO, crossfade Automix 0-12 dtk (Bass-Swap 140Hz / S-Curve Velvet / Equal-Power), dan Playback Speed 0.75x-1.5x.',
                  'Lirik Tersinkron, Video 1080p & Ferric Connect E2EE: pencarian lirik 4 tahap (.lrc lokal, tag tertanam, LRCLIB, Lyrics.ovh) dengan geser waktu, Fullscreen Synced Lyrics berlatar aurora, klip video musik bawaan 1080p, sinkronisasi antrean/like & handoff speaker dua arah dengan Ferric Android via LAN atau relay ChaCha20-Poly1305 E2EE (TOFU X25519 1-klik + QR pairing).',
                  'Integrasi native Windows 11 & keamanan: dukungan penuh SMTC (sampul, timeline, seekbar), tombol media thumbnail taskbar, kebijakan DX11 prioritas iGPU, kredensial terenkripsi DPAPI, serta uninstall MSI bersih hingga ke akar.'
                ]
              },
              {
                kind: 'p',
                text: 'Ferric dibuat dengan Rust, makepad-widgets (DX11 + DirectComposition), Symphonia, Opus murni Rust, Rubato, dan SQLite. Discord Rich Presence, Ferric Social, dan Ferric Connect hanya aktif jika Anda menyalakannya.'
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
                  'Buka Settings > Appearance untuk mengaktifkan Liquid Glass kristal, memasang Foto Latar Kustom dengan kontrol zoom/pan/dim/blur, memilih 7 Efek Partikel Musiman (Snowfall, Sakura, Rain, Bokeh, dll.), atau mengganti tema dan zoom UI (Ctrl - / Ctrl + / Ctrl 0).',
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
        title: 'Ferric Android: Crystal Liquid Glass, Social, 3D Share Studio & Rust Oboe | LivelyDesk',
        heading: 'Native Rust Oboe, Crystal Liquid Glass, Social & 3D Share Studio for Android',
        description: 'Android 9+ music player in Jetpack Compose with iOS 26-style Liquid Glass & custom photo backdrops, Ferric Social & Jam, Year in Sound Recap, 7 seasonal particle effects, 3D Share Studio, 64-bit Oboe audio, and TOFU Connect.',
        intro: 'Ferric Android pairs a 120 FPS Jetpack Compose interface, full-dome AGSL Liquid Glass optics, custom photo backdrops, and 7 seasonal ambient effects with the shared 64-bit pure-Rust audio engine outputting over Google Oboe (AAudio / OpenSL ES) and Media3. Sync Spotify (Free & Premium), YouTube Music, or OpenSubsonic, join Ferric Social & Jam, view Year in Sound Recap, export 3D tilted lyric videos & posters in Share Studio, and update APKs directly in-app.',
        boundary: 'Ferric Android is a client music player and library manager for Android 9+ (API 28+). No copyrighted audio files are bundled; local storage folders and optional streaming accounts belong strictly to the user.',
        guideSection: 'ferric-android-install',
        sections: [
          {
            id: 'features',
            title: 'Crystal Liquid Glass, Ferric Social & Recap, 3D Share Studio & 64-bit Oboe',
            blocks: [
              {
                kind: 'ul',
                items: [
                  'Unified Music Discovery, Exact Matching & 1080p Video: browse YouTube Music Home/Search/Smart Radio with strict studio track matching and permanent HTTP 403 resilience, sign in with Spotify (Free & Premium, silent token renewal) or OpenSubsonic/Navidrome, switch between Audio and default 1080p Music Video, keep Queue history + Refresh Up Next, and download offline directly from the Full Player.',
                  'iOS 26-Style Crystal Liquid Glass, Custom Backdrops & Seasonal FX: 1:1 GPU pre-blur + zero-FBO AGSL full-dome refraction on Android 13+ (with automatic LegacyFrostBlur fallback on Android 9-12), custom background photos with live zoom/pan/dim/blur framing, and 7 steady 120 FPS ambient particle effects (Snowfall, Sakura Petals, Autumn Maple, Shooting Stars, Fireflies, Gentle Rain, Soft Bokeh) with ledge accumulation and tap scatter.',
                  'Ferric Social, Blend, Jam & Year in Sound Recap: public @handle profiles, live Friend Activity (Listening Now) with 1-tap Play Along, DMs & group chats with Song Drops, Ferric Blend taste mixes, synchronized Ferric Jam rooms, and the interactive Year in Sound Annual Recap (Top Song Quiz, monthly charts, Sound Eras, Wrapped Club, Streaks, and 1080x1920 PNG Recap Poster export).',
                  '3D Share Studio (Photo, Video MP4 & 3D Poster Studio): 3D horizontal/vertical perspective card tilt with pixel-accurate RenderNode Liquid Glass preview-to-export parity, 65%-105% Card Size, 10s-60s H.264/AAC .mp4 lyric clips (9:16 & 1:1 with live audio preview & 64-bar scrubber), 8 responsive multi-card Poster templates (1-5 cards), upgraded multi-stage ML Kit Behind-Subject depth layering, and 9 editorial frame overlays.',
                  '64-Bit Pure-Rust Oboe Engine (ferric_mobile_ffi) & Studio Equalizer: 64-bit DirectForm1 parametric 10-band EQ with real-time curve plot, 256-tap Blackman-Harris sinc resampling, smooth 0.75x-1.5x speed control, clean headset/Bluetooth unplug pause, TPDF dither, stereo-linked peak limiting, opt-in ReplayGain, and Oboe SampleRateConversionQuality::Best paired with AndroidX Media3.',
                  'TOFU X25519 Connect, In-App Updates & Reconfigurable Widgets: Connect On/Off toggle, 1-click Device Approval, camera-permission-free Google Code Scanner QR pairing + ferric://pair deep-links, direct in-app SHA-256 APK updates, and 3 reconfigurable Home Screen widgets (Ferric Strip 4x1, Ferric Cover 2x2, Ferric Glass 4x2 in Glass / Clear glass / Dark / Light / Cover colour) with persistent last-played continuity and Android Keystore AES-256-GCM.'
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
                  `Open the latest ${releaseManifest.FerricAndroid.tag} unified Ferric release and pick ${releaseManifest.FerricAndroid.installerName} (${releaseManifest.FerricAndroid.installerSizeMb}) for modern 64-bit Android phones (Android 9+ / API 28+), or ${releaseManifest.FerricAndroid.portableName} (${releaseManifest.FerricAndroid.portableSizeMb}) if your device needs armeabi-v7a, x86_64, or x86.`,
                  'Compare your downloaded APK SHA-256 checksum against SHA256SUMS.txt on the release page (future releases can also update and verify SHA-256 right inside Ferric About).',
                  'Open the APK on your phone, approve installation from your browser/file manager if prompted, and grant Notification + Audio access (Scoped Storage via MediaStore or Folder picker). Note: upgrading from debug builds requires uninstalling the debug app once before installing a release-signed APK.',
                  'Open the You Hub tab to sign in and sync Spotify or YouTube Music, explore Ferric Social, Year in Sound Recap, Studio Equalizer, or Theme Studio (with custom photo backdrops & seasonal FX), use Share from any playing track for 3D Photo/Video/Poster export, or pair Ferric Connect via QR code.',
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
                  ['Minimum / Target OS', 'Android 9.0 (API 28) minimum; compiled against SDK 36, targeting Android 15 (targetSdk 35). Full-dome AGSL Liquid Glass optics active on Android 13+; LegacyFrostBlur on Android 9-12.'],
                  ['arm64-v8a APK', `${releaseManifest.FerricAndroid.installerName} (${releaseManifest.FerricAndroid.installerSizeMb}; verify digest against SHA256SUMS.txt). Recommended for modern 64-bit phones.`],
                  ['Universal APK', `${releaseManifest.FerricAndroid.portableName} (${releaseManifest.FerricAndroid.portableSizeMb}; verify digest against SHA256SUMS.txt). Bundles arm64-v8a, armeabi-v7a, x86_64, and x86.`],
                  ['16 KB Page Size', 'libferric_mobile_ffi.so verified 16 KB ELF aligned for Android 15+ devices across arm64-v8a, armeabi-v7a, x86_64, and x86.'],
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
        title: 'Ferric Android: Liquid Glass Kristal, Social, Share Studio 3D & Rust Oboe | LivelyDesk',
        heading: 'Pemutar musik Android dengan Liquid Glass Kristal, Social & Share Studio 3D',
        description: 'Aplikasi Android 9+ berantarmuka Jetpack Compose Liquid Glass bergaya iOS 26 & latar foto kustom, Ferric Social & Jam, Year in Sound Recap, 7 efek partikel musiman, Share Studio 3D, core Oboe 64-bit, dan TOFU Connect.',
        intro: 'Ferric Android memadukan antarmuka Jetpack Compose 120 FPS, efek optik AGSL Liquid Glass kubah penuh, latar foto kustom, dan 7 efek partikel musiman di atas core audio 64-bit murni Rust via Google Oboe (AAudio / OpenSL ES) dan Media3. Sinkronkan Spotify (Free & Premium), YouTube Music, atau OpenSubsonic, ikuti Ferric Social & Jam, buka Year in Sound Recap, ekspor klip & poster 3D di Share Studio, serta perbarui APK langsung di dalam aplikasi.',
        boundary: 'Ferric Android adalah pemutar musik dan pengelola pustaka untuk Android 9+ (API 28+). Tidak ada berkas musik berhak cipta yang disertakan; folder lokal serta akun streaming opsional sepenuhnya milik pengguna.',
        guideSection: 'ferric-android-install',
        sections: [
          {
            id: 'features',
            title: 'Liquid Glass Kristal, Ferric Social & Recap, Share Studio 3D & core Oboe 64-bit',
            blocks: [
              {
                kind: 'ul',
                items: [
                  'Eksplorasi Terpadu, Pencocokan Ketat & Video 1080p: jelajahi YouTube Music Home/Search/Smart Radio dengan pencocokan trek studio ketat dan perbaikan permanen HTTP 403, masuk Spotify (Free & Premium, pembaruan token senyap) atau OpenSubsonic/Navidrome, beralih cepat antara Audio dan Video Musik bawaan 1080p, simpan riwayat Queue + Refresh Up Next, dan unduh offline langsung dari Full Player.',
                  'Liquid Glass Kristal, Latar Foto Kustom & Efek Musiman: pre-blur GPU 1:1 + shader AGSL zero-FBO kubah penuh di Android 13+ (fallback LegacyFrostBlur halus di Android 9-12), foto latar kustom dengan kontrol zoom/pan/dim/blur langsung, serta 7 efek partikel 120 FPS (Snowfall, Sakura Petals, Autumn Maple, Shooting Stars, Fireflies, Gentle Rain, Soft Bokeh) dengan tumpukan di tepi UI dan sebaran sentuhan.',
                  'Ferric Social, Blend, Jam & Year in Sound Recap: profil @handle publik, Friend Activity real-time (Listening Now) dengan Play Along 1-tap, DM & grup chat dengan Song Drops, Ferric Blend, ruang dengar sinkron Ferric Jam, dan kilas balik tahunan Year in Sound (Top Song Quiz, grafik bulanan, Sound Eras, Wrapped Club, Streaks, dan ekspor Poster Recap PNG 1080x1920).',
                  'Share Studio 3D (Photo, Video MP4 & Poster Studio 3D): kemiringan perspektif 3D horizontal/vertikal dengan kesamaan presisi RenderNode antara pratinjau Liquid Glass dan hasil ekspor, Card Size 65%-105%, video lirik H.264/AAC .mp4 10-60 dtk (9:16 & 1:1 dengan pratinjau audio & scrubber 64-bar), 8 templat Poster responsif (1-5 kartu), segmentasi Behind-Subject ML Kit bertahap, serta 9 frame overlay editorial.',
                  'Engine Oboe Sinc 64-Bit (ferric_mobile_ffi) & Studio Equalizer: EQ parametrik 10-band DirectForm1<f64> dengan kurva respons real-time, resampling sinc 256-tap Blackman-Harris, kontrol kecepatan 0.75x-1.5x bebas stutter, jeda bersih saat headset/Bluetooth dilepas, dither TPDF, peak limiter stereo, ReplayGain opt-in, dan Oboe::Best dengan AndroidX Media3.',
                  'TOFU X25519 Connect, Update In-App & Widget Terkonfigurasi: toggle Connect On/Off, TOFU Device Approval sekali klik, scan QR Google Code Scanner tanpa izin kamera + ferric://pair, update APK SHA-256 langsung di aplikasi, serta 3 widget layar utama yang dapat dikonfigurasi ulang (Ferric Strip 4x1, Ferric Cover 2x2, Ferric Glass 4x2 dengan tema Glass / Clear glass / Dark / Light / Cover colour), kontinuitas lagu terakhir, dan enkripsi Android Keystore AES-256-GCM.'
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
                  `Buka rilis terpadu terbaru ${releaseManifest.FerricAndroid.tag} dan pilih ${releaseManifest.FerricAndroid.installerName} (${releaseManifest.FerricAndroid.installerSizeMb}) untuk mayoritas ponsel Android 64-bit modern (minimal Android 9 / API 28+), atau ${releaseManifest.FerricAndroid.portableName} (${releaseManifest.FerricAndroid.portableSizeMb}) bila perangkat membutuhkan armeabi-v7a, x86_64, atau x86.`,
                  'Verifikasi hash SHA-256 APK yang Anda unduh terhadap SHA256SUMS.txt pada halaman rilis (mulai v0.1.4 pembaruan APK dapat diunduh & diverifikasi SHA-256 langsung dari menu About).',
                  'Buka berkas APK di ponsel, izinkan pemasangan aplikasi dari sumber browser/file manager jika diminta, lalu berikan izin Notifikasi serta akses Audio (Scoped Storage via MediaStore atau Folder picker). Catatan: upgrade dari build debug mengharuskan uninstall versi debug sekali sebelum memasang APK rilis bertanda tangan.',
                  'Buka tab You untuk login dan sinkronisasi Spotify atau YouTube Music, jelajahi Ferric Social, Year in Sound Recap, Studio Equalizer, atau Theme Studio (dengan foto latar kustom & efek musiman), akses Share dari lagu aktif untuk membuat Video MP4 / Poster 3D, atau pasangkan Ferric Connect via QR.',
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
                  ['OS Minimum / Target', 'Minimum Android 9.0 (API 28); dikompilasi dengan SDK 36, target Android 15 (targetSdk 35). Optik AGSL Liquid Glass kubah penuh aktif di Android 13+; LegacyFrostBlur di Android 9-12.'],
                  ['APK arm64-v8a', `${releaseManifest.FerricAndroid.installerName} (${releaseManifest.FerricAndroid.installerSizeMb}; verifikasi digest di SHA256SUMS.txt). Disarankan untuk mayoritas HP 64-bit.`],
                  ['APK Universal', `${releaseManifest.FerricAndroid.portableName} (${releaseManifest.FerricAndroid.portableSizeMb}; verifikasi digest di SHA256SUMS.txt). Memuat arm64-v8a, armeabi-v7a, x86_64, dan x86.`],
                  ['Page Alignment 16 KB', 'libferric_mobile_ffi.so terverifikasi selaras halaman ELF 16 KB untuk Android 15+ pada arm64-v8a, armeabi-v7a, x86_64, dan x86.'],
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
