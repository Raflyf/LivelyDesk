# Task Manager figure sources

The website uses [resource-use-orange.png](<resource-use-orange.png>), copied from the WallpaperLive author’s [figure](https://github.com/Raflyf/WallpaperLive/blob/cc468588a478b75997a7eb710fefff1bad2be4e1/assets/screenshots/resource-use-orange.png). Only the large metric annotations use Burnt Orange `#D9541E`. The full Task Manager photo band is pixel-identical to the retained v0.1.5 figure; measurements and capture-version attribution are unchanged. [Author source record](https://github.com/Raflyf/WallpaperLive/blob/cc468588a478b75997a7eb710fefff1bad2be4e1/assets/screenshots/SOURCES.md).

| Asset | SHA256 |
| --- | --- |
| Orange annotation figure | `03f5bc5e6280fc799e106af939a3d6edc9c6f9338e5758bba8b3f9e774e5f96d` |
| Retained original figure | `cd60990214fb034dbf28039684a9870b10fe9a9c15879739d0e156e017b795bc` |

These are v0.1.5 snapshots supplied on 8 November 2026: tray playback 20.3 MB / 0.5% CPU and auto-pause 4.5 MB / 0% CPU. Changing annotation color does not create a new benchmark or promote capture versions.

## TransparentBar v0.2.7 assets (27 November 2026)

Updated dark-mode desktop preview and Open Graph assets derived from TransparentBar `v0.2.7` ([desktop-preview.png](https://github.com/Raflyf/TransparentBar/blob/main/assets/desktop-preview.png), [resource-usage.png](https://github.com/Raflyf/TransparentBar/blob/main/assets/resource-usage.png) showing `0.2 MB` host memory, `0%` CPU, `0 MB/s` disk, `0 Mbps` network, excluding the Explorer bridge).

| Web asset | Source | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `opt/desktop-preview-1200-v3.webp` | `assets/desktop-preview.png` (`v0.2.7`) | 65.6 KB (1200x925) | `dd1e6ac01e3b203562c9de46af32c43bed05ec98959166134097346fe5075d31` |
| `opt/desktop-preview-640-v3.webp` | `assets/desktop-preview.png` (`v0.2.7`) | 23.5 KB (640x493) | `ad5c1920c2f365e1a3c709aa36b7cc006c3dbadce2fdc36b5ca089521acc0886` |
| `og-transparentbar-v2.jpg` | Composed OG card from `transparentbar.png` + cropped `desktop-preview.png` (`v0.2.7`) | 113.3 KB (1200x630) | `4ce53d8b8858fe7d93d5b08210c6d56bbfd650a67c4fd021b037780c04fd285c` |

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

## Ferric v0.1.1 assets (27 November 2026)

Ferric product showcase, interactive gallery WebPs, icon WebPs, and social preview assets derived from the native `v0.1.1` captures ([ferric-home-v0.1.1.png](https://github.com/Raflyf/Ferric/blob/main/assets/screenshots/ferric-home-v0.1.1.png), [ferric-lyrics-v0.1.1.png](https://github.com/Raflyf/Ferric/blob/main/assets/screenshots/ferric-lyrics-v0.1.1.png), [ferric-taskmgr-lyrics-v0.1.1.jpg](https://github.com/Raflyf/Ferric/blob/main/assets/screenshots/ferric-taskmgr-lyrics-v0.1.1.jpg), [ferric-taskmgr-tray-v0.1.1.jpg](https://github.com/Raflyf/Ferric/blob/main/assets/screenshots/ferric-taskmgr-tray-v0.1.1.jpg)) and frameless `v0.1.1` product icon ([ferric.png](https://github.com/Raflyf/Ferric/blob/main/assets/brand/ferric.png)).

| Web asset | Source | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `opt/ferric-home-1280-v3.webp` | `assets/screenshots/ferric-home-v0.1.1.png` | 77.4 KB (1024x558) | `1b698de5676d2871f605c76b6b871cf7fb88ca6512809563d44e7e0716725f04` |
| `opt/ferric-home-640-v3.webp` | `assets/screenshots/ferric-home-v0.1.1.png` | 38.3 KB (640x349) | `3cfb33b88d7b97b290486ccddf2f9f07b7209657afc6dbbb6d932cbbc28d1c4c` |
| `opt/ferric-lyrics-1280-v1.webp` | `assets/screenshots/ferric-lyrics-v0.1.1.png` | 29.7 KB (1024x558) | `a4b5dd3e9f805971eaf1251eeadfc197848353b4fd3af913eedefdbe0d6fc4b6` |
| `opt/ferric-lyrics-640-v1.webp` | `assets/screenshots/ferric-lyrics-v0.1.1.png` | 15.8 KB (640x349) | `298a355b1563d088ca0ecc44aa323516278fa3cbee36315e1268aa75478c8280` |
| `opt/ferric-taskmgr-lyrics-1280-v1.webp` | `assets/screenshots/ferric-taskmgr-lyrics-v0.1.1.jpg` | 46.0 KB (1024x555) | `ce853a78d373160e06369c2e7f2800eb5154be194cc742227e221e033a03467b` |
| `opt/ferric-taskmgr-lyrics-640-v1.webp` | `assets/screenshots/ferric-taskmgr-lyrics-v0.1.1.jpg` | 22.0 KB (640x347) | `c3508c1aee232be290d360ca5f6cbc45ab9db3a1f330d64f0efde886449591ff` |
| `opt/ferric-taskmgr-tray-1280-v1.webp` | `assets/screenshots/ferric-taskmgr-tray-v0.1.1.jpg` | 37.1 KB (1024x551) | `ce9ae4e1550e4ce4a89f594270fac083f533e5e1af1c0e79b90479bbfeeb08b7` |
| `opt/ferric-taskmgr-tray-640-v1.webp` | `assets/screenshots/ferric-taskmgr-tray-v0.1.1.jpg` | 18.4 KB (640x344) | `37f57f3c8398985f74bedc78cb6b84932103988b3d45339b694b277cd6b11ef7` |
| `og-ferric-v5.jpg` | Composed OG card from `ferric.png`, `ferric-home-v0.1.1.png`, and `ferric-lyrics-v0.1.1.png` | 141.0 KB (1200x630) | `97161d8f2a7ce5e3708ed21fab0b827aae70c266e17a3a09e1fd0bb028ccdc7b` |
| `../icons/ferric-128-v2.webp` | `assets/brand/ferric.png` (`v0.1.1`) | 6.9 KB (128x128) | `33c1fdce0c2acd3b0bb458fa84ed078e238c456e4b1f7c88d922a0d18ceb1640` |
| `../icons/ferric-256-v2.webp` | `assets/brand/ferric.png` (`v0.1.1`) | 17.0 KB (256x256) | `888609129bcab8f2c9abdf6cf5550916703f82da7dc8a2cc2afedf197772b62a` |

## Ferric Android `android-v0.1.1` assets (29 November 2026)

Android product showcase WebPs and Open Graph card composed from unmodified official device screenshots (`android-home-v0.1.1.jpg`, `android-player-v0.1.1.jpg`, `android-share-studio-v0.1.1.jpg`, `android-you-v0.1.1.jpg`) in [Raflyf/Ferric](https://github.com/Raflyf/Ferric/tree/main/assets/screenshots).

| Web asset | Source | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `opt/ferric-android-overview-1280-v2.webp` | 3-screen showcase composite (`Home` + `Full Player` + `Share Studio`) | 88.3 KB (1280x720) | `f8954486b5439c53935d08de2597c934f4afd5d2d48709320cb5c65ba9311e15` |
| `opt/ferric-android-overview-640-v2.webp` | 3-screen showcase composite | 34.7 KB (640x360) | `df741430b51dcd0ba08eb47a9492499fdc514f24b00ba426259c787ba6691b00` |
| `opt/ferric-android-home-1280-v2.webp` | `assets/screenshots/android-home-v0.1.1.jpg` | 69.8 KB (1280x720) | `447013c40757e9b7b96458f37feb662b28b7eb3f7e8b7d54658adcfc0fd4a89f` |
| `opt/ferric-android-home-640-v2.webp` | `assets/screenshots/android-home-v0.1.1.jpg` | 25.3 KB (640x360) | `b480e581e21c25fb8e640db7238f80ab9a526bbd22679a6ea71ba05a94f26e07` |
| `opt/ferric-android-share-1280-v2.webp` | `assets/screenshots/android-share-studio-v0.1.1.jpg` | 58.8 KB (1280x720) | `ff98c3da67709145205bf2e36595e44159abeb8989849e593bdded727e56c154` |
| `opt/ferric-android-share-640-v2.webp` | `assets/screenshots/android-share-studio-v0.1.1.jpg` | 22.1 KB (640x360) | `6688bbb23b465d31c19300bf447bfbfd66fdf9c6766d7d4adb9abd75fa3b1845` |
| `opt/ferric-android-you-1280-v2.webp` | `assets/screenshots/android-you-v0.1.1.jpg` | 59.4 KB (1280x720) | `f49af4edb7880712e6cf96d515557877c8bbecce2a9a9f3d023b08bfa5dcb32a` |
| `opt/ferric-android-you-640-v2.webp` | `assets/screenshots/android-you-v0.1.1.jpg` | 21.5 KB (640x360) | `5ffc9f7e0f2533fed013691e32a31c812c603c286101a273fb72d2ed1e197116` |
| `og-ferric-android-v2.jpg` | Composed OG card from `ferric.png`, `android-home-v0.1.1.jpg`, and `android-share-studio-v0.1.1.jpg` | 153.6 KB (1200x630) | `c594a863c8319ac079f93bc5c83087d33a0292844baee26929ed3ab567670ec1` |

## Suite Open Graph banner (29 November 2026)

| Web asset | Source | Size / Resolution | SHA256 |
| --- | --- | --- | --- |
| `og-livelydesk-v6.jpg` | Composed 4-app suite OG card covering `WallpaperLive v0.2.6`, `TransparentBar v0.2.7`, `Ferric Desktop v0.1.3`, and `Ferric Android android-v0.1.1` | 167.6 KB (1200x630) | `ffdc08e63960d04ddc8c42bf0b8470086b3bce6d57dbf757f94de0c5664ccd32` |
