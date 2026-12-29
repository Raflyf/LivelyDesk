# Task Manager figure sources

The website uses [resource-use-orange.png](<resource-use-orange.png>), copied from the WallpaperLive author’s [figure](https://github.com/Raflyf/WallpaperLive/blob/cc468588a478b75997a7eb710fefff1bad2be4e1/assets/screenshots/resource-use-orange.png). Only the large metric annotations use Burnt Orange `#D9541E`. The full Task Manager photo band is pixel-identical to the retained v0.1.5 figure; measurements and capture-version attribution are unchanged. [Author source record](https://github.com/Raflyf/WallpaperLive/blob/cc468588a478b75997a7eb710fefff1bad2be4e1/assets/screenshots/SOURCES.md).

| Asset | SHA256 |
| --- | --- |
| Orange annotation figure | `03f5bc5e6280fc799e106af939a3d6edc9c6f9338e5758bba8b3f9e774e5f96d` |
| Retained original figure | `cd60990214fb034dbf28039684a9870b10fe9a9c15879739d0e156e017b795bc` |

These are v0.1.5 snapshots supplied on 8 November 2026: tray playback 20.3 MB / 0.5% CPU and auto-pause 4.5 MB / 0% CPU. Changing annotation color does not create a new benchmark or promote capture versions.

## TransparentBar v0.2.7 / v0.3.0 assets (27 November 2026; OG refreshed 29 December 2026)

Updated dark-mode desktop preview and Open Graph assets derived from TransparentBar's unmodified desktop capture ([desktop-preview.png](https://github.com/Raflyf/TransparentBar/blob/main/assets/desktop-preview.png), [resource-usage.png](https://github.com/Raflyf/TransparentBar/blob/main/assets/resource-usage.png) showing `0.2 MB` host memory, `0%` CPU, `0 MB/s` disk, `0 Mbps` network, excluding the Explorer bridge). `og-transparentbar-v3.jpg` updates the OG summary copy for `v0.3.0` Clear, Blur, and Acrylic modes while keeping the clean cropped desktop screenshot.

| Web asset | Source | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `opt/desktop-preview-1200-v3.webp` | `assets/desktop-preview.png` (`v0.2.7`) | 65.6 KB (1200x925) | `dd1e6ac01e3b203562c9de46af32c43bed05ec98959166134097346fe5075d31` |
| `opt/desktop-preview-640-v3.webp` | `assets/desktop-preview.png` (`v0.2.7`) | 23.5 KB (640x493) | `ad5c1920c2f365e1a3c709aa36b7cc006c3dbadce2fdc36b5ca089521acc0886` |
| `og-transparentbar-v3.jpg` | Composed OG card from `transparentbar.png` + cropped inner desktop screenshot from `desktop-preview.png` (`v0.3.0` copy) | 101.6 KB (1200x630) | `6fca20ce1387de9edca23c9cfbffc5c5ab1d708298345260877d3de6f9e1de42` |

## WallpaperLive v0.2.5 / v0.2.4 showcase assets (21 November 2026)

All newly added WallpaperLive showcase captures on the website are served exclusively in WebP (`opt/showcase-*-{640,1280}-v2.webp`) and lightweight WebM + faststart MP4 (`public/video/wallpaperlive-showcase-v0.2.5.{webm,mp4}`), converted directly from the author's 21 November 2026 captures without altering displayed desktop pixels or Task Manager readouts.

| Web asset | Source capture | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `opt/showcase-library-1280-v2.webp` / `640` | `library showcase.png` (v0.2.4 UI, 14:15) | 62.7 KB / 24.9 KB (1280x720 / 640x360) | `f607a59264cef8bc23ee11966761b3a1fe36dfc7957c35e8c060dfefe3c9ffb6` / `d0c273d3f40b5c3e0306ace6801f60d024ea33c66d0b62d54c149d69fb13d692` |
| `opt/showcase-clock-1280-v2.webp` / `640` | `clock showcase.png` (v0.2.4 UI, 14:15) | 49.2 KB / 20.1 KB (1280x720 / 640x360) | `b8fd3a9b6e05decc708fb1b8e951f980348f49adb6cb1fe2b58b7b948c30448a` / `146dce3191d45a1efe5bacd4ad87c3a70c574ea2c8097b4052592510526d5347` |
| `opt/showcase-settings-1280-v2.webp` / `640` | `setting showcase.png` (v0.2.4 UI, 14:15) | 53.5 KB / 21.0 KB (1280x720 / 640x360) | `d2ab962bb244a93f7e89e1d0a0a0c3bfbc45f1f73b34e9d6622d759be5e6f1dc` / `d2b2095dc21b6dd9d710c852d4fd424e082963b7c865769cb5cba5077319eb67` |
| `opt/showcase-during-cache-1280-v2.webp` / `640` | `during cache.png` (v0.2.5, 449.8 MB / 12.8% CPU, 14:44:35) | 101.7 KB / 35.5 KB (1280x720 / 640x360) | `578990387d58bdd9acbe81af67ae62bc0380c5a244f2e9a754f7d93733c5b18f` / `884704b88804211c47d8b4a04efe168b5a8a6c44648796a7082118623e67c159` |
| `opt/showcase-after-cache-1280-v2.webp` / `640` | `after cache.png` (v0.2.5, 35.4 MB / 1.8% CPU, 14:44:51) | 100.6 KB / 35.4 KB (1280x720 / 640x360) | `aacdbe53a9f5397540771f7ead8ac33ff8a42b1e43cc790b030d95c73e221223` / `f5cd7ebd3053f3df0eaae1c3af550537477439cc327d4088b76f97103a723c93` |
| `opt/showcase-open-panel-1280-v2.webp` / `640` | `other wallpaper live usage in open panel.png` (v0.2.4, 46.0 MB / 1.8% CPU, 14:14) | 85.7 KB / 30.1 KB (1280x720 / 640x360) | `d80b4f5a9c9624715b1a3ba5313f1595cc472aa456cf901ed4c4664e501af02b` / `b3ad4b79734a7762c39d92bf3e5cf7d4fc9c864c1e5b32a4ee199922484e6d42` |
| `opt/showcase-closed-panel-1280-v2.webp` / `640` | `wallpaper live usage in closed panel.png` (v0.2.4, 24.3 MB / 1.5% CPU, 14:13) | 59.9 KB / 22.5 KB (1280x720 / 640x360) | `b475a606e2d633f51138b8dfb571fafbf83638eb1299c531bf79f67091397e3d` / `4bf49a00085ca3d4ef6063561e411ecceb37e6ea473372780025e67f922354d0` |
| `opt/showcase-paused-1280-v2.webp` / `640` | `paused.png` (v0.2.5, 2.1 MB / 0% CPU, 14:45) | 80.8 KB / 29.0 KB (1280x720 / 640x360) | `a81af1ee4ee0097a522ae8c69571f5f62114494f300c9c660c5133e21f854882` / `6509115b05f43042fc4da1089f2c1145aff96e779b79398bb653045da0a46d0d` |
| `opt/showcase-video-poster-1280-v2.webp` / `640` | Frame 1 of `wallpaperlive-showcase-v0.2.5.mp4` | 63.6 KB / 26.8 KB (1280x720 / 640x360) | `fb3dd9e3657271885a838d12e494ca1521f58031989ba1fed3a1bd917213a31a` / `15c113cc5d398769e4328fd4261da9bf68c72bd844d7e6dffc6781eb0925efde` |
| `../video/wallpaperlive-showcase-v0.2.5-v2.webm` | Trimmed 34s VP9 + stereo Opus 64k WebM from `video wallpaperlive.mp4` (v0.2.5) | 3.56 MB (1280x720, 24fps) | `21b1f835b80564ba609d59fe4cd7f6ccffe2aa167be88c11aa7fdba0420ea0f1` |
| `../video/wallpaperlive-showcase-v0.2.5-v2.mp4` | Trimmed 34s H.264 + stereo AAC 96k faststart MP4 from `video wallpaperlive.mp4` (v0.2.5) | 4.11 MB (1280x720, 24fps) | `30fb96e24c634e7469b4ae88e3af3043ca3c2a0839e2d8ef9dfa423603aa9196` |

## Ferric v0.1.5 desktop showcase & retained v0.1.1 Task Manager assets (29 December 2026)

Ferric Desktop primary workspace (`ferric-home-*-v4.webp`), Fullscreen Synced Lyrics (`ferric-lyrics-*-v2.webp`), and Open Graph card (`og-ferric-v6.jpg`) are derived from the author's unmodified `v0.1.5` Windows captures (custom photo backdrop, achromatic Liquid Glass, Snowfall FX, Recap/Social, and Fullscreen Synced Lyrics with signal path telemetry). Task Manager resource captures (`ferric-taskmgr-lyrics-*-v1.webp`, `ferric-taskmgr-tray-*-v1.webp`) retain the unmodified `v0.1.1` observations ([ferric-taskmgr-lyrics-v0.1.1.jpg](https://github.com/Raflyf/Ferric/blob/main/assets/screenshots/ferric-taskmgr-lyrics-v0.1.1.jpg), [ferric-taskmgr-tray-v0.1.1.jpg](https://github.com/Raflyf/Ferric/blob/main/assets/screenshots/ferric-taskmgr-tray-v0.1.1.jpg)), alongside the frameless product icon ([ferric.png](https://github.com/Raflyf/Ferric/blob/main/assets/brand/ferric.png)).

| Web asset | Source | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `opt/ferric-home-1280-v4.webp` | Author `v0.1.5` desktop workspace capture (Liquid Glass, custom backdrop, Snowfall FX, Lyrics sidebar) | 171.0 KB (1280x696) | `6023afe8b981948506f416a4e02c163a39df17a380aa64d1418729cba20d2cf2` |
| `opt/ferric-home-640-v4.webp` | Author `v0.1.5` desktop workspace capture | 59.9 KB (640x348) | `231a0bde9b5139582d92173a9133fd7ef611c4e11126d974bab86175422be732` |
| `opt/ferric-lyrics-1280-v2.webp` | Author `v0.1.5` Fullscreen Synced Lyrics capture (Snowfall FX, signal path, waveform visualizer) | 38.7 KB (1280x698) | `ba4190ff75506df2933e1bbdf609ed480d6123b51a8e01d01469cf23cea85b36` |
| `opt/ferric-lyrics-640-v2.webp` | Author `v0.1.5` Fullscreen Synced Lyrics capture | 15.1 KB (640x349) | `f75ca9eaacc5497e341d37e825ce59a5a35d9009188317467d9a4db789d488dc` |
| `opt/ferric-taskmgr-lyrics-1280-v1.webp` | `assets/screenshots/ferric-taskmgr-lyrics-v0.1.1.jpg` | 46.0 KB (1024x555) | `ce853a78d373160e06369c2e7f2800eb5154be194cc742227e221e033a03467b` |
| `opt/ferric-taskmgr-lyrics-640-v1.webp` | `assets/screenshots/ferric-taskmgr-lyrics-v0.1.1.jpg` | 22.0 KB (640x347) | `c3508c1aee232be290d360ca5f6cbc45ab9db3a1f330d64f0efde886449591ff` |
| `opt/ferric-taskmgr-tray-1280-v1.webp` | `assets/screenshots/ferric-taskmgr-tray-v0.1.1.jpg` | 37.1 KB (1024x551) | `ce9ae4e1550e4ce4a89f594270fac083f533e5e1af1c0e79b90479bbfeeb08b7` |
| `opt/ferric-taskmgr-tray-640-v1.webp` | `assets/screenshots/ferric-taskmgr-tray-v0.1.1.jpg` | 18.4 KB (640x344) | `37f57f3c8398985f74bedc78cb6b84932103988b3d45339b694b277cd6b11ef7` |
| `og-ferric-v6.jpg` | Composed OG card from `ferric.png` + `v0.1.5` desktop workspace and Fullscreen Lyrics captures | 136.3 KB (1200x630) | `16a3ddb1ba3521ee12d9933ac55a2700f94dca45273f33aa259e45b12f224a42` |
| `../icons/ferric-128-v2.webp` | `assets/brand/ferric.png` (`v0.1.1`) | 6.9 KB (128x128) | `33c1fdce0c2acd3b0bb458fa84ed078e238c456e4b1f7c88d922a0d18ceb1640` |
| `../icons/ferric-256-v2.webp` | `assets/brand/ferric.png` (`v0.1.1`) | 17.0 KB (256x256) | `888609129bcab8f2c9abdf6cf5550916703f82da7dc8a2cc2afedf197772b62a` |

## Ferric Android `v0.1.5` assets (29 December 2026)

Android product showcase WebPs and Open Graph card composed from unmodified official `v0.1.5` device screenshots (`android-home-v0.1.5.jpg`, `android-player-v0.1.5.jpg`, `android-share-studio-v0.1.5.jpg`, `android-you-v0.1.5.jpg`) in [Raflyf/Ferric](https://github.com/Raflyf/Ferric/tree/main/assets/screenshots).

| Web asset | Source | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `opt/ferric-android-overview-1280-v4.webp` | 3-screen showcase composite (`Home` + `Player` + `Share Studio`, `v0.1.5`) | 85.0 KB (1280x720) | `3295e714c379172d39f917b82d6efc532edc5d3317af7583d208c32ed0573dee` |
| `opt/ferric-android-overview-640-v4.webp` | 3-screen showcase composite (`v0.1.5`) | 31.5 KB (640x360) | `cf06539d68cacaa73fa9faf222e98bd80c8e6238565c127490b46339b2020063` |
| `opt/ferric-android-home-1280-v4.webp` | `assets/screenshots/android-home-v0.1.5.jpg` | 76.5 KB (1280x720) | `2e277656ec7fc5db396f0489caebbd4aceec65500578074844b7a56f0513c362` |
| `opt/ferric-android-home-640-v4.webp` | `assets/screenshots/android-home-v0.1.5.jpg` | 27.7 KB (640x360) | `f310c66ff3bb0096da5d3e3d307124a53f94b687a4c1be8010594d9c5d264f06` |
| `opt/ferric-android-share-1280-v4.webp` | `assets/screenshots/android-share-studio-v0.1.5.jpg` | 58.0 KB (1280x720) | `77514e19896d859a189a4475611e8133d952f35750a1cea88a2655b5472a5c5d` |
| `opt/ferric-android-share-640-v4.webp` | `assets/screenshots/android-share-studio-v0.1.5.jpg` | 22.6 KB (640x360) | `b28960acbbe9cf61fad9e0beeef2083260220a4d3720231e0c1fe7becb13f77e` |
| `opt/ferric-android-you-1280-v4.webp` | `assets/screenshots/android-you-v0.1.5.jpg` | 68.1 KB (1280x720) | `4cc1004b43e85d5aafa997b12d66a61edb4fe5b10a83054f9b7339616c2033b9` |
| `opt/ferric-android-you-640-v4.webp` | `assets/screenshots/android-you-v0.1.5.jpg` | 24.7 KB (640x360) | `fd28ea49c73ca21b9f237951dbda5ba6ded7d574ba231bbf9100ff96c949f5dc` |
| `og-ferric-android-v4.jpg` | Composed OG card from `ferric.png`, `android-home-v0.1.5.jpg`, and `android-share-studio-v0.1.5.jpg` | 136.1 KB (1200x630) | `1dfc2f954543edaf3c061bd97d4f6cda4467cae225138939c3a7ed9eae3c865b` |

## Suite Open Graph banner (29 December 2026)

| Web asset | Source | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `og-livelydesk-v8.jpg` | Composed 4-app suite OG card covering `WallpaperLive v0.2.8`, `TransparentBar v0.3.0`, and `Ferric v0.1.5` (Windows Desktop + Android) | 154.5 KB (1200x630) | `e9f9801c4d616bfebccd291e1a3fca1fd4af934df48d0822941ea6aca4575a80` |
