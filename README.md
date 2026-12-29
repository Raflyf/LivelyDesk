<p align="center">
  <img src="public/favicon.svg" alt="LivelyDesk" width="88" height="88">
</p>

<h1 align="center">LivelyDesk</h1>
<p align="center">
  <strong>Native Rust apps across Windows and Android: live wallpapers, transparent taskbars, and Hi-Fi audio.</strong><br>
  Official interactive showcase and documentation for <a href="https://github.com/Raflyf/WallpaperLive">WallpaperLive</a>, <a href="https://github.com/Raflyf/TransparentBar">TransparentBar</a>, <a href="https://github.com/Raflyf/Ferric">Ferric</a>, and <a href="https://github.com/Raflyf/Ferric/tree/main/apps/ferric-android">Ferric Android</a>.
</p>

<p align="center">
  <a href="https://github.com/Raflyf/LivelyDesk/actions"><img src="https://img.shields.io/badge/Vercel-Production%20Ready-111111?style=flat&logo=vercel" alt="Vercel Ready"></a>
  <a href="https://github.com/Raflyf/WallpaperLive"><img src="https://img.shields.io/github/v/release/Raflyf/WallpaperLive?color=D9541E" alt="WallpaperLive"></a>
  <a href="https://github.com/Raflyf/TransparentBar"><img src="https://img.shields.io/github/v/release/Raflyf/TransparentBar?color=111111" alt="TransparentBar"></a>
  <a href="https://github.com/Raflyf/Ferric"><img src="https://img.shields.io/github/v/release/Raflyf/Ferric?color=E86A2C" alt="Ferric"></a>
  <a href="https://yapp.ink/raflyf"><img src="https://img.shields.io/badge/Support-Yapp.ink-ff4b4b?style=flat&logo=ko-fi" alt="Yapp.ink"></a>
  <a href="https://saweria.co/BuyMatcha"><img src="https://img.shields.io/badge/Support-Saweria-faae2b?style=flat" alt="Saweria"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/Raflyf/LivelyDesk?color=586575" alt="LivelyDesk MIT license"></a>
</p>

<p align="center">
  <a href="#product-showcase">Showcase</a> ·
  <a href="#real-world-task-manager-data">Real Test Data</a> ·
  <a href="#features">Features</a> ·
  <a href="#design-identity">Design Identity</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#deploy-to-vercel">Vercel Deploy</a> ·
  <a href="#code-signing-policy">Code signing policy</a> ·
  <a href="#privacy-policy">Privacy policy</a> ·
  <a href="#support">Support</a>
</p>

---

## Overview

**LivelyDesk** is the official unified web portal for four native Rust applications across Windows and Android created by [@Raflyf](https://github.com/Raflyf):

1. **[WallpaperLive](https://github.com/Raflyf/WallpaperLive):** Native Windows live wallpaper engine (`v0.2.8`). Plays local videos, GIFs, and still images (zero idle GPU wakeups, zero-spawn image cache skip) with hardware-accelerated D3D11 decoding via native `libmpv`, GPU-accelerated 4K SDR caching (`NVENC` / `AMF` / `QSV` + `libx264` CPU fallback), default `All displays` auto-extend across connected monitors/projectors, per-display Library badges, multi-file import + `Delete` shortcut, auto-synced folders with tracked exclusions, Volume % (`15%-100%`), Slideshow timer, Battery Saver pause, Smoked Ink Black Acrylic UI, an optional Desktop Day Clock widget, and live `Open TransparentBar` Named Pipe control in Settings. Playback auto-pauses per display for maximized or fullscreen apps.
2. **[TransparentBar](https://github.com/Raflyf/TransparentBar):** Native Rust taskbar customization (`v0.3.0`) with legacy Windows 10 and Windows 11 XAML taskbar support, Clear / pure untinted Blur / theme-tinted Acrylic (`20%-80%` opacity) backgrounds, per-monitor `Solid on maximized window` across Extend and Mirror/Duplicate display changes, `Pause transparency`, hover descriptions on every tray item, per-monitor maximized-window connector up to `8192 px` wide, two-choice in-tray MSI updater, secured per-user Dynamic Menu Named Pipe IPC (`\\.\pipe\Raflyf.TransparentBar.Menu.v1`), startup at sign-in (off by default), and optional `yapp.ink` support link. Distributed as a per-user WiX `.msi` installer (auto-closing before `InstallValidate`) and portable `.zip` with build-specific bridge DLLs.
3. **[Ferric](https://github.com/Raflyf/Ferric):** Native Rust desktop Hi-Fi music player (`v0.1.5`) with a DirectX 11 UI (`makepad-widgets`), iOS 26-style crystal achromatic Liquid Glass & custom photo backdrops, 7 native-VSync Seasonal Ambient Effects (`Snowfall`, `Sakura Petals`, `Autumn Maple`, `Shooting Stars`, `Fireflies`, `Gentle Rain`, `Soft Bokeh`), two-way Spotify (Free & Premium, silent token renewal) and YouTube Music sync, **Ferric Social, Blend & Jam**, **Year in Sound Annual Recap** (`1080x1920` PNG Poster), 64-bit `DirectForm1<f64>` 10-band parametric EQ, 256-tap Blackman-Harris sinc resampling with TPDF dither, 24 AutoEq profiles, local lossless folders + OpenSubsonic/Navidrome, live WASAPI output hot-switch, default `1080p` Music Video playback, TOFU X25519 Ferric Connect with `Trusted Devices`, DPAPI-encrypted credentials, and per-user MSI/portable releases (`7.8 MB` / `9.6 MB`).
4. **[Ferric Android](https://github.com/Raflyf/Ferric/tree/main/apps/ferric-android):** Android 9+ (`API 28+`, `targetSdk 35`) companion player unified under `Raflyf/Ferric` `v*` releases (`v0.1.5`). Combines 120 FPS Jetpack Compose iOS 26-style full-dome AGSL Liquid Glass (1:1 GPU pre-blur + zero-FBO on Android 13+, `LegacyFrostBlur` fallback on Android 9-12), custom photo backdrops, and 7 seasonal particle effects with the shared 64-bit sinc pure-Rust Oboe (`AAudio` / `OpenSL ES`) engine and Media3 foreground sessions, **Ferric Social & Jam**, **Year in Sound Recap**, 3D Share Studio (3D card tilt with RenderNode Liquid Glass preview-to-export parity, `65%-105%` Card Size `Photo` PNG, `H.264/AAC MP4` lyric clips, 8 responsive multi-card Poster templates, multi-stage ML Kit *Behind Subject* + 9 editorial overlays), 1-click TOFU X25519 Connect + Google Code Scanner QR pairing, in-app SHA-256 APK updates, 3 reconfigurable Home Screen widgets (`Ferric Strip 4x1`, `Ferric Cover 2x2`, `Ferric Glass 4x2`), Android Keystore `AES-256-GCM`, 16 KB ELF page alignment, and official keystore-signed `arm64-v8a` / 4-ABI `universal` (`arm64-v8a`, `armeabi-v7a`, `x86_64`, `x86`) APKs (`18.0 MB` / `46.2 MB` decimal; `17.12 MiB` / `44.06 MiB`).

The website presents a live 1080p desktop demo video, native-app screenshots across all four apps, an interactive 4K GPU cache before/after scrubber, and observed resource-use measurements before download.

---

## Real-World Task Manager Data

Values below reproduce the upstream resource-use measurements recorded on the author's Windows 11 machine. They show observed snapshots on one Windows setup, not controlled benchmarks or fixed ceilings. Full asset provenance lives in [docs/assets-sources/images-SOURCES.md](<docs/assets-sources/images-SOURCES.md>).

### WallpaperLive (21 November 2026)

| State captured in Task Manager | Memory shown | CPU shown | Scope |
| :--- | ---: | ---: | :--- |
| 4K GPU cache preparation (`v0.2.5`, 14:44:35) | 449.8 MB | 12.8% | App plus background hardware cache worker during ~16 s 4K encode (`0.8 MB/s` disk) |
| Original 1080p playback, panel open (`v0.2.4`, 14:14) | 46.0 MB | 1.8% | Library 3x3 panel visible (`0 MB/s` disk, `0 Mbps` network) |
| Screen-sized cache ready, panel open (`v0.2.5`, 14:44:51) | 35.4 MB | 1.8% | Cached playback ~16 s after conversion with Library visible (`0 MB/s` disk) |
| Desktop live playback + Day Clock in tray (`v0.2.4`, 14:13) | 24.3 MB | 1.5% | Panel closed to tray (`0.2 MB/s` disk, `0 Mbps` network) |
| Paused / auto-paused (`v0.2.5`, 14:45) | 2.1 MB | 0% | Playback paused while occluded (`0 MB/s` disk, `0 Mbps` network) |

Continuous live playback video (`14:50-14:52`, `v0.2.5`) showed roughly `26-39 MB` RAM and `1.3-2.3%` CPU. See the upstream [WallpaperLive resource-use section](https://github.com/Raflyf/WallpaperLive#resource-use) and [screenshot source record](https://github.com/Raflyf/WallpaperLive/blob/main/assets/screenshots/SOURCES.md).

### TransparentBar (`v0.2.7` Host, 27 November 2026)

| Host process memory | CPU | Disk | Network |
| ---: | ---: | ---: | ---: |
| 0.2 MB | 0% | 0 MB/s | 0 Mbps |

Values follow the upstream [TransparentBar resource-use section](https://github.com/Raflyf/TransparentBar#resource-use). The row covers the host process only, **excluding the bridge loaded inside Explorer**. CPU is rounded; these are capture-time values, not a benchmark or upper limit.

### Ferric (`v0.1.1`, 27 November 2026)

| State | Memory (Task Manager / PrivWS) | CPU | Disk / GPU notes |
| :--- | ---: | ---: | :--- |
| UI open, idle (10 s after launch) | 6.0 MB | 0.0% | `0.0%` GPU, iGPU only (`0` dGPU DLLs loaded) |
| Active streaming playback, UI open | 49.0 MB | 0.3% | `0 MB/s` Disk, `0 Mbps` steady after buffer (`35.5 - 49.5 MB` across switches) |
| Fullscreen Synced Lyrics active | 51.6 MB | 2.8% | `0 MB/s` Disk, live ambient aurora shader + real-time visualizer on iGPU |
| Minimized to system tray, playing | 13.3 MB | 0.5% | `0.0%` GPU, working set trimmed automatically (`6.5 - 17.1 MB` across switches) |

Values reproduce the retained `v0.1.1` Task Manager captures from [Ferric](https://github.com/Raflyf/Ferric). Memory, CPU, and GPU depend on library size, display scaling, graphics driver, streaming codec, custom backdrops/seasonal FX, and whether Fullscreen Lyrics or video clips are active.

---

## Product Showcase

The homepage workbench exposes five focused interactive tabs covering all four native apps:

1. **Live Video:** Continuous 1080p WallpaperLive `v0.2.5` playback with Day Clock and Task Manager (`WebM` + faststart `MP4`).
2. **Library & Acrylic:** Smoked Ink Black Acrylic 3x3 Library UI.
3. **TransparentBar:** Dark-mode Windows 11 desktop preview (`v0.2.7` capture, `desktop-preview-1200-v3.webp`) paired with `v0.3.0` Clear, pure Blur & Acrylic (`20%-80%`) taskbar controls.
4. **Ferric:** DirectX 11 native Rust workspace (`v0.1.5`, `ferric-home-1280-v4.webp`) showing custom photo backdrop, achromatic Liquid Glass pills & cards, Snowfall ambient FX with player-bar accumulation, Recap & Social pills, synced Spotify playlists, Quick Picks, Recommended Stations, and live Lyrics sidebar.
5. **Ferric Android:** Android 9+ Jetpack Compose + iOS 26-style AGSL Liquid Glass 3-screen capture (`v0.1.5`, `ferric-android-overview-1280-v4.webp`) covering Home with custom backdrop & Snowfall FX, Full Player Audio/Video switcher, and 3D Share Studio (`H.264/AAC MP4` Lyric Video export & 8 Poster templates).

The Performance section pairs an interactive before/after 4K GPU cache comparison scrubber (`449.8 MB` vs `35.4 MB`) with separate per-application performance cards for WallpaperLive, Ferric (`v0.1.1` captures), and TransparentBar (`v0.2.7`, `0.2 MB` host). Additional multi-shot galleries live on `/wallpaperlive` (`Day Clock`, `Settings`, `Cache Ready`), `/ferric` (`Desktop & Liquid Glass`, `Fullscreen Lyrics (v0.1.5)`, `Lyrics Task Manager`, `Tray Playback`), and `/ferric-android` (`3-Screen Overview`, `Home & Liquid Glass`, `3D Share Studio (MP4 & Poster)`, `You Hub, Social & Recap`). See [image provenance](<docs/assets-sources/images-SOURCES.md>).

---

## Features

- **Interaction motion:** Repeat-on-entry scroll reveals for all content groups, desktop hover lifts, button press feedback, animated showcase captions, and smooth FAQ expansion. Under `prefers-reduced-motion: reduce`, reveal falls back to opacity-only without vertical translation or hover lift. The demo video pauses automatically when offscreen, hidden by another tab, or unfocused.
- **Smooth scrolling:** Lenis smooths wheel input and section navigation while keeping touch scrolling native. Its frame loop runs only during input/inertia and suspends when idle or hidden.
- **Light and dark themes:** Navbar switch keeps Cream `#F3EEE3`, Ink Black `#111111`, and Burnt Orange `#D9541E`. Dark is the default; an explicitly saved light theme is preserved when browser storage is available.
- **Official product icons:** Official WallpaperLive, TransparentBar, and Ferric icons are bundled unchanged in WebP (`128`/`256`) and PNG, keeping their original colors and proportions. See [icon sources](<docs/assets-sources/icons-SOURCES.md>).
- **Bilingual Support (ID / EN):** Indonesian and English have separate static URLs for Home, all four product pages, and the User Guide.
- **Shared & automated release metadata:** Hero badges, product page specs, `/doc` package filenames, and all four Download Hub cards share [release-manifest.json](<src/release-manifest.json>) kept fresh automatically by [sync-releases.mjs](<scripts/sync-releases.mjs>) (`prebuild` + scheduled [sync-releases.yml](<.github/workflows/sync-releases.yml>)), while runtime UI loads `/api/releases` (direct `api.github.com` fallback, `rel="nofollow"` on direct binary links) without touching `.msi`/`.zip`/`.apk` endpoints server-side.
- **Support options:** Separate [Yapp](https://yapp.ink/raflyf) and [Saweria](https://saweria.co/BuyMatcha) cards inside a shared frame supporting all four apps equally.

---

## Design Identity

The [LivelyDesk mark](<public/favicon.svg>) uses layered desktop panels, copper-colored edges, a wallpaper wave, and a translucent taskbar. Browser icons, header, and footer share the design. WallpaperLive, TransparentBar, and Ferric retain their own official product icons.

| Role | Color | Hex Code | Purpose |
| :--- | :--- | :--- | :--- |
| **Cream** | Sand White | `#F3EEE3` | Main background, clean light cards, soft borders |
| **Ink Black** | Deep Charcoal | `#111111` | Editorial headings, dark surfaces, monitor bezels |
| **Burnt Orange** | Vibrant Accent | `#D9541E` | Action buttons, highlighted badges, active state indicators |

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono
- **Deployment:** [Vercel](https://vercel.com/) (Zero-config static deployment + `/api/releases` serverless proxy via `vercel.json`)

---

## Documentation

The [English guide](https://livelydesk.vercel.app/doc) and [Indonesian guide](https://livelydesk.vercel.app/doc/id) cover installation, local media, playback, TransparentBar Clear/Blur/Acrylic taskbar controls (`v0.3.0`), Ferric Desktop & Android (`v0.1.5`) Liquid Glass, Ferric Social & Jam, Year in Sound Recap, 3D Share Studio, TOFU Connect, updates, data handling, and troubleshooting across all four applications.

[Guide content](<src/docs/content.ts>) records the upstream README references in `docSources` (`WallpaperLive`, `TransparentBar`, and `Ferric` covering both Windows Desktop and `apps/ferric-android`). Update both languages together when upstream instructions change. Vite renders static HTML at build time using [the documentation renderer](<src/docs/render.ts>) and [the product page renderer](<src/products/render.ts>); content stays readable without JavaScript.

---

## Search visibility

- Home: [English](https://livelydesk.vercel.app/) and [Indonesia](https://livelydesk.vercel.app/id).
- WallpaperLive: [English](https://livelydesk.vercel.app/wallpaperlive) and [Indonesia](https://livelydesk.vercel.app/wallpaperlive/id).
- TransparentBar: [English](https://livelydesk.vercel.app/transparentbar) and [Indonesia](https://livelydesk.vercel.app/transparentbar/id).
- Ferric (Windows): [English](https://livelydesk.vercel.app/ferric) and [Indonesia](https://livelydesk.vercel.app/ferric/id).
- Ferric Android: [English](https://livelydesk.vercel.app/ferric-android) and [Indonesia](https://livelydesk.vercel.app/ferric-android/id).
- Documentation: [English](https://livelydesk.vercel.app/doc) and [Indonesia](https://livelydesk.vercel.app/doc/id).

Canonicals, reciprocal `hreflang` alternatives, Open Graph banners (`og-livelydesk-v8.jpg`, `og-wallpaperlive-v1.jpg`, `og-transparentbar-v3.jpg`, `og-ferric-v6.jpg`, `og-ferric-android-v4.jpg`), JSON-LD schema, internal links, and [sitemap.xml](<public/sitemap.xml>) cover every published URL.

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/Raflyf/LivelyDesk.git
cd LivelyDesk

# Install dependencies
bun install
# or
npm install

# Start local development server
bun run dev
# or
npm run dev
```

### Build for Production

```bash
bun run build
# or
npm run build
```

---

## Deploy to Vercel

1. Connect `Raflyf/LivelyDesk` to the existing Vercel project `desktop-suite-web` with Production Branch `main`.
2. Use the **Vite** preset and output directory `dist`.
3. Enable GitHub deployment records in Project Settings > Git (`gitProviderOptions.createDeployments: "enabled"`).
4. Push to `main` and verify the resulting deployment SHA and [production website](https://livelydesk.vercel.app/).

---

## Support

WallpaperLive, TransparentBar, Ferric, and Ferric Android are free, open-source Windows and Android apps.

If you find these projects helpful, consider supporting their ongoing development:

<p align="center">
  <a href="https://yapp.ink/raflyf">
    <img src="https://img.shields.io/badge/Support%20on%20Yapp-D9541E?style=for-the-badge&logo=heart&logoColor=white" alt="Support on Yapp">
  </a>
  &nbsp;
  <a href="https://saweria.co/BuyMatcha">
    <img src="https://img.shields.io/badge/Support%20on%20Saweria-FAAE2B?style=for-the-badge" alt="Support on Saweria">
  </a>
</p>

- Tip directly via QRIS, Card, E-Wallet, or USDT at **[yapp.ink/raflyf](https://yapp.ink/raflyf)**.
- Support through **[Saweria (BuyMatcha)](https://saweria.co/BuyMatcha)**.

---

## Code signing policy

Published Windows releases across **WallpaperLive**, **TransparentBar**, and **Ferric** are currently **unsigned** (no active Authenticode code-signing certificate; SignPath CI integration for TransparentBar remains pending until enabled in upstream CI). Official **Ferric Android** APK releases (`v0.1.5` unified with Desktop) ARE cryptographically signed with the LivelyDesk release keystore (`CN=Rafly Firmansyah, OU=Ferric, O=LivelyDesk, C=ID`, Cert SHA-256 `04c02b3524f84d1c247d9f51380048b315157c2b06344163ab9cfc956637fc5d`). All official installers, portable archives, signed APKs, and `SHA256SUMS.txt` manifests are built automatically from public repository source on GitHub Actions:

- [WallpaperLive Windows checks](https://github.com/Raflyf/WallpaperLive/blob/main/.github/workflows/ci.yml)
- [TransparentBar Build Windows EXE](https://github.com/Raflyf/TransparentBar/blob/main/.github/workflows/build.yml)
- [Ferric Unified Release Workflow (Desktop + Android)](https://github.com/Raflyf/Ferric/blob/main/.github/workflows/release.yml)

- **Maintainer / Approver:** [Rafly Firmansyah (`@Raflyf`)](https://github.com/Raflyf)
- **Verification:** Always download from official GitHub Releases, verify local digests against `SHA256SUMS.txt`, keep Windows Defender protections enabled (do not run Windows Setup as Administrator), and verify Android APK signing certificate fingerprints before installing.
- **Application policies:** [WallpaperLive Code signing policy](https://github.com/Raflyf/WallpaperLive#code-signing-policy) · [TransparentBar Code signing policy](https://github.com/Raflyf/TransparentBar#code-signing-policy) · [Ferric Privacy & signing notes](https://github.com/Raflyf/Ferric#privacy--signing-notes) · [Ferric v0.1.5 Unified Release](https://github.com/Raflyf/Ferric/releases/tag/v0.1.5) · [LivelyDesk Download Hub](https://livelydesk.vercel.app/#code-signing-policy)
- **Privacy policy:** See [Privacy policy](#privacy-policy).

## Privacy policy

WallpaperLive, TransparentBar, Ferric Desktop, Ferric Android, and the LivelyDesk website do not collect, store, or transmit personal analytics, crash telemetry, or local library paths to developer servers.

- **WallpaperLive:** Settings, library entries, thumbnails, and cached SDR media copies stay locally under `%LOCALAPPDATA%\WallpaperLive`. Update checks send a single read-only HTTPS `GET` to `https://api.github.com/repos/Raflyf/WallpaperLive/releases/latest` (`User-Agent: WallpaperLive/<version>`, no cookies or auth). Confirmed updates and the pinned `libmpv` decoder download only from GitHub hosts with SHA-256 verification. See [WallpaperLive Privacy policy](https://github.com/Raflyf/WallpaperLive#privacy-policy).
- **TransparentBar:** Preferences (`TaskbarConnector`, `SolidOnMaximize`, `PauseTransparency`, `BackgroundEffect`, `BackgroundOpacity`, `CheckUpdatesAtStartup`) stay locally under `HKCU\Software\TransparentBar`, optional sign-in startup under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, and auto-trimmed diagnostics under `%LOCALAPPDATA%\TransparentBar\startup.log`. Connector screen samples remain strictly in memory. Update checks send read-only HTTPS requests to `github.com` / `api.github.com`. See [TransparentBar Privacy policy](https://github.com/Raflyf/TransparentBar#privacy-policy).
- **Ferric (Windows):** Your SQLite library, settings, cached artwork, and stream cache stay locally under `%LOCALAPPDATA%\LivelyDesk\Ferric`, with saved account tokens, cookies, and server passwords encrypted at rest via Windows DPAPI (`CryptProtectData`) and per-device Connect X25519 keys isolated via TOFU approval. Startup update checks (`api.github.com/repos/Raflyf/Ferric/releases/latest`) can be toggled off in **Settings > About**; updates download only after clicking **Update Now** and verify against `SHA256SUMS.txt`. Home discovery queries `music.youtube.com` and cover CDNs (plus Spotify Pathfinder when signed in to Spotify). On-demand playback resolves via `www.youtube.com` / `*.googlevideo.com`, lyrics fall back to `lrclib.net` / `api.lyrics.ovh` when no local lyrics exist, while Google/Spotify/OpenSubsonic login, Ferric Social & Jam, local Discord IPC (`\\.\pipe\discord-ipc-0..9`), and Ferric Connect (LAN UDP `43821` & Cloud E2EE Relay, controlled via persistent `Connect On / Off`) run strictly on user action. See [Ferric Privacy & signing notes](https://github.com/Raflyf/Ferric#privacy--signing-notes).
- **Ferric Android:** Your SQLite library, offline cache, and preferences remain inside app-private Android storage, with account credentials sealed inside hardware-backed Android Keystore (`AES-256-GCM`) and local media accessed via Android Scoped Storage (`MediaStore` + SAF `content://` URIs). On-device ML Kit Subject Segmentation for Posters runs locally without cloud uploads, and Share Studio / Recap exports save on user action. Outbound traffic connects only to user-configured sources (`YouTube Music`, `Spotify`, `OpenSubsonic`, `LRCLIB`, `Ferric Social/Jam`) or user-initiated Ferric Connect E2EE handoff.
- **LivelyDesk website:** Static web portal deployed on Vercel without user accounts, analytics scripts, or tracking cookies. Browser `localStorage` stores only theme, language, and short-lived public release metadata cache, while `/api/releases` fetches public GitHub release metadata from `api.github.com`.

---

## License

LivelyDesk's original website code and documentation are licensed under [MIT](<LICENSE>). Copyright (c) 2026 Raflyf.

The showcased applications remain separately licensed:

- [WallpaperLive](https://github.com/Raflyf/WallpaperLive): [GPL-3.0-or-later](https://github.com/Raflyf/WallpaperLive/blob/main/LICENSE).
- [TransparentBar](https://github.com/Raflyf/TransparentBar): [MIT](https://github.com/Raflyf/TransparentBar/blob/main/LICENSE.md).
- [Ferric](https://github.com/Raflyf/Ferric): [MIT](https://github.com/Raflyf/Ferric/blob/main/LICENSE).

Third-party dependencies retain their own licenses. Product logos, screenshots, demo videos, and media artwork are not automatically covered by LivelyDesk's MIT license; their original rights and permissions remain in force. See [icon sources](<docs/assets-sources/icons-SOURCES.md>) and [figure sources](<docs/assets-sources/images-SOURCES.md>).
