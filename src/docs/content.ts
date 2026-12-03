import releaseManifest from '../release-manifest.json';

export type DocGroup = 'start' | 'wallpaperlive' | 'transparentbar' | 'ferric' | 'ferric-android' | 'help';

export type DocBlock =
  | { kind: 'p'; text: string }
  | { kind: 'ol' | 'ul'; items: string[] }
  | { kind: 'table'; headings: string[]; rows: string[][] }
  | { kind: 'code'; language: 'powershell' | 'text'; text: string }
  | { kind: 'note'; title: string; text: string }
  | { kind: 'links'; items: { label: string; url: string }[] };

export interface DocSection {
  id: string;
  group: DocGroup;
  title: string;
  blocks: DocBlock[];
}

export interface DocContent {
  title: string;
  summary: string;
  groups: Record<DocGroup, string>;
  sections: DocSection[];
}

export const docs: Record<'en' | 'id', DocContent> = {
  "en": {
    "title": "LivelyDesk user guide",
    "summary": "Install WallpaperLive, TransparentBar, Ferric Desktop, and Ferric Android, manage local media, taskbar transparency, 64-bit Hi-Fi audio, Share Studio, TOFU Connect, updates, and troubleshooting.",
    "groups": {
      "start": "Before you start",
      "wallpaperlive": "WallpaperLive",
      "transparentbar": "TransparentBar",
      "ferric": "Ferric (Windows)",
      "ferric-android": "Ferric Android",
      "help": "Help and source"
    },
    "sections": [
      {
        "id": "overview",
        "group": "start",
        "title": "Choose your LivelyDesk application",
        "blocks": [
          {
            "kind": "p",
            "text": "WallpaperLive plays local videos, GIFs, and images as Windows desktop wallpapers. TransparentBar removes the taskbar background while leaving Windows icons and controls in place. Ferric (Windows) and Ferric Android share a pure-Rust 64-bit audio core for local lossless folders, two-way Spotify (Free & Premium) and YouTube Music sync, OpenSubsonic/Navidrome, synchronized lyrics, Share Studio exports, and E2EE Ferric Connect handoff. This LivelyDesk guide covers all four releases."
          },
          {
            "kind": "p",
            "text": "WallpaperLive is a player, not a wallpaper download gallery, and Ferric bundles no copyrighted music files. Both libraries hold local files you import or accounts you choose to connect. Obtain media you have permission to use, save it locally, and import only trusted files. Download links below provide applications only."
          },
          {
            "kind": "links",
            "items": [
              {
                "label": "Download WallpaperLive from GitHub Releases",
                "url": "https://github.com/Raflyf/WallpaperLive/releases/latest"
              },
              {
                "label": "Download TransparentBar from GitHub Releases",
                "url": "https://github.com/Raflyf/TransparentBar/releases/latest"
              },
              {
                "label": "Download Ferric (Windows & Android) from GitHub Releases",
                "url": "https://github.com/Raflyf/Ferric/releases/latest"
              }
            ]
          }
        ]
      },
      {
        "id": "requirements",
        "group": "start",
        "title": "Check requirements and security",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Requirement",
              "WallpaperLive",
              "TransparentBar",
              "Ferric (Windows)",
              "Ferric Android"
            ],
            "rows": [
              [
                "Operating system",
                "Windows 10 or 11, x64",
                "Windows 10 or 11, x64; ARM64 is not supported",
                "Windows 10 or 11, x64 (Native Acrylic best on Windows 11)",
                "Android 9.0 (API 28) or higher (AGSL optics on Android 13+; LegacyFrostBlur on Android 9-12)"
              ],
              [
                "Permissions & signing",
                "Per-user MSI without administrator rights (unsigned)",
                "Normal use does not require administrator access (unsigned)",
                "Per-user MSI or portable ZIP without admin rights (unsigned)",
                "Standard APK install; release-signed keystore (04c02b35...7fc5d)"
              ],
              [
                "Playback components",
                "Separate libmpv decoder; wallpapers are not bundled",
                "Native app with a versioned bridge DLL",
                "DirectX 11 UI + 64-bit pure-Rust dual-deck WASAPI audio engine; no Electron",
                "Jetpack Compose + Media3 + shared 64-bit pure-Rust Oboe (AAudio / OpenSL ES) core"
              ]
            ]
          },
          {
            "kind": "note",
            "title": "Unsigned Windows applications vs. signed Android APKs",
            "text": "Official Windows releases across WallpaperLive, TransparentBar, and Ferric Desktop are currently unsigned (no Authenticode certificate active; SmartScreen may show an unknown-publisher warning). Official Ferric Android APKs ARE release-signed with the LivelyDesk keystore (Cert SHA-256 04c02b35...7fc5d). Always download from official LivelyDesk / GitHub Releases pages, verify SHA256SUMS.txt before running Setup or installing APKs, keep antivirus and Windows protections enabled, and do not run Windows apps as Administrator."
          },
          {
            "kind": "p",
            "text": "WallpaperLive decodes media with your user privileges, without a sandbox. Malformed media can crash it. Windows builds, drivers, HDR, display reconnection, and third-party shells can affect desktop or taskbar behavior."
          }
        ]
      },
      {
        "id": "wallpaperlive-install",
        "group": "wallpaperlive",
        "title": "Install WallpaperLive and its decoder",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              `Open WallpaperLive Releases and download the Windows x64 MSI installer (${releaseManifest.WallpaperLive.installerName}). Keep it in a dedicated folder without unrelated DLLs.`,
              "Run Setup as your normal Windows user without administrator privileges; the MSI installer itself makes no network request.",
              "When applying a video without libmpv-2.dll present, review the in-app Acrylic consent prompt and confirm to download and verify the pinned decoder automatically (or run scripts\\Get-Decoder.ps1 once).",
              "Finish Setup, open WallpaperLive from the Start menu, and open Settings to read Version (taken from the executable build rather than the installer filename)."
            ]
          },
          {
            "kind": "note",
            "title": "Offline installation",
            "text": "If you prefer offline decoder preparation, download the pinned upstream archive separately, rename it mpv-dev.7z, and place it beside the installer before opening the app, or run scripts\\Get-Decoder.ps1 once. WallpaperLive checks archive and DLL SHA-256 values before extraction."
          },
          {
            "kind": "links",
            "items": [
              {
                "label": "Decoder archive referenced by the pinned README",
                "url": "https://github.com/shinchiro/mpv-winbuild-cmake/releases/download/20261107/mpv-dev-x86_64-20261107-git-9028187538.7z"
              }
            ]
          }
        ]
      },
      {
        "id": "wallpaperlive-first-wallpaper",
        "group": "wallpaperlive",
        "title": "Apply your first wallpaper",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Save a trusted video, GIF, or image on your PC. Check the creator's license before using it.",
              "Choose Add wallpaper for a file or Add folder to import a folder and its subfolders.",
              "Select a thumbnail in Library. Selection changes the preview, not the wallpaper already playing.",
              "Choose a display or All displays, select Placement, then choose Set wallpaper.",
              "Leave Sound off for silent playback, or enable it for a file with an audio track."
            ]
          },
          {
            "kind": "p",
            "text": "The picker accepts MP4, GIF, MKV, WebM, MOV, AVI, MPG, MPEG, M4V, APNG, PNG, JPG, JPEG, BMP, and WebP. An accepted extension does not establish codec compatibility; decoding still depends on libmpv and your GPU."
          },
          {
            "kind": "note",
            "title": "Local media only",
            "text": "URLs, network paths, playlists, and executable files are not accepted. Obtain compatible media separately before importing it."
          }
        ]
      },
      {
        "id": "wallpaperlive-library",
        "group": "wallpaperlive",
        "title": "Find and manage library entries",
        "blocks": [
          {
            "kind": "p",
            "text": "Library supports up to 4096 entries and shows nine thumbnails per page. Opening the panel runs a lightweight rate-limited sync across watched Add folder roots to discover newly added files and prune deleted entries on mounted drives cleanly. Search filenames without case sensitivity within the current folder filter, sort by newest imported, A-Z, or Z-A, and browse with Space or Left/Right Arrow keys."
          },
          {
            "kind": "table",
            "headings": [
              "Action",
              "What to expect"
            ],
            "rows": [
              [
                "Select all",
                "Selects entries within the current filter. Ctrl-click selects individual files."
              ],
              [
                "Remove",
                "Confirms the entry count, then removes library entries without deleting original media."
              ],
              [
                "Retry thumbnail",
                "Right-click a failed preview and retry its thumbnail."
              ],
              [
                "Where to find wallpapers",
                "Opens an in-app panel of third-party browsing links, not a downloader."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Third-party links open your browser and are not safety endorsements. Check media licenses and trust before importing. Back to Library or Escape returns from that panel with filters, selection, and page retained."
          }
        ]
      },
      {
        "id": "wallpaperlive-displays",
        "group": "wallpaperlive",
        "title": "Assign wallpapers to multiple displays",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Select a thumbnail and one display, then choose Set wallpaper to replace that display's assignment without stopping the others.",
              "Choose All displays and Set wallpaper when every display should use the same file.",
              "Repeat individual assignments when you want different files on different monitors."
            ]
          },
          {
            "kind": "note",
            "title": "Separate players",
            "text": "Each active display has its own decoder. More displays can increase memory and GPU use, even with the same file. Playback is not guaranteed to remain frame-perfect across displays."
          },
          {
            "kind": "p",
            "text": "Upgrades from settings versions 1-3 retain the saved monitor assignment, or use the primary display if no monitor name was saved. Migration does not enable All displays. Settings version 4 stores per-monitor assignments."
          }
        ]
      },
      {
        "id": "wallpaperlive-playback",
        "group": "wallpaperlive",
        "title": "Control placement, FPS, sound, and pause",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Control",
              "Behavior"
            ],
            "rows": [
              [
                "Fill / Fit",
                "Fill crops to cover the display. Fit shows the full frame."
              ],
              [
                "FPS",
                "Choose 24, 30, 45, or 60. Changes affect running players without a reload or another cache conversion."
              ],
              [
                "Quality",
                "Select Native (original media untouched, bypasses cache), High, Optimize, Medium, or Low (720p cap) beside FPS in Library."
              ],
              [
                "GPU preference",
                "Select Auto (prefers detected dedicated GPU), High Performance, or Power Saving in Library for playback rendering and cache encoding."
              ],
              [
                "Acrylic blur",
                "Switch the panel window in Settings between translucent Smoked Ink Black (#111111) Acrylic and crisp solid styling."
              ],
              [
                "Day Clock",
                "Optional Desktop Day Clock tab with Anurati typography, HSV wheel and hex picker with Confirm, 12h/24h format, size/opacity controls, and behind-icons layering."
              ],
              [
                "Open TransparentBar",
                "Live Named Pipe controller (\\\\.\\pipe\\Raflyf.TransparentBar.Menu.v1) inside WallpaperLive Settings reflecting TransparentBar's real-time tray menu items and check states (falls back on pre-v0.2.8 installs)."
              ],
              [
                "Slideshow",
                "Settings playlist timer (Off, Every 5 min, 15 min, 30 min, 1 hour) cycling imported media sequentially or randomly during active playback only."
              ],
              [
                "Sound & Volume %",
                "Compact Acrylic volume selector (Off (Muted), 15%, 30%, 50%, 75%, 100%); at most one wallpaper stream plays audio. Tray menu preserves the active volume level."
              ],
              [
                "Pause/Resume",
                "Manual playback control affects all displays."
              ],
              [
                "Stop",
                "Removes all live wallpapers without changing Windows static wallpaper settings."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "FPS is a cap, not interpolation or a playback-speed control. Still images (PNG, JPG, BMP, WebP) skip FPS filtering and park libmpv once rendered for zero idle GPU wakeups. Video decoding prefers a detected dedicated GPU, with fallback when needed."
          },
          {
            "kind": "note",
            "title": "Automatic pause",
            "text": "Fullscreen or maximized apps pause the wallpaper on their display independently. Choose Always (on battery) vs Battery Saver only beside Pause on battery, plus session lock, display sleep, and system suspend pause triggers. The last frame and decoder remain attached for fast resume without meaning dedicated VRAM is released."
          }
        ]
      },
      {
        "id": "wallpaperlive-cache",
        "group": "wallpaperlive",
        "title": "Understand and manage video cache",
        "blocks": [
          {
            "kind": "p",
            "text": "Oversized SDR videos start from the original while one background worker drops excess frames before scaling and encodes display-sized H.264/AAC MP4 copies according to the chosen Quality preset (Native bypasses cache conversion; High, Optimize, Medium, and Low build quality-isolated copies). Hardware-capable PCs use h264_nvenc, h264_amf, or h264_qsv fed by CPU decode (avoiding GPU readback stalls) following your selected GPU preference, falling back automatically to multi-threaded libx264 on CPU. Smaller sources are not upscaled. HDR and animated images use originals."
          },
          {
            "kind": "table",
            "headings": [
              "Limit",
              "Value"
            ],
            "rows": [
              [
                "Eligible video",
                "Finite video up to one hour and 16 GiB"
              ],
              [
                "Conversion stop limits",
                "15 minutes or 512 MiB per output"
              ],
              [
                "Cache budget",
                "2 GiB; no automatic eviction"
              ],
              [
                "Cached rate profile",
                "Source rate capped at 60 FPS, separate from the runtime cap"
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Settings provides cache controls and clears unused cache with confirmation, while the two-line status footer shows active media specifications. Clear unused cache protects imported media, active originals, and active or waiting cache outputs. If another copy cannot fit, original playback continues. Cache location:"
          },
          {
            "kind": "code",
            "language": "text",
            "text": "%LOCALAPPDATA%\\WallpaperLive\\video-cache"
          },
          {
            "kind": "p",
            "text": "Pause cancels or defers conversion. Unfinished work restarts after resume; completed copies wait at least two seconds before handoff near the current position. Partial cancelled files are not played. Preparation can use more resources than cached playback."
          }
        ]
      },
      {
        "id": "wallpaperlive-tray-updates",
        "group": "wallpaperlive",
        "title": "Use the tray, startup, and updates",
        "blocks": [
          {
            "kind": "p",
            "text": "Closing the panel keeps playback in the tray when the tray is available. Pause/Resume and Stop remain available there; Exit closes the app. The tray follows Windows light or dark appearance and uses the native system menu in high-contrast mode."
          },
          {
            "kind": "p",
            "text": "Start with Windows is opt-in. Enable it only when you want WallpaperLive to launch with Windows; Setup does not enable it for you."
          },
          {
            "kind": "ol",
            "items": [
              "Read your installed Version in Settings before checking an update.",
              "Choose Check for updates from Settings or the tray menu (or configure automatic launch update checks).",
              "When a newer release is available, use the in-app Acrylic update notification: What's new opens the release page, and Update downloads the official MSI installer and SHA256SUMS.txt with SHA-256 verification before launching Setup.",
              "Upgrade directly with the verified MSI into your user install folder while preserving your library, settings, and cache."
            ]
          }
        ]
      },
      {
        "id": "wallpaperlive-data",
        "group": "wallpaperlive",
        "title": "Keep your media and plan removal",
        "blocks": [
          {
            "kind": "p",
            "text": "Imported originals stay where you stored them. Removing a Library entry is different from deleting its file. Cache copies are separate from originals. The documented settings migration keeps existing media, preferences, and cache directories in place."
          },
          {
            "kind": "ol",
            "items": [
              "Before removing the application, choose Stop to remove live wallpapers, then Exit to close it (or let the MSI installer close it cleanly).",
              "Keep your original media and preserve any personal media files in your user folders; removing a Library entry or uninstalling does not delete your original media."
            ]
          },
          {
            "kind": "note",
            "title": "Uninstall cleanup and data retention",
            "text": "MSI upgrades keep settings, library entries, cached videos, and startup state intact. A full MSI uninstall removes the install folder (including runtime\\libmpv-2.dll and updates\\), %LOCALAPPDATA%\\WallpaperLive (settings.ini and video-cache\\), the HKCU Run startup entry, and HKCU\\Software\\Raflyf\\WallpaperLive registry keys."
          }
        ]
      },
      {
        "id": "transparentbar-install",
        "group": "transparentbar",
        "title": "Install or run TransparentBar portable",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Package",
              "Use it for"
            ],
            "rows": [
              [
                "Installer",
                "Per-account installation with Start Menu integration and a standard uninstall entry."
              ],
              [
                "Portable ZIP",
                "Running without installation. Extract the entire archive to a permanent folder."
              ]
            ]
          },
          {
            "kind": "ol",
            "items": [
              "Open TransparentBar Releases and select the installer or Windows x64 portable ZIP.",
              "Close other taskbar customization tools, then open TransparentBar.",
              "Click its system tray icon near the clock. Open the tray overflow menu if the icon is hidden."
            ]
          },
          {
            "kind": "p",
            "text": "Keep the portable executable and its versioned bridge DLL together. Opening the application again opens the existing instance's menu. Tray labels are English, support keyboard navigation, and follow the Windows light or dark theme."
          },
          {
            "kind": "note",
            "title": "Compatibility",
            "text": "TransparentBar is an early release. Windows updates and third-party shells can change behavior. Check multiple-monitor behavior on your own Windows setup."
          }
        ]
      },
      {
        "id": "transparentbar-connector",
        "group": "transparentbar",
        "title": "Configure Solid on maximize, Pause, and connector",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Tray option",
              "Effect"
            ],
            "rows": [
              [
                "Pause transparency",
                "Temporarily returns all taskbars to solid Windows appearance and stops connector timers and window hooks without exiting."
              ],
              [
                "Solid on maximized window",
                "Independently restores the normal solid taskbar per monitor whenever that display shows a visible maximized app window, hiding its connector while keeping other monitors transparent."
              ],
              [
                "Taskbar connector",
                "Turns the soft gradient strip along the visible bottom edge of a maximized window on or off."
              ],
              [
                "Dynamic Menu IPC",
                "Shares live tray items and toggle states over a protected per-user Named Pipe (\\\\.\\pipe\\Raflyf.TransparentBar.Menu.v1) for companion apps like WallpaperLive."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "When active, the connector follows a thin visible band at the bottom edge of a maximized window, sampling at 16 ms while active, 64 ms when settled, and 250 ms when static with raw-frame change skipping. It samples four rows and smooths nearby columns; sampled pixels stay strictly in memory."
          },
          {
            "kind": "note",
            "title": "Supported placement",
            "text": "Primary and secondary taskbars must be bottom-docked with auto-hide off. Fullscreen windows, solid maximized monitors, and unsupported placements hide the connector. Monitor DPI controls sizing; height is capped at 55% of a thin taskbar and width at 1920 px."
          },
          {
            "kind": "p",
            "text": "Sampling pauses during display sleep or session lock. While idle, paused, or disabled, the overlay window is not allocated and connector eligibility timers stay stopped."
          }
        ]
      },
      {
        "id": "transparentbar-maintenance",
        "group": "transparentbar",
        "title": "Manage startup, updates, and restoration",
        "blocks": [
          {
            "kind": "p",
            "text": "Run at sign-in toggles startup and is off by default. After moving a portable folder, disable and re-enable startup from its new location."
          },
          {
            "kind": "p",
            "text": "Check updates at launch toggles automatic startup checks against GitHub Releases. Check for updates starts a manual check; Update available opens the latest release page. About / license shows version and license information, and Buy me a coffee opens only when selected."
          },
          {
            "kind": "ol",
            "items": [
              "Choose Exit to restore the saved taskbar appearance before closing or removing the app.",
              `For an MSI installer update, run the new MSI (${releaseManifest.TransparentBar.installerName}). It closes the running instance, restores its saved appearance, preserves the loaded versioned bridge DLL so Explorer never restarts, and sweeps older unlocked bridge DLLs on next launch.`,
              "For an installed package, use its standard uninstall entry when removing it. Keep portable package files together while still in use."
            ]
          },
          {
            "kind": "note",
            "title": "Restoration errors",
            "text": "If Windows rejects restoration, the app reports an error and retains the saved state. The XAML bridge stays loaded for that Explorer session; versioned DLLs permit updates without overwriting the loaded image. TransparentBar does not replace Windows system files."
          }
        ]
      },
      {
        "id": "ferric-install",
        "group": "ferric",
        "title": "Install or run Ferric portable",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Package",
              "Use it for"
            ],
            "rows": [
              [
                `Windows installer (${releaseManifest.Ferric.installerName})`,
                "Per-user installation, Start Menu shortcut (AppUserModelID), and clean root-level uninstall."
              ],
              [
                `Portable ZIP (${releaseManifest.Ferric.portableName})`,
                "Running without installation. Extract the archive into a permanent folder."
              ],
              [
                "SHA-256 manifest (SHA256SUMS.txt)",
                "Unified release checksum manifest verifying Windows and Android packages before running."
              ]
            ]
          },
          {
            "kind": "ol",
            "items": [
              `Open Ferric Releases (unified ${releaseManifest.Ferric.tag}+), download the Windows x64 MSI installer or portable ZIP, and verify its SHA-256 digest against SHA256SUMS.txt.`,
              "Run Setup as your normal Windows user without administrator privileges, or extract the portable ZIP to a permanent folder.",
              "Launch Ferric. Open Settings > Accounts to sign in with Spotify (Free & Premium) or YouTube Music for two-way library & playlist sync (or connect OpenSubsonic/Navidrome with one-click Disconnect), and add local music folders under Settings > Storage."
            ]
          },
          {
            "kind": "note",
            "title": "Two-way cloud sync & local-first freedom",
            "text": "Signing in with Spotify (Free or Premium) or YouTube Music synchronizes Liked Songs, playlists, creations, renames, deletions, and Sync to Account actions back to your cloud account, with credentials encrypted locally via Windows DPAPI (CryptProtectData). Offline local lossless playback and public YouTube Music browsing still work without signing in."
          }
        ]
      },
      {
        "id": "ferric-playback",
        "group": "ferric",
        "title": "Control playback, 64-bit DSP, WASAPI outputs, and lyrics",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Feature",
              "Behavior"
            ],
            "rows": [
              [
                "Two-way Spotify sync & unified libraries",
                "Sign in directly with Spotify (Free or Premium, no API key needed) or YouTube Music under Settings > Accounts to sync and mirror Liked Songs, playlists (+ Create, Save Playlist, Save Queue, rename/delete, deduplicate, Sync to Account), and Recommended Stations alongside local FLAC, MP3, AAC/M4A, ALAC, Ogg Vorbis, Opus, WAV, and AIFF folders, OpenSubsonic/Navidrome (with Disconnect), Refresh Up Next, Playlist Detail Sort/Deduplicate, and .m3u/.csv or URL import."
              ],
              [
                "WASAPI output switcher & queue tools",
                "Pick System Default or hot-switch live between headphones, speakers, USB DACs, and Bluetooth outputs inside Settings > Playback (Refresh, cycle button, and device chips) with automatic fallback if disconnected. Save or copy active queues straight from the right Queue sidebar."
              ],
              [
                "64-bit dual-deck audio engine",
                "Pure-Rust gapless album playback with 256-tap Blackman-Harris sinc resampling, TPDF dither, stereo-linked peak limiting, configurable 0-12 s Automix crossfade (140 Hz Bass-Swap, S-Curve Velvet, Equal-Power), opt-in ReplayGain (off by default starting v0.1.4; supports REPLAYGAIN_TRACK_GAIN and YTM loudnessDb), Mono downmix, Sleep Timer, and Playback Speed (0.75x-1.5x)."
              ],
              [
                "64-bit 10-band parametric EQ",
                "64-bit DirectForm1<f64> biquad equalizer (FerricEqGraph) integrated into Native Acrylic with 24 built-in AutoEq headphone profiles, preamp trim, and Equalizer APO .txt import/export."
              ],
              [
                "Synced Lyrics & HD artwork",
                "4-stage waterfall (local .lrc sidecar, embedded tags, LRCLIB, Lyrics.ovh), timing offset (-0.5s / +0.5s), ambient aurora Fullscreen Lyrics with live signal path telemetry and Like heart feedback, 3 background cover workers upgrading artwork to w600 HD, and optional docked HD music video clips."
              ],
              [
                "Keyboard shortcuts & Powerbar",
                "Space (play/pause), Shift+Left / Shift+Right (previous/next), M (mute), S (shuffle), R (repeat), L (lyrics panel), F (fullscreen lyrics), Ctrl+K (command palette), Ctrl+P (Powerbar: Copy Song/Playlist Link, Save Queue, About & Updates), Ctrl+Shift+C (copy track/playlist link), Ctrl - / Ctrl + / Ctrl 0 (UI zoom), Esc (close overlay)."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Online discovery loads shelves from music.youtube.com (plus Spotify Pathfinder when signed in to Spotify) and resolves streams on play via www.youtube.com and *.googlevideo.com."
          }
        ]
      },
      {
        "id": "ferric-appearance",
        "group": "ferric",
        "title": "Customize themes, Acrylic EQ, Discord RPC, and Ferric Connect",
        "blocks": [
          {
            "kind": "p",
            "text": "Open Settings > Appearance to switch between AMOLED Black (default), Native Acrylic, Obsidian Studio, and Warm Cream Light. The 10-band FerricEqGraph blends seamlessly with Native Acrylic and adaptive artwork tinting. Tune glass opacity and tint with the GPU HSV picker, enable Adaptive Artwork Accent or Adaptive Acrylic Tint calibrated for WCAG AA contrast, or import/export .ferric-theme.json presets."
          },
          {
            "kind": "table",
            "headings": [
              "Integration",
              "What to know"
            ],
            "rows": [
              [
                "Windows SMTC",
                "Publishes album cover artwork, live timeline position, and seek support for Windows Quick Settings, Nusa Pro, NotchPixel, and ModernFlyouts."
              ],
              [
                "Taskbar & system tray",
                "Provides taskbar thumbnail media buttons (Prev / Play-Pause / Next) and a Windows-theme-aware dark/light tray menu. Minimizing to tray trims working set automatically (13.3 MB in v0.1.1 Task Manager capture; 6.5-17.1 MB across track switches)."
              ],
              [
                "Hybrid GPU policy",
                "DirectX 11 adapter selection prefers the integrated GPU so discrete NVIDIA/AMD laptop GPUs stay asleep (0 NVIDIA DLLs loaded in idle tests)."
              ],
              [
                "Discord Rich Presence",
                "Optional local Discord IPC (\\\\.\\pipe\\discord-ipc-0..9) under Settings > Integrations with Show Listen Button toggle (omitted automatically under Hide Track Details)."
              ],
              [
                "Ferric Connect (TOFU X25519)",
                "Bidirectional queue, like, and speaker handoff with Ferric Android over LAN (UDP port 43821) or ChaCha20-Poly1305 Cloud E2EE Relay. Controlled via persistent Connect On / Off toggle, 1-click TOFU Device Approval with DPAPI-encrypted per-device X25519 keys, Trusted Devices revocation, and Reed-Solomon QR pairing."
              ]
            ]
          }
        ]
      },
      {
        "id": "ferric-updates-data",
        "group": "ferric",
        "title": "Manage updates, data storage, and clean uninstall",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Open Settings > About to inspect the installed version, copy diagnostics with Copy System Info, toggle startup auto-update checks, or click Check for Updates manually.",
              "When a newer release is available, updates download only after you click Update Now from GitHub release hosts and verify against SHA256SUMS.txt.",
              "MSI upgrades close running or tray-minimized instances cleanly while preserving your SQLite library database, equalizer presets, Trusted Devices, and themes."
            ]
          },
          {
            "kind": "p",
            "text": "Ferric stores its local SQLite database, settings, cached artwork, and stream cache here:"
          },
          {
            "kind": "code",
            "language": "text",
            "text": "%LOCALAPPDATA%\\LivelyDesk\\Ferric"
          },
          {
            "kind": "note",
            "title": "Clean uninstall",
            "text": "Performing a full uninstall through Windows Apps closes running Ferric instances and removes app binaries, %LOCALAPPDATA%\\LivelyDesk\\Ferric, and temporary Spotify login profiles (%TEMP%\\ferric-spotify-browser-*) without affecting WallpaperLive, TransparentBar, or your original local music folders."
          }
        ]
      },
      {
        "id": "ferric-android-install",
        "group": "ferric-android",
        "title": "Install Ferric Android and pick the right APK",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Package",
              "Use it for"
            ],
            "rows": [
              [
                `arm64-v8a APK (${releaseManifest.FerricAndroid.installerName})`,
                `Recommended smaller build (${releaseManifest.FerricAndroid.installerSizeMb}) for modern 64-bit ARM phones running Android 9+ (API 28+). Includes 16 KB ELF page-aligned libferric_mobile_ffi.so for Android 15+.`
              ],
              [
                `Universal APK (${releaseManifest.FerricAndroid.portableName})`,
                `Broad compatibility build (${releaseManifest.FerricAndroid.portableSizeMb}) bundling arm64-v8a, armeabi-v7a, and x86_64.`
              ],
              [
                "SHA-256 manifest (SHA256SUMS.txt)",
                "Unified release checksum manifest verifying Android APKs signed with keystore fingerprint 04c02b35...7fc5d (CN=Rafly Firmansyah, OU=Ferric, O=LivelyDesk, C=ID)."
              ]
            ]
          },
          {
            "kind": "ol",
            "items": [
              `Download the arm64-v8a or Universal APK from LivelyDesk Download Hub or Ferric GitHub Releases (unified ${releaseManifest.FerricAndroid.tag}+) and check its SHA-256 against SHA256SUMS.txt.`,
              "Open the APK file on your Android device and allow package installation from your browser or file manager. If upgrading from an older debug APK, uninstall the debug app once first because official releases use the LivelyDesk release keystore.",
              "Grant Notification and Audio storage permissions (Scoped Storage via MediaStore or Folder picker; no root required).",
              "Open the You hub to connect Spotify (Free & Premium), YouTube Music, or OpenSubsonic/Navidrome, pick local folders in Settings & Storage, and optionally add Home Screen widgets."
            ]
          }
        ]
      },
      {
        "id": "ferric-android-features",
        "group": "ferric-android",
        "title": "Use Liquid Glass, Oboe 64-bit audio, Share Studio, and widgets",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Capability",
              "What to expect"
            ],
            "rows": [
              [
                "You Hub, HD covers & Queue",
                "Browse YouTube Music Home/Search/Smart Radio, sync Spotify (Free & Premium) and OpenSubsonic two-way, inspect w120-w1200 HD covers (4:3 crop), keep Queue played history + Refresh Up Next, and download tracks offline straight from the Full Player."
              ],
              [
                "64-bit Oboe DSP & Studio Equalizer",
                "Shared Rust audio core (ferric_mobile_ffi) outputting over Google Oboe (AAudio / OpenSL ES, SampleRateConversionQuality::Best) and AndroidX Media3 with 64-bit DirectForm1<f64> 10-band EQ, 24 AutoEq profiles, 256-tap Blackman-Harris sinc resampling, TPDF dither, stereo peak limiting, and opt-in ReplayGain."
              ],
              [
                "AGSL Liquid Glass & Themes",
                "API-gated single-pass AGSL RenderEffect convex lens refraction on Android 13+ with automatic LegacyFrostBlur frosted fallback on Android 9-12, four complete themes, and WCAG AA+ (>= 5.2:1) cover accents."
              ],
              [
                "Share Studio (Photo, Video, Poster)",
                "Create crystal PNG cards, beat-synced 10s-60s H.264/AAC MP4 lyric videos (9:16 & 1:1 with live preview & 64-bar waveform scrubber), and multi-card 3D Posters with adjustable 65%-105% Card Size, Custom BG, 6 ML Kit Behind-Subject cutout styles, and 9 vector effects (Stars, Hearts, Embers, Bokeh, Leaks, Prism, Grain, Beams, Confetti)."
              ],
              [
                "Three Home Screen Widgets",
                "Add Ferric Strip (4x1), Ferric Cover (2x2), or Ferric Glass (4x2) styled as Glass, Clear glass, Dark, Light, or Cover colour with launcher-native Chronometer ticking and live Windows Connect progress sync."
              ]
            ]
          }
        ]
      },
      {
        "id": "ferric-android-connect-updates",
        "group": "ferric-android",
        "title": "Pair Ferric Connect and update APKs in-app",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Open You > Ferric Connect and enable the persistent Connect On / Off toggle. Tap Scan QR to scan a Desktop QR code using Google Code Scanner (no camera permission prompt required) or scan from your system camera via ferric://pair deep-links.",
              "Approve the new peer once with 1-click TOFU Device Approval. Each paired device gets an isolated X25519 E2EE key stored encrypted in hardware-backed Android Keystore (AES-256-GCM) and can be revoked anytime under Trusted Devices.",
              "Play/pause, queue edits, likes, and speaker handoffs transfer over local Wi-Fi or ChaCha20-Poly1305 Cloud E2EE Relay, with automatic ConnectivityManager.NetworkCallback reconnect when switching networks.",
              "Open You > About Ferric to check for updates. Starting in v0.1.4, Android updates download with live progress directly inside the app, verify SHA-256 against SHA256SUMS.txt, and launch the Android installer without leaving the app."
            ]
          },
          {
            "kind": "note",
            "title": "Background & Recents behavior",
            "text": "Normal Home and app-switch playback continues smoothly through Media3 Foreground Service, while swiping Ferric away from Android Recents cleanly stops playback, releases audio focus, and exits the playback service."
          }
        ]
      },
      {
        "id": "troubleshooting",
        "group": "help",
        "title": "Match the symptom and collect diagnostics",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Symptom",
              "First check"
            ],
            "rows": [
              [
                "Preview changed, wallpaper did not",
                "Choose the intended display and Set wallpaper. Selection alone changes only the preview."
              ],
              [
                "Wallpaper is silent",
                "Check Sound: On/Off and whether the file contains audio. Only one stream can play sound."
              ],
              [
                "Wallpaper stopped moving",
                "Check manual pause, fullscreen or maximized windows, battery power, lock, and display sleep."
              ],
              [
                "Memory or CPU rises",
                "Check cache preparation and monitor count. Usage depends on media, resolution, and drivers; screenshots are not resource ceilings."
              ],
              [
                "Permissions",
                "Leave playback stopped. Do not run as administrator or disable Windows protections."
              ],
              [
                "Transparency does not activate",
                "Close competing taskbar tools, confirm Windows x64, and record the exact error."
              ],
              [
                "Connector is missing",
                "Check Taskbar connector, bottom docking, auto-hide off, and whether the window is maximized rather than fullscreen."
              ],
              [
                "Ferric lyrics missing or out of sync",
                "Check local .lrc sidecars and embedded tags first, confirm access to lrclib.net / api.lyrics.ovh, or adjust timing offset (-0.5s / +0.5s) in the Lyrics panel."
              ],
              [
                "Ferric Spotify sign-in stalls",
                "Close any leftover sign-in window and retry from Settings > Accounts (unified Spotify Free & Premium card). Ensure Microsoft Edge WebView2 Runtime is installed."
              ],
              [
                "Ferric Native Acrylic looks flat",
                "DirectComposition Acrylic works best on Windows 11 with Windows Transparency Effects enabled; switch themes under Settings > Appearance on Windows 10."
              ],
              [
                "Ferric Connect pairing or speaker handoff fails",
                "Verify Connect On is active on both Windows and Android, confirm the 1-click TOFU Device Approval prompt on first pairing, ensure neither peer was revoked in Trusted Devices, or scan the QR code again."
              ],
              [
                "Ferric Android APK won't install over an older build",
                "If upgrading from an older debug APK, uninstall the debug build once before installing the release-signed APK, and verify SHA256SUMS.txt (keystore 04c02b35...7fc5d)."
              ],
              [
                "Ferric Android Poster Behind Subject finds no subject",
                "Make sure the chosen photo has a clear person or foreground subject; ML Kit falls back to bundled Selfie Segmentation automatically if a custom subject model download is pending."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "TransparentBar saves startup diagnostics automatically capped at 64 KB here (for Ferric Desktop, use Copy System Info under Settings > About):"
          },
          {
            "kind": "code",
            "language": "text",
            "text": "%LOCALAPPDATA%\\TransparentBar\\startup.log"
          },
          {
            "kind": "p",
            "text": "From its application folder, this diagnostic command inspects XAML elements without changing their opacity:"
          },
          {
            "kind": "code",
            "language": "powershell",
            "text": ".\\transparentbar.exe --diagnose"
          },
          {
            "kind": "note",
            "title": "Review before sharing",
            "text": "Logs and paths may contain personal data, including usernames and local filenames. Review and redact a copy before sharing. Check screenshots for private information too; keep original diagnostics intact."
          }
        ]
      },
      {
        "id": "report-issue",
        "group": "help",
        "title": "Report a reproducible problem",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Check existing issues in the affected project before opening another report.",
              "Include the app version and OS details: Windows build from winver (for Desktop), portable BUILD.txt commit for TransparentBar, Copy System Info from Settings > About for Ferric Desktop, or Android OS version, ABI, and You > About Ferric version for Ferric Android.",
              "Describe expected behavior, actual behavior, exact errors, and steps to reproduce. Include monitor count and other taskbar tools. For WallpaperLive, add GPU and media format; for Ferric, note audio source (local codec, YouTube Music, Spotify, or Subsonic) and active theme.",
              "Attach only relevant, reviewed screenshots or diagnostics. Describe private media rather than uploading files you cannot share."
            ]
          },
          {
            "kind": "p",
            "text": "Mention whether behavior changed after a Windows or Android update, display reconnection, audio device change, or wallpaper change. These details help distinguish compatibility, media, and setup problems without discarding your data."
          },
          {
            "kind": "links",
            "items": [
              {
                "label": "WallpaperLive issues",
                "url": "https://github.com/Raflyf/WallpaperLive/issues"
              },
              {
                "label": "TransparentBar issues",
                "url": "https://github.com/Raflyf/TransparentBar/issues"
              },
              {
                "label": "Ferric & Ferric Android issues",
                "url": "https://github.com/Raflyf/Ferric/issues"
              }
            ]
          }
        ]
      },
      {
        "id": "licenses-build",
        "group": "help",
        "title": "Read licenses and build prerequisites",
        "blocks": [
          {
            "kind": "p",
            "text": "WallpaperLive uses GPL-3.0-or-later; TransparentBar, Ferric Desktop, and Ferric Android use MIT. Application licenses cover the software itself, not third-party wallpaper artwork or music tracks. Review dependency notices and each creator's terms separately. libmpv remains a separate decoder download for WallpaperLive."
          },
          {
            "kind": "table",
            "headings": [
              "Project",
              "Source build prerequisites"
            ],
            "rows": [
              [
                "WallpaperLive",
                "Rust toolchain with Windows linker prerequisites, plus WiX Toolset 3.14 via scripts\\Installer.ps1 for MSI packaging. Follow the build and Get-Decoder.ps1 scripts in its README."
              ],
              [
                "TransparentBar",
                "Rust stable, x86_64-pc-windows-msvc, Visual Studio C++ build tools, and Windows SDK. Installer packaging uses WiX Toolset v5 (.NET 8 SDK)."
              ],
              [
                "Ferric (Windows)",
                "Rust stable (x86_64-pc-windows-msvc), Visual Studio C++ build tools, Windows SDK, Python 3 (for PE hardening verification), and .\\scripts\\build-release.ps1 / WiX Toolset."
              ],
              [
                "Ferric Android",
                "Rust stable + cargo-ndk, Android SDK 36, Android NDK, and Java/Gradle via .\\scripts\\build-android.ps1 inside apps/ferric-android (produces 16 KB aligned dual APKs)."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Source builds are optional for installer and APK users. The linked READMEs describe packaging and contribution checks. Automated builds do not establish compatibility across every setup. Optional donations do not enable or restrict features; support pages open only when selected."
          },
          {
            "kind": "links",
            "items": [
              {
                "label": "WallpaperLive license",
                "url": "https://github.com/Raflyf/WallpaperLive/blob/main/LICENSE"
              },
              {
                "label": "WallpaperLive dependency notices",
                "url": "https://github.com/Raflyf/WallpaperLive/blob/main/THIRD_PARTY.md"
              },
              {
                "label": "WallpaperLive source build instructions",
                "url": "https://github.com/Raflyf/WallpaperLive/blob/main/README.md"
              },
              {
                "label": "TransparentBar license",
                "url": "https://github.com/Raflyf/TransparentBar/blob/main/LICENSE.md"
              },
              {
                "label": "TransparentBar source build instructions",
                "url": "https://github.com/Raflyf/TransparentBar/blob/main/README.md"
              },
              {
                "label": "Ferric license",
                "url": "https://github.com/Raflyf/Ferric/blob/main/LICENSE"
              },
              {
                "label": "Ferric & Android source build instructions",
                "url": "https://github.com/Raflyf/Ferric/blob/main/README.md"
              },
              {
                "label": "Ferric full CHANGELOG",
                "url": "https://github.com/Raflyf/Ferric/blob/main/CHANGELOG.md"
              },
              {
                "label": "WallpaperLive Code signing policy",
                "url": "https://github.com/Raflyf/WallpaperLive#code-signing-policy"
              },
              {
                "label": "WallpaperLive Privacy policy",
                "url": "https://github.com/Raflyf/WallpaperLive#privacy-policy"
              },
              {
                "label": "TransparentBar Code signing policy",
                "url": "https://github.com/Raflyf/TransparentBar#code-signing-policy"
              },
              {
                "label": "TransparentBar Privacy policy",
                "url": "https://github.com/Raflyf/TransparentBar#privacy-policy"
              },
              {
                "label": "Ferric Code signing policy",
                "url": "https://github.com/Raflyf/Ferric#code-signing-policy"
              },
              {
                "label": "Ferric Privacy policy",
                "url": "https://github.com/Raflyf/Ferric#privacy-policy"
              }
            ]
          }
        ]
      }
    ]
  },
  "id": {
    "title": "Panduan pengguna LivelyDesk",
    "summary": "Pasang WallpaperLive, TransparentBar, Ferric Desktop, dan Ferric Android, kelola media lokal, tampilan taskbar, audio Hi-Fi 64-bit, Share Studio, TOFU Connect, pembaruan, dan penanganan masalah.",
    "groups": {
      "start": "Sebelum memulai",
      "wallpaperlive": "WallpaperLive",
      "transparentbar": "TransparentBar",
      "ferric": "Ferric (Windows)",
      "ferric-android": "Ferric Android",
      "help": "Bantuan dan sumber"
    },
    "sections": [
      {
        "id": "overview",
        "group": "start",
        "title": "Pilih aplikasi LivelyDesk Anda",
        "blocks": [
          {
            "kind": "p",
            "text": "WallpaperLive memutar video, GIF, dan gambar lokal sebagai wallpaper desktop Windows. TransparentBar menghilangkan latar taskbar tanpa memindahkan ikon dan kontrol Windows. Ferric (Windows) dan Ferric Android berbagi engine audio murni Rust 64-bit untuk folder lossless lokal, sinkronisasi dua arah Spotify (Free & Premium) dan YouTube Music, OpenSubsonic/Navidrome, lirik tersinkron, Share Studio, serta handoff E2EE Ferric Connect. Panduan LivelyDesk ini mencakup keempat rilis tersebut."
          },
          {
            "kind": "p",
            "text": "WallpaperLive adalah pemutar, bukan galeri unduhan wallpaper, dan Ferric tidak menyertakan berkas musik berhak cipta. Kedua pustaka berisi file lokal yang Anda impor atau akun yang Anda pilih untuk ditautkan. Gunakan media yang boleh Anda pakai, simpan secara lokal, lalu impor hanya file tepercaya. Tautan unduhan berikut hanya menyediakan aplikasi."
          },
          {
            "kind": "links",
            "items": [
              {
                "label": "Unduh WallpaperLive dari GitHub Releases",
                "url": "https://github.com/Raflyf/WallpaperLive/releases/latest"
              },
              {
                "label": "Unduh TransparentBar dari GitHub Releases",
                "url": "https://github.com/Raflyf/TransparentBar/releases/latest"
              },
              {
                "label": "Unduh Ferric (Windows & Android) dari GitHub Releases",
                "url": "https://github.com/Raflyf/Ferric/releases/latest"
              }
            ]
          }
        ]
      },
      {
        "id": "requirements",
        "group": "start",
        "title": "Periksa persyaratan dan keamanan",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Persyaratan",
              "WallpaperLive",
              "TransparentBar",
              "Ferric (Windows)",
              "Ferric Android"
            ],
            "rows": [
              [
                "Sistem operasi",
                "Windows 10 atau 11, x64",
                "Windows 10 atau 11, x64; ARM64 tidak didukung",
                "Windows 10 atau 11, x64 (Native Acrylic optimal di Windows 11)",
                "Android 9.0 (API 28) ke atas (optik AGSL di Android 13+; LegacyFrostBlur di Android 9-12)"
              ],
              [
                "Hak akses & tanda tangan",
                "MSI per pengguna tanpa hak administrator (unsigned)",
                "Penggunaan biasa tidak memerlukan akses administrator (unsigned)",
                "MSI per pengguna atau ZIP portable tanpa hak admin (unsigned)",
                "Instalasi APK standar; bertanda tangan keystore rilis (04c02b35...7fc5d)"
              ],
              [
                "Komponen pemutaran",
                "Decoder libmpv terpisah; wallpaper tidak disertakan",
                "Aplikasi native dengan bridge DLL berversi",
                "UI DirectX 11 + engine audio dual-deck WASAPI 64-bit murni Rust; tanpa Electron",
                "Jetpack Compose + Media3 + core Oboe (AAudio / OpenSL ES) 64-bit murni Rust"
              ]
            ]
          },
          {
            "kind": "note",
            "title": "Aplikasi Windows tanpa tanda tangan digital vs. APK Android bertanda tangan",
            "text": "Rilis resmi Windows untuk WallpaperLive, TransparentBar, dan Ferric Desktop saat ini bersifat unsigned (belum memakai sertifikat Authenticode; Windows dapat menampilkan peringatan SmartScreen). Sementara itu, APK resmi Ferric Android SUDAH ditandatangani dengan keystore LivelyDesk (Cert SHA-256 04c02b35...7fc5d). Unduh hanya dari situs LivelyDesk / halaman GitHub Releases resmi, cocokkan hash SHA256SUMS.txt sebelum memasang, biarkan antivirus dan perlindungan Windows aktif, dan jangan jalankan aplikasi Windows sebagai administrator."
          },
          {
            "kind": "p",
            "text": "WallpaperLive memproses media dengan hak akses pengguna Anda, tanpa sandbox. Media rusak dapat membuat aplikasi berhenti. Build Windows, driver, HDR, penyambungan ulang layar, dan shell pihak ketiga dapat memengaruhi desktop atau taskbar."
          }
        ]
      },
      {
        "id": "wallpaperlive-install",
        "group": "wallpaperlive",
        "title": "Pasang WallpaperLive dan decoder",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              `Buka WallpaperLive Releases dan unduh pemasang MSI Windows x64 (${releaseManifest.WallpaperLive.installerName}). Simpan dalam folder khusus tanpa DLL lain yang tidak terkait.`,
              "Jalankan Setup sebagai pengguna Windows biasa tanpa hak administrator; pemasang MSI itu sendiri tidak mengirim permintaan jaringan.",
              "Saat menerapkan video tanpa libmpv-2.dll, tinjau dialog persetujuan Acrylic di dalam aplikasi lalu konfirmasi untuk mengunduh serta memverifikasi decoder resmi secara otomatis (atau jalankan scripts\\Get-Decoder.ps1 sekali).",
              "Selesaikan Setup, buka WallpaperLive dari Start menu, lalu buka Settings dan baca Version (nilai ini diambil dari build aplikasi, bukan nama file pemasang)."
            ]
          },
          {
            "kind": "note",
            "title": "Pemasangan offline",
            "text": "Jika ingin menyiapkan decoder secara offline, unduh arsip upstream berikut secara terpisah, ubah namanya menjadi mpv-dev.7z, lalu letakkan di samping pemasang sebelum membuka aplikasi (atau jalankan scripts\\Get-Decoder.ps1 sekali). WallpaperLive memeriksa nilai SHA-256 arsip dan DLL sebelum ekstraksi."
          },
          {
            "kind": "links",
            "items": [
              {
                "label": "Arsip decoder yang dirujuk README sumber",
                "url": "https://github.com/shinchiro/mpv-winbuild-cmake/releases/download/20261107/mpv-dev-x86_64-20261107-git-9028187538.7z"
              }
            ]
          }
        ]
      },
      {
        "id": "wallpaperlive-first-wallpaper",
        "group": "wallpaperlive",
        "title": "Terapkan wallpaper pertama",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Simpan video, GIF, atau gambar tepercaya di PC. Periksa lisensi pembuatnya sebelum digunakan.",
              "Pilih Add wallpaper untuk satu file atau Add folder untuk mengimpor folder beserta subfoldernya.",
              "Pilih thumbnail di Library. Pilihan ini mengubah pratinjau, bukan wallpaper yang sedang diputar.",
              "Pilih satu layar atau All displays, tentukan Placement, lalu pilih Set wallpaper.",
              "Biarkan Sound nonaktif untuk pemutaran senyap, atau aktifkan untuk file yang memiliki trek audio."
            ]
          },
          {
            "kind": "p",
            "text": "Pemilih file menerima MP4, GIF, MKV, WebM, MOV, AVI, MPG, MPEG, M4V, APNG, PNG, JPG, JPEG, BMP, dan WebP. Ekstensi yang diterima belum memastikan kompatibilitas codec; pemutaran tetap bergantung pada libmpv dan GPU Anda."
          },
          {
            "kind": "note",
            "title": "Hanya media lokal",
            "text": "URL, jalur jaringan, playlist, dan file executable tidak diterima. Peroleh media yang kompatibel secara terpisah sebelum mengimpornya."
          }
        ]
      },
      {
        "id": "wallpaperlive-library",
        "group": "wallpaperlive",
        "title": "Cari dan kelola isi Library",
        "blocks": [
          {
            "kind": "p",
            "text": "Library mendukung hingga 4096 entri dan menampilkan sembilan thumbnail per halaman. Membuka panel menjalankan sinkronisasi ringan terbatas laju untuk mendeteksi media baru pada folder Add folder dan membersihkan file terhapus di drive terpasang. Pencarian nama file peka filter folder aktif, mendukung urutan terbaru / A-Z / Z-A, serta navigasi Space dan panah kiri/kanan."
          },
          {
            "kind": "table",
            "headings": [
              "Tindakan",
              "Hasil"
            ],
            "rows": [
              [
                "Select all",
                "Memilih entri dalam filter aktif. Gunakan Ctrl-click untuk memilih file satu per satu."
              ],
              [
                "Remove",
                "Meminta konfirmasi jumlah entri, lalu menghapus entri Library tanpa menghapus media asli."
              ],
              [
                "Retry thumbnail",
                "Klik kanan pratinjau yang gagal, lalu coba lagi pembuatan thumbnail."
              ],
              [
                "Where to find wallpapers",
                "Membuka panel berisi tautan penelusuran pihak ketiga, bukan pengunduh."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Tautan pihak ketiga membuka browser dan bukan jaminan keamanan. Periksa lisensi serta asal media sebelum mengimpor. Back to Library atau Escape kembali dari panel tersebut dengan filter, pilihan, dan halaman tetap tersimpan."
          }
        ]
      },
      {
        "id": "wallpaperlive-displays",
        "group": "wallpaperlive",
        "title": "Atur wallpaper di beberapa layar",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Pilih thumbnail dan satu layar, lalu pilih Set wallpaper untuk mengganti wallpaper layar itu tanpa menghentikan layar lainnya.",
              "Pilih All displays dan Set wallpaper jika semua layar ingin menggunakan file yang sama.",
              "Ulangi pengaturan per layar jika setiap monitor ingin menggunakan file berbeda."
            ]
          },
          {
            "kind": "note",
            "title": "Pemutar terpisah",
            "text": "Setiap layar aktif memiliki decoder sendiri. Penambahan layar dapat meningkatkan penggunaan memori dan GPU, meskipun file sama. Pemutaran antar layar tidak dijamin selalu sinkron pada setiap frame."
          },
          {
            "kind": "p",
            "text": "Pembaruan dari versi pengaturan 1-3 mempertahankan monitor yang tersimpan, atau memakai layar utama jika nama monitor belum tersimpan. Migrasi tidak mengaktifkan All displays. Versi pengaturan 4 menyimpan penetapan wallpaper per monitor."
          }
        ]
      },
      {
        "id": "wallpaperlive-playback",
        "group": "wallpaperlive",
        "title": "Atur posisi, FPS, suara, dan jeda",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Kontrol",
              "Perilaku"
            ],
            "rows": [
              [
                "Fill / Fit",
                "Fill memotong gambar agar memenuhi layar. Fit menampilkan seluruh frame."
              ],
              [
                "FPS",
                "Pilih 24, 30, 45, atau 60. Perubahan berlaku pada pemutar aktif tanpa memuat ulang atau membuat cache baru."
              ],
              [
                "Quality",
                "Pilih Native (media asli utuh tanpa konversi cache), High, Optimize, Medium, atau Low (batas 720p) di samping FPS pada Library."
              ],
              [
                "Preferensi GPU",
                "Pilih Auto (mengutamakan GPU dedicated yang terdeteksi), High Performance, atau Power Saving di Library untuk rendering pemutaran dan encoding cache."
              ],
              [
                "Acrylic blur",
                "Ubah tampilan jendela panel di Settings antara Smoked Ink Black (#111111) Acrylic transparan atau mode solid tajam."
              ],
              [
                "Day Clock",
                "Tab opsional Desktop Day Clock dengan tipografi Anurati, pemilih warna HSV dan input hex beserta tombol Confirm, format 12h/24h, kontrol ukuran/opasitas, serta penempatan di belakang ikon desktop."
              ],
              [
                "Open TransparentBar",
                "Kontroler Named Pipe langsung (\\\\.\\pipe\\Raflyf.TransparentBar.Menu.v1) di Settings WallpaperLive yang membaca daftar opsi dan status centang TransparentBar secara real-time (fallback pada versi pra-v0.2.8)."
              ],
              [
                "Slideshow",
                "Pemilih rotasi playlist di Settings (Off, Every 5 min, 15 min, 30 min, 1 hour) secara berurutan atau acak CSPRNG hanya selama pemutaran aktif."
              ],
              [
                "Sound & Volume %",
                "Pemilih volume Acrylic ringkas (Off (Muted), 15%, 30%, 50%, 75%, 100%); maksimal satu aliran memutar audio. Menu tray menjaga tingkat volume terpilih."
              ],
              [
                "Pause/Resume",
                "Kontrol pemutaran manual berlaku untuk semua layar."
              ],
              [
                "Stop",
                "Menghapus semua wallpaper bergerak tanpa mengubah pengaturan wallpaper statis Windows."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "FPS merupakan batas, bukan interpolasi atau pengatur kecepatan pemutaran. Gambar statis (PNG, JPG, BMP, WebP) melewati filter FPS dan memarkir libmpv setelah frame tampil agar GPU nol wakeup saat diam. Decoding video mengutamakan GPU dedicated yang terdeteksi."
          },
          {
            "kind": "note",
            "title": "Jeda otomatis",
            "text": "Aplikasi fullscreen atau maximized menjeda wallpaper pada layarnya secara terpisah. Pilih Always (on battery) vs Battery Saver only di samping Pause on battery, ditambah pemicu kunci sesi, layar tidur, dan sistem suspend. Frame terakhir serta decoder tetap terpasang agar cepat lanjut kembali."
          }
        ]
      },
      {
        "id": "wallpaperlive-cache",
        "group": "wallpaperlive",
        "title": "Pahami dan kelola cache video",
        "blocks": [
          {
            "kind": "p",
            "text": "Video SDR beresolusi besar diputar dari file asli saat satu worker latar memangkas kelebihan frame sebelum penskalaan dan menyandikan salinan H.264/AAC MP4 ukuran layar sesuai preset Quality yang dipilih (Native melewati konversi cache; High, Optimize, Medium, dan Low membuat salinan terpisah per preset). Perangkat yang mendukung memakai encoder GPU h264_nvenc, h264_amf, atau h264_qsv dari decode CPU (agar terhindar dari jeda readback GPU) sesuai preferensi GPU, lalu fallback otomatis ke CPU multi-thread libx264. Sumber kecil tidak diperbesar. HDR dan gambar animasi menggunakan file asli."
          },
          {
            "kind": "table",
            "headings": [
              "Batas",
              "Nilai"
            ],
            "rows": [
              [
                "Video yang memenuhi syarat",
                "Video berdurasi terbatas hingga satu jam dan 16 GiB"
              ],
              [
                "Batas penghentian konversi",
                "15 menit atau 512 MiB per hasil"
              ],
              [
                "Kapasitas cache",
                "2 GiB; tidak ada penghapusan otomatis"
              ],
              [
                "Profil laju cache",
                "Laju sumber dibatasi 60 FPS, terpisah dari batas pemutaran"
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Settings menyediakan kontrol cache dan membersihkan cache yang tidak terpakai setelah konfirmasi, sementara baris status bawah menampilkan spesifikasi media aktif. Pembersihan ini melindungi media impor, file asli aktif, serta hasil cache aktif atau menunggu. Jika salinan baru tidak muat, file asli tetap diputar. Lokasi cache:"
          },
          {
            "kind": "code",
            "language": "text",
            "text": "%LOCALAPPDATA%\\WallpaperLive\\video-cache"
          },
          {
            "kind": "p",
            "text": "Jeda membatalkan atau menunda konversi. Pekerjaan yang belum selesai dimulai ulang setelah pemutaran dilanjutkan; salinan selesai menunggu sedikitnya dua detik sebelum beralih dekat posisi saat itu. File parsial yang dibatalkan tidak diputar. Persiapan dapat memakai lebih banyak sumber daya daripada pemutaran cache."
          }
        ]
      },
      {
        "id": "wallpaperlive-tray-updates",
        "group": "wallpaperlive",
        "title": "Gunakan tray, startup, dan pembaruan",
        "blocks": [
          {
            "kind": "p",
            "text": "Menutup panel mempertahankan pemutaran di tray jika tray tersedia. Pause/Resume dan Stop tetap tersedia di sana; Exit menutup aplikasi. Tray mengikuti tampilan terang atau gelap Windows dan memakai menu sistem native dalam mode kontras tinggi."
          },
          {
            "kind": "p",
            "text": "Start with Windows bersifat pilihan. Aktifkan hanya jika WallpaperLive perlu berjalan bersama Windows; Setup tidak mengaktifkannya untuk Anda."
          },
          {
            "kind": "ol",
            "items": [
              "Baca Version yang terpasang di Settings sebelum memeriksa pembaruan.",
              "Pilih Check for updates di Settings atau menu tray (atau atur pemeriksaan pembaruan otomatis saat aplikasi dibuka).",
              "Jika tersedia rilis baru, gunakan notifikasi Acrylic di dalam aplikasi: What's new membuka halaman rilis, sedangkan Update mengunduh pemasang MSI resmi dan SHA256SUMS.txt dengan verifikasi SHA-256 sebelum menjalankan Setup.",
              "Perbarui langsung dengan MSI terverifikasi ke folder pengguna Anda sembari mempertahankan library, pengaturan, dan cache."
            ]
          }
        ]
      },
      {
        "id": "wallpaperlive-data",
        "group": "wallpaperlive",
        "title": "Simpan media dan rencanakan penghapusan aplikasi",
        "blocks": [
          {
            "kind": "p",
            "text": "File asli yang diimpor tetap berada di tempat Anda menyimpannya. Menghapus entri Library berbeda dari menghapus file. Salinan cache terpisah dari file asli. Migrasi pengaturan yang dijelaskan sumber mempertahankan media, preferensi, dan direktori cache yang sudah ada."
          },
          {
            "kind": "ol",
            "items": [
              "Sebelum menghapus aplikasi, pilih Stop untuk menghentikan wallpaper bergerak, lalu Exit untuk menutup aplikasi (atau biarkan pemasang MSI menutupnya secara aman).",
              "Simpan media asli di folder Anda; menghapus entri Library atau mencopot aplikasi tidak menghapus file media asli Anda."
            ]
          },
          {
            "kind": "note",
            "title": "Pembersihan uninstall dan penyimpanan data",
            "text": "Pembaruan MSI mempertahankan pengaturan, entri library, cache video, dan status startup. Uninstall MSI penuh menghapus folder instalasi (termasuk runtime\\libmpv-2.dll dan updates\\), %LOCALAPPDATA%\\WallpaperLive (settings.ini dan video-cache\\), entri startup HKCU Run, serta kunci registri HKCU\\Software\\Raflyf\\WallpaperLive."
          }
        ]
      },
      {
        "id": "transparentbar-install",
        "group": "transparentbar",
        "title": "Pasang atau jalankan TransparentBar portable",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Paket",
              "Kegunaan"
            ],
            "rows": [
              [
                "Installer",
                "Pemasangan per akun dengan integrasi Start Menu dan entri uninstall standar."
              ],
              [
                "Portable ZIP",
                "Berjalan tanpa pemasangan. Ekstrak seluruh arsip ke folder permanen."
              ]
            ]
          },
          {
            "kind": "ol",
            "items": [
              "Buka TransparentBar Releases, lalu pilih pemasang atau ZIP portable Windows x64.",
              "Tutup alat kustomisasi taskbar lain, lalu buka TransparentBar.",
              "Klik ikon system tray di dekat jam. Buka menu ikon tersembunyi jika ikon tidak terlihat."
            ]
          },
          {
            "kind": "p",
            "text": "Simpan executable portable bersama bridge DLL berversinya. Membuka aplikasi lagi akan membuka menu instance yang sudah berjalan. Label tray memakai bahasa Inggris, mendukung navigasi keyboard, dan mengikuti tema terang atau gelap Windows."
          },
          {
            "kind": "note",
            "title": "Kompatibilitas",
            "text": "TransparentBar masih merupakan rilis awal. Pembaruan Windows dan shell pihak ketiga dapat mengubah perilakunya. Periksa penggunaan beberapa monitor pada konfigurasi Windows Anda sendiri."
          }
        ]
      },
      {
        "id": "transparentbar-connector",
        "group": "transparentbar",
        "title": "Atur Solid on maximize, Pause, dan konektor",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Opsi tray",
              "Efek"
            ],
            "rows": [
              [
                "Pause transparency",
                "Mengembalikan seluruh taskbar ke tampilan solid Windows sementara dan menghentikan timer/hook konektor tanpa keluar aplikasi."
              ],
              [
                "Solid on maximized window",
                "Mengembalikan taskbar solid secara terpisah per monitor saat monitor tersebut menampilkan jendela aplikasi maximized, sambil menyembunyikan konektornya."
              ],
              [
                "Taskbar connector",
                "Mengaktifkan atau menonaktifkan strip gradasi lembut pada tepi bawah jendela maximized."
              ],
              [
                "Dynamic Menu IPC",
                "Membagikan daftar menu tray real-time melalui Named Pipe per pengguna (\\\\.\\pipe\\Raflyf.TransparentBar.Menu.v1) ke aplikasi pendamping seperti WallpaperLive."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Saat aktif, konektor mengikuti pita tipis di tepi bawah jendela maximized dengan pengambilan sampel 16 ms saat aktif, 64 ms saat tenang, dan 250 ms saat statis disertai skip frame identik. Piksel sampel tetap berada di memori dan tidak disimpan atau diunggah."
          },
          {
            "kind": "note",
            "title": "Posisi yang didukung",
            "text": "Taskbar utama dan sekunder harus berada di bawah dengan auto-hide nonaktif. Jendela fullscreen, monitor solid maximized, dan posisi tidak didukung menyembunyikan konektor. DPI monitor menentukan ukuran; tinggi dibatasi 55% dari taskbar tipis dan lebar hingga 1920 px."
          },
          {
            "kind": "p",
            "text": "Pengambilan sampel berhenti saat layar tidur atau sesi terkunci. Saat diam, dijeda, atau nonaktif, jendela overlay tidak dialokasikan dan timer konektor berhenti."
          }
        ]
      },
      {
        "id": "transparentbar-maintenance",
        "group": "transparentbar",
        "title": "Kelola startup, pembaruan, dan pemulihan",
        "blocks": [
          {
            "kind": "p",
            "text": "Run at sign-in mengatur startup dan awalnya nonaktif. Setelah memindahkan folder portable, nonaktifkan lalu aktifkan kembali startup dari lokasi barunya."
          },
          {
            "kind": "p",
            "text": "Check updates at launch mengatur pemeriksaan pembaruan otomatis saat aplikasi dimulai. Check for updates memulai pemeriksaan manual; Update available membuka halaman rilis terbaru. About / license menampilkan versi serta lisensi, dan Buy me a coffee terbuka hanya saat dipilih."
          },
          {
            "kind": "ol",
            "items": [
              "Pilih Exit untuk memulihkan tampilan taskbar yang tersimpan sebelum menutup atau menghapus aplikasi.",
              `Untuk pembaruan melalui pemasang MSI, jalankan MSI baru (${releaseManifest.TransparentBar.installerName}). Pemasang menutup instance aktif, memulihkan tampilan tersimpan, mempertahankan DLL bridge berversi yang sedang dimuat agar Explorer tidak perlu restart, dan membersihkan DLL lama yang tidak terkunci saat aplikasi dimulai.`,
              "Untuk paket terpasang, gunakan entri uninstall standar saat menghapusnya. Tetap simpan file paket portable bersama selama masih digunakan."
            ]
          },
          {
            "kind": "note",
            "title": "Kesalahan pemulihan",
            "text": "Jika Windows menolak pemulihan, aplikasi melaporkan kesalahan dan mempertahankan keadaan tersimpan. Bridge XAML tetap dimuat selama sesi Explorer tersebut; DLL berversi memungkinkan pembaruan tanpa menimpa biner yang sedang dimuat. TransparentBar tidak mengganti file sistem Windows."
          }
        ]
      },
      {
        "id": "ferric-install",
        "group": "ferric",
        "title": "Pasang atau jalankan Ferric portable",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Paket",
              "Kegunaan"
            ],
            "rows": [
              [
                `Pemasang Windows (${releaseManifest.Ferric.installerName})`,
                "Pemasangan per pengguna, pintasan Start Menu (AppUserModelID), dan uninstall bersih hingga ke akar."
              ],
              [
                `ZIP portable (${releaseManifest.Ferric.portableName})`,
                "Berjalan tanpa pemasangan. Ekstrak seluruh arsip ke folder permanen."
              ],
              [
                "Manifes SHA-256 (SHA256SUMS.txt)",
                "Manifes checksum rilis terpadu untuk memverifikasi paket Windows dan Android sebelum dijalankan."
              ]
            ]
          },
          {
            "kind": "ol",
            "items": [
              `Buka Ferric Releases (rilis terpadu ${releaseManifest.Ferric.tag}+), unduh pemasang MSI Windows x64 atau ZIP portable, lalu cocokkan digest SHA-256 dengan SHA256SUMS.txt.`,
              "Jalankan Setup sebagai pengguna Windows biasa tanpa hak administrator, atau ekstrak ZIP portable ke folder permanen.",
              "Buka Ferric. Masuk melalui Settings > Accounts menggunakan akun Spotify (Free & Premium) atau YouTube Music untuk sinkronisasi dua arah library dan playlist (atau hubungkan OpenSubsonic/Navidrome lengkap dengan tombol Disconnect), serta tambahkan folder musik lokal lewat Settings > Storage."
            ]
          },
          {
            "kind": "note",
            "title": "Sinkronisasi cloud dua arah & tetap bebas tanpa login",
            "text": "Masuk memakai akun Spotify (Free maupun Premium) atau YouTube Music otomatis menyinkronkan Liked Songs, playlist, pembuatan, ubah nama, penghapusan, dan aksi Sync to Account dua arah ke akun cloud Anda dengan token terenkripsi Windows DPAPI (CryptProtectData). Anda tetap dapat memutar folder audio lossless lokal atau menjelajahi feed publik YouTube Music tanpa login."
          }
        ]
      },
      {
        "id": "ferric-playback",
        "group": "ferric",
        "title": "Atur pemutaran, DSP 64-bit, output WASAPI, dan lirik",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Fitur",
              "Perilaku"
            ],
            "rows": [
              [
                "Sinkronisasi Spotify dua arah & pustaka terpadu",
                "Login langsung memakai akun Spotify (Free maupun Premium, tanpa API key) atau YouTube Music di Settings > Accounts untuk menyinkronkan dua arah Liked Songs, playlist (+ Create, Save Playlist, Save Queue, ubah nama/hapus, deduplikasi, Sync to Account), dan Recommended Stations bersama folder lokal FLAC, MP3, AAC/M4A, ALAC, Ogg Vorbis, Opus, WAV, dan AIFF, OpenSubsonic/Navidrome (dengan Disconnect), Refresh Up Next, Playlist Detail Sort/Deduplicate, serta impor URL publik atau .m3u/.csv."
              ],
              [
                "Pemilih output WASAPI & alat antrean",
                "Pilih System Default atau ganti langsung perangkat headphone, speaker, USB DAC, dan Bluetooth di Settings > Playback (Refresh, tombol cycle, dan chip perangkat) tanpa memutus pemutaran, dengan fallback otomatis jika terputus. Simpan atau salin antrean aktif lewat panel kanan Queue."
              ],
              [
                "Engine audio dual-deck 64-bit",
                "Pemutaran album gapless murni Rust dengan resampling sinc 256-tap Blackman-Harris, dither TPDF, peak limiter stereo-linked, auto-crossfade Automix 0-12 detik (140 Hz Bass-Swap, S-Curve Velvet, Equal-Power), ReplayGain opt-in (mati bawaan mulai v0.1.4; mendukung REPLAYGAIN_TRACK_GAIN & YTM loudnessDb), Mono downmix, Sleep Timer, dan Playback Speed (0.75x-1.5x)."
              ],
              [
                "EQ parametrik 10-band 64-bit",
                "Equalizer biquad DirectForm1<f64> 64-bit (FerricEqGraph) yang menyatu dengan Native Acrylic beserta 24 profil headphone AutoEq bawaan, preamp trim, dan impor/ekspor Equalizer APO .txt."
              ],
              [
                "Lirik tersinkron & sampul HD",
                "Pencarian 4 tahap (.lrc lokal, tag tertanam, LRCLIB, Lyrics.ovh), geser waktu (-0.5s / +0.5s), Fullscreen Lyrics berlatar aurora dengan telemetri jalur sinyal dan ikon hati Like, 3 worker sampul beresolusi w600 HD, serta klip video musik HD opsional."
              ],
              [
                "Pintasan keyboard & Powerbar",
                "Space (play/pause), Shift+Left / Shift+Right (sebelumnya/berikutnya), M (bisu), S (acak), R (ulang), L (panel lirik), F (fullscreen lyrics), Ctrl+K (command palette), Ctrl+P (Powerbar: Copy Song/Playlist Link, Save Queue, About & Updates), Ctrl+Shift+C (salin tautan lagu/playlist), Ctrl - / Ctrl + / Ctrl 0 (zoom UI), Esc (tutup overlay)."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Eksplorasi online memuat rak dari music.youtube.com (ditambah Spotify Pathfinder bila masuk akun Spotify) dan memutar stream melalui www.youtube.com serta *.googlevideo.com saat lagu diputar."
          }
        ]
      },
      {
        "id": "ferric-appearance",
        "group": "ferric",
        "title": "Sesuaikan tema, EQ Acrylic, Discord RPC, dan Ferric Connect",
        "blocks": [
          {
            "kind": "p",
            "text": "Buka Settings > Appearance untuk beralih antara AMOLED Black (bawaan), Native Acrylic, Obsidian Studio, dan Warm Cream Light. Grafik EQ 10-band FerricEqGraph menyatu langsung dengan Native Acrylic dan tint sampul adaptif. Atur opasitas dan tint kaca melalui pemilih warna HSV GPU, aktifkan Adaptive Artwork Accent atau Adaptive Acrylic Tint yang menjaga kontras WCAG AA, atau impor/ekspor preset .ferric-theme.json."
          },
          {
            "kind": "table",
            "headings": [
              "Integrasi",
              "Yang perlu diketahui"
            ],
            "rows": [
              [
                "Windows SMTC",
                "Menampilkan sampul album, posisi timeline real-time, dan dukungan seek pada Quick Settings Windows, Nusa Pro, NotchPixel, dan ModernFlyouts."
              ],
              [
                "Taskbar & system tray",
                "Menyediakan tombol media pada thumbnail taskbar (Prev / Play-Pause / Next) dan menu tray gelap/terang mengikuti tema Windows. Meminimalkan ke tray memangkas working set otomatis (tercatat 13.3 MB pada tangkapan Task Manager v0.1.1; 6.5-17.1 MB lintas ganti lagu)."
              ],
              [
                "Kebijakan GPU hybrid",
                "Pemilihan adaptor DirectX 11 mengutamakan iGPU agar GPU diskrit NVIDIA/AMD pada laptop tetap tidur (0 DLL NVIDIA termuat saat uji idle)."
              ],
              [
                "Discord Rich Presence",
                "IPC Discord lokal opsional (\\\\.\\pipe\\discord-ipc-0..9) di Settings > Integrations dengan opsi Show Listen Button (otomatis disembunyikan saat Hide Track Details aktif)."
              ],
              [
                "Ferric Connect (TOFU X25519)",
                "Sinkronisasi antrean, like, dan handoff speaker dua arah dengan Ferric Android via LAN (port UDP 43821) maupun ChaCha20-Poly1305 Cloud E2EE Relay. Dikontrol lewat toggle persisten Connect On / Off, persetujuan TOFU Device Approval 1-klik dengan kunci X25519 per perangkat terenkripsi DPAPI, pencabutan di Trusted Devices, dan pairing QR Reed-Solomon."
              ]
            ]
          }
        ]
      },
      {
        "id": "ferric-updates-data",
        "group": "ferric",
        "title": "Kelola pembaruan, penyimpanan data, dan uninstall bersih",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Buka Settings > About untuk melihat versi terpasang, menyalin informasi sistem lewat Copy System Info, mengatur cek pembaruan otomatis saat startup, atau menekan Check for Updates secara manual.",
              "Jika rilis baru tersedia, pembaruan baru diunduh setelah Anda menekan Update Now dari host rilis GitHub dan diverifikasi dengan SHA256SUMS.txt.",
              "Upgrade MSI menutup instance aktif atau yang berjalan di tray dengan aman sembari mempertahankan database SQLite, preset EQ, Trusted Devices, dan tema Anda."
            ]
          },
          {
            "kind": "p",
            "text": "Ferric menyimpan database SQLite lokal, pengaturan, cache sampul, dan cache stream di lokasi berikut:"
          },
          {
            "kind": "code",
            "language": "text",
            "text": "%LOCALAPPDATA%\\LivelyDesk\\Ferric"
          },
          {
            "kind": "note",
            "title": "Uninstall bersih",
            "text": "Uninstall penuh melalui Windows Apps menutup proses Ferric yang berjalan dan menghapus biner aplikasi, %LOCALAPPDATA%\\LivelyDesk\\Ferric, serta profil sementara login Spotify (%TEMP%\\ferric-spotify-browser-*) tanpa menyentuh WallpaperLive, TransparentBar, maupun folder musik lokal asli Anda."
          }
        ]
      },
      {
        "id": "ferric-android-install",
        "group": "ferric-android",
        "title": "Pasang Ferric Android dan pilih APK yang sesuai",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Paket",
              "Kegunaan"
            ],
            "rows": [
              [
                `APK arm64-v8a (${releaseManifest.FerricAndroid.installerName})`,
                `Build ringkas yang disarankan (${releaseManifest.FerricAndroid.installerSizeMb}) untuk mayoritas ponsel Android 64-bit modern pada Android 9+ (API 28+). Sudah 16 KB ELF page-aligned untuk Android 15+.`
              ],
              [
                `APK Universal (${releaseManifest.FerricAndroid.portableName})`,
                `Build kompatibilitas luas (${releaseManifest.FerricAndroid.portableSizeMb}) yang memuat arm64-v8a, armeabi-v7a, dan x86_64.`
              ],
              [
                "Manifes SHA-256 (SHA256SUMS.txt)",
                "Manifes checksum terpadu untuk memverifikasi APK rilis bertanda tangan keystore 04c02b35...7fc5d (CN=Rafly Firmansyah, OU=Ferric, O=LivelyDesk, C=ID)."
              ]
            ]
          },
          {
            "kind": "ol",
            "items": [
              `Unduh APK arm64-v8a atau Universal dari Download Hub LivelyDesk atau Ferric GitHub Releases (rilis terpadu ${releaseManifest.FerricAndroid.tag}+), lalu cocokkan SHA-256 dengan SHA256SUMS.txt.`,
              "Buka berkas APK di ponsel Android Anda dan izinkan pemasangan dari browser atau file manager. Jika sebelumnya memakai build debug, uninstall versi debug sekali terlebih dahulu sebelum memasang APK rilis bertanda tangan keystore resmi.",
              "Berikan izin Notifikasi dan akses Audio (Scoped Storage via MediaStore atau Folder picker; tanpa perlu root).",
              "Buka tab You untuk login Spotify (Free & Premium), YouTube Music, atau OpenSubsonic/Navidrome, pilih folder musik lokal di Settings & Storage, dan tambahkan widget layar utama bila diinginkan."
            ]
          }
        ]
      },
      {
        "id": "ferric-android-features",
        "group": "ferric-android",
        "title": "Gunakan Liquid Glass, audio Oboe 64-bit, Share Studio, dan widget",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Kemampuan",
              "Yang bisa dilakukan"
            ],
            "rows": [
              [
                "You Hub, sampul HD & Queue",
                "Jelajahi YouTube Music Home/Search/Smart Radio, sinkronisasi dua arah Spotify (Free & Premium) serta OpenSubsonic, tampilkan sampul HD w120-w1200 (crop 4:3), simpan riwayat lagu di Queue + Refresh Up Next, dan unduh lagu offline langsung dari Full Player."
              ],
              [
                "DSP Oboe 64-bit & Studio Equalizer",
                "Core audio Rust bersama (ferric_mobile_ffi) lewat Google Oboe (AAudio / OpenSL ES, SampleRateConversionQuality::Best) dan AndroidX Media3 dengan EQ 10-band DirectForm1<f64> 64-bit, 24 profil AutoEq, resampling sinc 256-tap Blackman-Harris, dither TPDF, peak limiter stereo, dan ReplayGain opt-in."
              ],
              [
                "AGSL Liquid Glass & Tema",
                "Efek refraksi lensa cembung AGSL RenderEffect satu pass di Android 13+ dengan fallback LegacyFrostBlur halus di Android 9-12, empat tema lengkap, dan aksen warna WCAG AA+ (>= 5.2:1)."
              ],
              [
                "Share Studio (Photo, Video, Poster)",
                "Buat kartu Photo PNG kristal, video lirik H.264/AAC MP4 10-60 dtk (9:16 & 1:1 lengkap dengan pratinjau audio & scrubber 64-bar), serta Poster 3D 1-5 kartu dengan Card Size 65%-105%, Custom BG, 6 gaya cutout Behind-Subject ML Kit, dan 9 efek vektor (Stars, Hearts, Embers, Bokeh, Leaks, Prism, Grain, Beams, Confetti)."
              ],
              [
                "Tiga Widget Layar Utama",
                "Pasang Ferric Strip (4x1), Ferric Cover (2x2), atau Ferric Glass (4x2) bergaya Glass, Clear glass, Dark, Light, atau Cover colour lengkap dengan stopwatch Chronometer real-time dan sinkronisasi progres handoff Desktop."
              ]
            ]
          }
        ]
      },
      {
        "id": "ferric-android-connect-updates",
        "group": "ferric-android",
        "title": "Hubungkan Ferric Connect dan perbarui APK di dalam aplikasi",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Buka You > Ferric Connect dan nyalakan toggle persisten Connect On / Off. Ketuk Scan QR untuk memindai kode QR Desktop memakai Google Code Scanner (tanpa izin kamera tambahan) atau pindai lewat kamera sistem via deep-link ferric://pair.",
              "Konfirmasi perangkat baru sekali klik pada dialog TOFU Device Approval. Setiap perangkat memperoleh kunci E2EE X25519 terisolasi yang disimpan terenkripsi dalam hardware Android Keystore (AES-256-GCM) dan dapat dicabut kapan saja lewat Trusted Devices.",
              "Status putar/jeda, edit antrean, like, dan handoff speaker berpindah mulus melalui Wi-Fi lokal atau ChaCha20-Poly1305 Cloud E2EE Relay, dilengkapi reconnect otomatis ConnectivityManager.NetworkCallback saat jaringan berganti.",
              "Buka You > About Ferric untuk mengecek pembaruan. Mulai v0.1.4, pembaruan Android mengunduh APK langsung di dalam aplikasi lengkap dengan progres, verifikasi SHA-256 terhadap SHA256SUMS.txt, dan peluncuran installer Android tanpa membuka browser eksternal."
            ]
          },
          {
            "kind": "note",
            "title": "Perilaku latar belakang & Swipe from Recents",
            "text": "Berpindah ke layar Home atau aplikasi lain tetap mempertahankan pemutaran mulus melalui Media3 Foreground Service, sementara mengusap Ferric dari daftar Recents Android otomatis menghentikan pemutaran, melepas fokus audio, dan menutup layanan dengan bersih."
          }
        ]
      },
      {
        "id": "troubleshooting",
        "group": "help",
        "title": "Cocokkan gejala dan kumpulkan diagnostik",
        "blocks": [
          {
            "kind": "table",
            "headings": [
              "Gejala",
              "Pemeriksaan awal"
            ],
            "rows": [
              [
                "Pratinjau berubah, wallpaper tidak",
                "Pilih layar tujuan dan Set wallpaper. Pemilihan thumbnail saja hanya mengubah pratinjau."
              ],
              [
                "Wallpaper tidak bersuara",
                "Periksa Sound: On/Off dan keberadaan audio pada file. Hanya satu aliran dapat mengeluarkan suara."
              ],
              [
                "Wallpaper berhenti bergerak",
                "Periksa jeda manual, jendela fullscreen atau maximized, baterai, penguncian sesi, dan layar tidur."
              ],
              [
                "Memori atau CPU meningkat",
                "Periksa persiapan cache dan jumlah monitor. Penggunaan bergantung pada media, resolusi, dan driver; tangkapan layar bukan batas sumber daya."
              ],
              [
                "Akses desktop diblokir",
                "Biarkan pemutaran berhenti. Jangan naikkan hak akses aplikasi atau menonaktifkan perlindungan Windows."
              ],
              [
                "Transparansi tidak aktif",
                "Tutup alat taskbar lain, pastikan Windows x64, dan catat pesan kesalahan lengkap."
              ],
              [
                "Konektor tidak terlihat",
                "Periksa Taskbar connector, posisi taskbar bawah, auto-hide nonaktif, dan jendela maximized, bukan fullscreen."
              ],
              [
                "Lirik Ferric tidak muncul atau bergeser",
                "Periksa berkas .lrc lokal dan tag tertanam terlebih dahulu, pastikan akses ke lrclib.net / api.lyrics.ovh, atau sesuaikan offset waktu (-0.5s / +0.5s) di panel Lirik."
              ],
              [
                "Login Spotify Ferric macet",
                "Tutup jendela login yang tersisa lalu coba lagi melalui Settings > Accounts (kartu terpadu Spotify Free & Premium). Pastikan Microsoft Edge WebView2 Runtime terpasang."
              ],
              [
                "Native Acrylic Ferric tampak solid",
                "DirectComposition Acrylic bekerja optimal di Windows 11 dengan Transparency Effects aktif; gunakan preset tema lain di Settings > Appearance pada Windows 10."
              ],
              [
                "Pairing atau handoff Ferric Connect gagal",
                "Pastikan Connect On aktif di Windows dan Android, setujui dialog TOFU Device Approval 1-klik saat pairing pertama, pastikan perangkat tidak dicabut di Trusted Devices, atau pindai ulang QR."
              ],
              [
                "APK Ferric Android gagal dipasang menimpa build lama",
                "Jika sebelumnya terpasang build debug, uninstall aplikasi debug sekali terlebih dahulu sebelum memasang APK rilis bertanda tangan keystore 04c02b35...7fc5d, lalu cek SHA256SUMS.txt."
              ],
              [
                "Behind Subject pada Poster Android tidak mendeteksi subjek",
                "Gunakan foto dengan objek orang/subjek depan yang jelas; ML Kit otomatis fallback ke Selfie Segmentation bawaan bila unduhan model subjek belum selesai."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "TransparentBar menyimpan diagnostik startup yang otomatis dipangkas maksimal 64 KB di lokasi berikut (untuk Ferric Desktop, gunakan Copy System Info di Settings > About):"
          },
          {
            "kind": "code",
            "language": "text",
            "text": "%LOCALAPPDATA%\\TransparentBar\\startup.log"
          },
          {
            "kind": "p",
            "text": "Dari folder aplikasi, perintah diagnostik berikut memeriksa elemen XAML tanpa mengubah opasitasnya:"
          },
          {
            "kind": "code",
            "language": "powershell",
            "text": ".\\transparentbar.exe --diagnose"
          },
          {
            "kind": "note",
            "title": "Periksa sebelum membagikan",
            "text": "Log dan jalur file dapat memuat data pribadi, termasuk nama pengguna serta nama file lokal. Periksa dan samarkan salinannya sebelum dibagikan. Periksa juga informasi pribadi pada tangkapan layar; pertahankan diagnostik asli."
          }
        ]
      },
      {
        "id": "report-issue",
        "group": "help",
        "title": "Laporkan masalah yang dapat diulang",
        "blocks": [
          {
            "kind": "ol",
            "items": [
              "Periksa issue yang sudah ada pada proyek terkait sebelum membuka laporan baru.",
              "Sertakan versi aplikasi dan detail sistem: build Windows dari winver (untuk Desktop), commit pada BUILD.txt untuk TransparentBar portable, Copy System Info dari Settings > About untuk Ferric Desktop, atau versi Android, ABI, dan versi You > About Ferric untuk Ferric Android.",
              "Jelaskan perilaku yang diharapkan, hasil yang terjadi, pesan kesalahan lengkap, dan langkah reproduksi. Sertakan jumlah monitor serta alat taskbar lain. Untuk WallpaperLive, tambahkan GPU dan format media; untuk Ferric, sebutkan sumber audio (codec lokal, YouTube Music, Spotify, atau Subsonic) dan tema aktif.",
              "Lampirkan hanya tangkapan layar atau diagnostik relevan yang sudah diperiksa. Jelaskan media pribadi tanpa mengunggah file yang tidak boleh dibagikan."
            ]
          },
          {
            "kind": "p",
            "text": "Sebutkan apakah perilaku berubah setelah pembaruan Windows atau Android, penyambungan ulang layar, pergantian perangkat audio, atau pergantian wallpaper. Rincian ini membantu membedakan masalah kompatibilitas, media, dan pemasangan tanpa membuang data Anda."
          },
          {
            "kind": "links",
            "items": [
              {
                "label": "Issue WallpaperLive",
                "url": "https://github.com/Raflyf/WallpaperLive/issues"
              },
              {
                "label": "Issue TransparentBar",
                "url": "https://github.com/Raflyf/TransparentBar/issues"
              },
              {
                "label": "Issue Ferric & Ferric Android",
                "url": "https://github.com/Raflyf/Ferric/issues"
              }
            ]
          }
        ]
      },
      {
        "id": "licenses-build",
        "group": "help",
        "title": "Baca lisensi dan prasyarat build",
        "blocks": [
          {
            "kind": "p",
            "text": "WallpaperLive memakai GPL-3.0-or-later; TransparentBar, Ferric Desktop, dan Ferric Android memakai MIT. Lisensi aplikasi mencakup perangkat lunak, bukan karya wallpaper atau rekaman musik pihak ketiga. Baca pemberitahuan dependensi dan ketentuan tiap pembuat secara terpisah. libmpv tetap merupakan unduhan decoder terpisah untuk WallpaperLive."
          },
          {
            "kind": "table",
            "headings": [
              "Proyek",
              "Prasyarat build dari sumber"
            ],
            "rows": [
              [
                "WallpaperLive",
                "Toolchain Rust dengan prasyarat linker Windows, serta WiX Toolset 3.14 melalui scripts\\Installer.ps1 untuk paket MSI. Ikuti skrip build dan Get-Decoder.ps1 di README."
              ],
              [
                "TransparentBar",
                "Rust stable, x86_64-pc-windows-msvc, Visual Studio C++ build tools, dan Windows SDK. Pembuatan pemasang menggunakan WiX Toolset v5 (.NET 8 SDK)."
              ],
              [
                "Ferric (Windows)",
                "Rust stable (x86_64-pc-windows-msvc), Visual Studio C++ build tools, Windows SDK, Python 3 (untuk verifikasi PE hardening), serta .\\scripts\\build-release.ps1 / WiX Toolset."
              ],
              [
                "Ferric Android",
                "Rust stable + cargo-ndk, Android SDK 36, Android NDK, dan Java/Gradle melalui .\\scripts\\build-android.ps1 pada apps/ferric-android (menghasilkan APK ganda 16 KB aligned)."
              ]
            ]
          },
          {
            "kind": "p",
            "text": "Pengguna pemasang atau APK tidak perlu membangun aplikasi dari sumber. README berikut menjelaskan pembuatan paket dan pemeriksaan kontribusi. Build otomatis tidak memastikan kompatibilitas pada semua perangkat. Donasi bersifat pilihan dan tidak membuka atau membatasi fitur; halaman dukungan terbuka hanya saat dipilih."
          },
          {
            "kind": "links",
            "items": [
              {
                "label": "Lisensi WallpaperLive",
                "url": "https://github.com/Raflyf/WallpaperLive/blob/main/LICENSE"
              },
              {
                "label": "Pemberitahuan dependensi WallpaperLive",
                "url": "https://github.com/Raflyf/WallpaperLive/blob/main/THIRD_PARTY.md"
              },
              {
                "label": "Petunjuk build WallpaperLive",
                "url": "https://github.com/Raflyf/WallpaperLive/blob/main/README.md"
              },
              {
                "label": "Lisensi TransparentBar",
                "url": "https://github.com/Raflyf/TransparentBar/blob/main/LICENSE.md"
              },
              {
                "label": "Petunjuk build TransparentBar",
                "url": "https://github.com/Raflyf/TransparentBar/blob/main/README.md"
              },
              {
                "label": "Lisensi Ferric",
                "url": "https://github.com/Raflyf/Ferric/blob/main/LICENSE"
              },
              {
                "label": "Petunjuk build Ferric & Android",
                "url": "https://github.com/Raflyf/Ferric/blob/main/README.md"
              },
              {
                "label": "CHANGELOG lengkap Ferric",
                "url": "https://github.com/Raflyf/Ferric/blob/main/CHANGELOG.md"
              },
              {
                "label": "WallpaperLive Code signing policy",
                "url": "https://github.com/Raflyf/WallpaperLive#code-signing-policy"
              },
              {
                "label": "WallpaperLive Privacy policy",
                "url": "https://github.com/Raflyf/WallpaperLive#privacy-policy"
              },
              {
                "label": "TransparentBar Code signing policy",
                "url": "https://github.com/Raflyf/TransparentBar#code-signing-policy"
              },
              {
                "label": "TransparentBar Privacy policy",
                "url": "https://github.com/Raflyf/TransparentBar#privacy-policy"
              },
              {
                "label": "Ferric Code signing policy",
                "url": "https://github.com/Raflyf/Ferric#code-signing-policy"
              },
              {
                "label": "Ferric Privacy policy",
                "url": "https://github.com/Raflyf/Ferric#privacy-policy"
              }
            ]
          }
        ]
      }
    ]
  }
};

export const docSources = [
  {
    "name": "WallpaperLive",
    "revision": "main",
    "url": "https://github.com/Raflyf/WallpaperLive/blob/main/README.md"
  },
  {
    "name": "TransparentBar",
    "revision": "main",
    "url": "https://github.com/Raflyf/TransparentBar/blob/main/README.md"
  },
  {
    "name": "Ferric",
    "revision": "main",
    "url": "https://github.com/Raflyf/Ferric/blob/main/README.md"
  }
];
