import React, { useCallback, useEffect, useRef, useState } from 'react';
import { setupVideoVisibility } from '../motion';
import { pauseSmoothScroll, resumeSmoothScroll, subscribeScrollProgress } from '../utils/scroll';
import { Translation, type Language } from '../types/content';
import type { SimulatorTabKey } from '../types/schema';
import {
  Monitor,
  LayoutGrid,
  Layers,
  Music,
  Smartphone,
  ExternalLink,
  Maximize2,
  X,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface SimulatorProps {
  t: Translation;
  lang: Language;
  activeTab: SimulatorTabKey;
  onSelectTab: (tab: SimulatorTabKey) => void;
}

const TAB_KEYS: SimulatorTabKey[] = ['desktop', 'library', 'taskbar', 'ferric', 'ferricAndroid'];
const IMAGE_TAB_KEYS: Exclude<SimulatorTabKey, 'desktop'>[] = ['library', 'taskbar', 'ferric', 'ferricAndroid'];

const IMAGE_MEDIA_MAP: Record<Exclude<SimulatorTabKey, 'desktop'>, {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  repoLink: string;
}> = {
  library: {
    src: '/images/opt/showcase-library-1280-v2.webp',
    srcSet: '/images/opt/showcase-library-640-v2.webp 640w, /images/opt/showcase-library-1280-v2.webp 1280w',
    width: 1280,
    height: 720,
    repoLink: 'https://github.com/Raflyf/WallpaperLive',
  },
  taskbar: {
    src: '/images/opt/desktop-preview-1200-v3.webp',
    srcSet: '/images/opt/desktop-preview-640-v3.webp 640w, /images/opt/desktop-preview-1200-v3.webp 1200w',
    width: 1200,
    height: 925,
    repoLink: 'https://github.com/Raflyf/TransparentBar',
  },
  ferric: {
    src: '/images/opt/ferric-home-1280-v3.webp',
    srcSet: '/images/opt/ferric-home-640-v3.webp 640w, /images/opt/ferric-home-1280-v3.webp 1024w',
    width: 1024,
    height: 558,
    repoLink: 'https://github.com/Raflyf/Ferric',
  },
  ferricAndroid: {
    src: '/images/opt/ferric-android-overview-1280-v3.webp',
    srcSet: '/images/opt/ferric-android-overview-640-v3.webp 640w, /images/opt/ferric-android-overview-1280-v3.webp 1280w',
    width: 1280,
    height: 720,
    repoLink: 'https://github.com/Raflyf/Ferric/tree/main/apps/ferric-android',
  },
};

export const DesktopSimulator: React.FC<SimulatorProps> = ({ t, lang, activeTab, onSelectTab }) => {
  const isId = lang === 'id';
  const [tabDir, setTabDir] = useState<1 | -1>(1);
  const [videoMuted, setVideoMuted] = useState<boolean>(true);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);
  const [lightboxKey, setLightboxKey] = useState<Exclude<SimulatorTabKey, 'desktop'> | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState<boolean>(false);
  const [indicator, setIndicator] = useState<{ left: number; top: number; width: number; height: number; ready: boolean }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const stagePanelRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const prevTabRef = useRef<SimulatorTabKey>(activeTab);
  const tabRefs = useRef<Record<SimulatorTabKey, HTMLButtonElement | null>>({
    desktop: null,
    library: null,
    taskbar: null,
    ferric: null,
    ferricAndroid: null,
  });

  if (prevTabRef.current !== activeTab) {
    const prevIdx = TAB_KEYS.indexOf(prevTabRef.current);
    const nextIdx = TAB_KEYS.indexOf(activeTab);
    if (nextIdx !== prevIdx) {
      setTabDir(nextIdx > prevIdx ? 1 : -1);
    }
    prevTabRef.current = activeTab;
  }

  const switchTab = (nextKey: SimulatorTabKey) => {
    const prevIdx = TAB_KEYS.indexOf(activeTab);
    const nextIdx = TAB_KEYS.indexOf(nextKey);
    if (nextIdx !== prevIdx) setTabDir(nextIdx > prevIdx ? 1 : -1);
    onSelectTab(nextKey);
  };

  const stepTab = (delta: 1 | -1) => {
    const idx = TAB_KEYS.indexOf(activeTab);
    const nextKey = TAB_KEYS[(idx + delta + TAB_KEYS.length) % TAB_KEYS.length];
    setTabDir(delta);
    onSelectTab(nextKey);
  };

  const openLightbox = (key: Exclude<SimulatorTabKey, 'desktop'>) => {
    lastTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setLightboxZoom(false);
    setLightboxKey(key);
  };

  const closeLightbox = () => {
    setLightboxZoom(false);
    setLightboxKey(null);
  };

  const stepLightbox = useCallback((delta: 1 | -1) => {
    setLightboxZoom(false);
    setLightboxKey(curr => {
      if (!curr) return curr;
      const idx = IMAGE_TAB_KEYS.indexOf(curr);
      return IMAGE_TAB_KEYS[(idx + delta + IMAGE_TAB_KEYS.length) % IMAGE_TAB_KEYS.length];
    });
  }, []);

  useEffect(() => {
    if (videoRef.current) return setupVideoVisibility(videoRef.current);
  }, []);

  // Scroll-scrubbed entrance scale on the main Workbench container (compositor transform only)
  useEffect(() => {
    const panel = stagePanelRef.current;
    if (!panel || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let panelTop = 0;
    let winH = window.innerHeight || 800;

    const measure = () => {
      winH = window.innerHeight || 800;
      panelTop = panel.getBoundingClientRect().top + (window.scrollY || 0);
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(document.body);
    window.addEventListener('resize', measure, { passive: true });

    const unsub = subscribeScrollProgress(({ scrollY }) => {
      const distIntoView = (scrollY + winH) - panelTop;
      const raw = distIntoView / (winH * 0.55);
      const p = Math.min(1, Math.max(0, raw));
      const scale = 0.96 + p * 0.04;
      panel.style.transform = p >= 0.999 ? '' : `scale(${scale.toFixed(4)})`;
    });

    return () => {
      unsub();
      ro?.disconnect();
      window.removeEventListener('resize', measure);
      panel.style.transform = '';
    };
  }, []);

  const syncIndicator = useCallback(() => {
    const container = tabListRef.current;
    const btn = tabRefs.current[activeTab];
    if (!container || !btn) return;
    setIndicator({
      left: btn.offsetLeft,
      top: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight,
      ready: true,
    });
  }, [activeTab]);

  useEffect(() => {
    let rafId = 0;
    const scheduleSync = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        syncIndicator();
      });
    };

    scheduleSync();
    const container = tabListRef.current;
    let observer: ResizeObserver | undefined;
    if (container && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(scheduleSync);
      observer.observe(container);
    } else {
      window.addEventListener('resize', scheduleSync);
    }

    let fontsActive = true;
    document.fonts?.ready.then(() => {
      if (fontsActive) scheduleSync();
    }, () => {});

    return () => {
      fontsActive = false;
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', scheduleSync);
    };
  }, [syncIndicator]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxKey) {
      pauseSmoothScroll();
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      resumeSmoothScroll();
    }
  }, [lightboxKey]);

  useEffect(() => {
    if (!lightboxKey) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxKey, stepLightbox]);

  useEffect(() => {
    return () => {
      if (dialogRef.current?.open) {
        dialogRef.current.close();
        resumeSmoothScroll();
      }
    };
  }, []);

  const handleDialogClose = () => {
    resumeSmoothScroll();
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (trigger && trigger.isConnected) {
      trigger.focus();
    }
  };

  const handleTabKeyDown = (currentIndex: number) => (event: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % TAB_KEYS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + TAB_KEYS.length) % TAB_KEYS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = TAB_KEYS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextKey = TAB_KEYS[nextIndex];
    switchTab(nextKey);
    tabRefs.current[nextKey]?.focus();
  };

  const renderTabIcon = (key: SimulatorTabKey) => {
    switch (key) {
      case 'desktop': return <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'library': return <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'taskbar': return <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'ferric': return <Music className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'ferricAndroid': return <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />;
    }
  };

  const caption = t.simulator.captions[activeTab];
  let frameTag = t.simulator.desktopTag;
  let repoLink = 'https://github.com/Raflyf/WallpaperLive';
  let activeImageSpec: { key: Exclude<SimulatorTabKey, 'desktop'>; src: string; srcSet: string; alt: string; captionText: string; width: number; height: number } | null = null;

  if (activeTab !== 'desktop') {
    const meta = IMAGE_MEDIA_MAP[activeTab];
    frameTag = t.simulator.tags[activeTab];
    repoLink = meta.repoLink;
    activeImageSpec = {
      key: activeTab,
      src: meta.src,
      srcSet: meta.srcSet,
      alt: t.simulator.alts[activeTab],
      captionText: caption.desc,
      width: meta.width,
      height: meta.height,
    };
  }

  const swapClass = tabDir > 0 ? 'motion-swap-next' : 'motion-swap-prev';
  const lightboxMeta = lightboxKey ? IMAGE_MEDIA_MAP[lightboxKey] : null;
  const lightboxCaption = lightboxKey ? t.simulator.captions[lightboxKey].desc : '';
  const lightboxAlt = lightboxKey ? t.simulator.alts[lightboxKey] : '';
  const lightboxIndex = lightboxKey ? IMAGE_TAB_KEYS.indexOf(lightboxKey) + 1 : 0;

  return (
    <section id="simulator" className="py-16 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto">

      {/* Header */}
      <div data-reveal className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <p className="text-xs font-mono text-accent-text font-semibold uppercase tracking-wider">
          {t.simulator.tag}
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-fg tracking-tight">
          {t.simulator.title}
        </h2>
        <p className="text-sm sm:text-base text-fg/75 leading-relaxed">
          {t.simulator.subtitle}
        </p>
      </div>

      {/* Interactive Workbench Tabs with Sliding Active Indicator */}
      <div
        ref={tabListRef}
        data-reveal
        role="tablist"
        aria-label={t.simulator.title}
        className="showcase-tablist flex flex-wrap items-center justify-center gap-2 mb-6"
      >
        {indicator.ready && (
          <span
            aria-hidden="true"
            className="showcase-tab-indicator"
            style={{
              width: `${indicator.width}px`,
              height: `${indicator.height}px`,
              transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
            }}
          />
        )}
        {TAB_KEYS.map((key, index) => {
          const isSelected = activeTab === key;
          return (
            <button
              key={key}
              ref={el => { tabRefs.current[key] = el; }}
              type="button"
              role="tab"
              id={`showcase-tab-${key}`}
              aria-selected={isSelected}
              aria-controls="showcase-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => switchTab(key)}
              onKeyDown={handleTabKeyDown(index)}
              className={`relative z-10 min-h-11 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? (indicator.ready ? 'text-on-inverse font-bold' : 'bg-inverse text-on-inverse font-bold')
                  : 'bg-surface/90 hover:bg-fg/10 text-fg/85 border border-fg/15'
              }`}
            >
              <span className={isSelected ? 'text-burnt' : 'text-accent-text'}>{renderTabIcon(key)}</span>
              <span>{t.simulator.tabs[key]}</span>
            </button>
          );
        })}
      </div>

      {/* Scroll-scrubbed Container */}
      <div
        ref={stagePanelRef}
        data-spotlight
        role="tabpanel"
        id="showcase-panel"
        aria-labelledby={`showcase-tab-${activeTab}`}
        className="overflow-x-hidden rounded-3xl p-3 sm:p-5 bg-surface text-fg shadow-xs border border-fg/10 will-change-transform"
      >

        {/* Frame Top Window Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-fg/75 text-xs font-mono border-b border-fg/10 mb-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-burnt shrink-0" aria-hidden="true" />
            <span className="text-fg/85 font-semibold truncate">{frameTag}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 max-w-full">
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => stepTab(-1)}
                aria-label={isId ? 'Tab pratinjau sebelumnya' : 'Previous preview tab'}
                className="inline-flex min-h-11 min-w-11 sm:min-h-8 sm:min-w-8 items-center justify-center rounded-lg bg-fg/5 hover:bg-fg/10 border border-fg/15 text-fg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepTab(1)}
                aria-label={isId ? 'Tab pratinjau berikutnya' : 'Next preview tab'}
                className="inline-flex min-h-11 min-w-11 sm:min-h-8 sm:min-w-8 items-center justify-center rounded-lg bg-fg/5 hover:bg-fg/10 border border-fg/15 text-fg transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {activeTab === 'desktop' && (
              <button
                type="button"
                aria-pressed={!videoMuted}
                onClick={() => {
                  const vid = videoRef.current;
                  if (!vid) return;
                  const nextMuted = !vid.muted;
                  if (!nextMuted && vid.volume === 0) vid.volume = 1;
                  vid.muted = nextMuted;
                  setVideoMuted(nextMuted);
                }}
                className="inline-flex min-h-11 sm:min-h-8 pointer-coarse:min-h-11 items-center gap-1.5 px-2.5 py-1 rounded-lg bg-fg/5 hover:bg-fg/10 border border-fg/15 text-fg text-xs font-mono transition-colors cursor-pointer"
              >
                {videoMuted
                  ? <VolumeX className="w-3.5 h-3.5 text-accent-text shrink-0" aria-hidden="true" />
                  : <Volume2 className="w-3.5 h-3.5 text-accent-text shrink-0" aria-hidden="true" />}
                <span>{videoMuted ? t.simulator.soundOff : t.simulator.soundOn}</span>
              </button>
            )}
            {activeImageSpec && (
              <button
                type="button"
                onClick={() => openLightbox(activeImageSpec.key)}
                className="inline-flex min-h-11 sm:min-h-8 pointer-coarse:min-h-11 items-center gap-1.5 px-2.5 py-1 rounded-lg bg-fg/5 hover:bg-fg/10 border border-fg/15 text-fg text-xs font-mono transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-accent-text shrink-0" aria-hidden="true" />
                <span>{t.simulator.inspectFull}</span>
              </button>
            )}
            <a
              href={repoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 sm:min-h-0 pointer-coarse:min-h-11 items-center gap-1.5 text-xs text-accent-text hover:underline whitespace-nowrap"
            >
              <span>{t.simulator.sourceLink}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Lightweight WebM + Faststart MP4 Video / WebP Screenshot Stage */}
        <div className="relative rounded-2xl overflow-hidden bg-ink flex items-center justify-center border border-fg/15 aspect-video">
          {activeTab === 'desktop' && !videoPlaying && (
            <picture aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none select-none">
              <source
                type="image/webp"
                srcSet="/images/opt/showcase-video-poster-640-v2.webp 640w, /images/opt/showcase-video-poster-1280-v2.webp 1280w"
                sizes="(max-width: 768px) 92vw, 1080px"
              />
              <img
                src="/images/opt/showcase-video-poster-1280-v2.webp"
                alt=""
                width={1280}
                height={720}
                decoding="async"
                className="w-full h-full object-contain"
              />
            </picture>
          )}
          <video
            ref={videoRef}
            hidden={activeTab !== 'desktop'}
            preload="none"
            loop
            muted={videoMuted}
            onPlaying={() => setVideoPlaying(true)}
            onVolumeChange={event => setVideoMuted(event.currentTarget.muted)}
            playsInline
            controls
            aria-label={t.simulator.alts.desktop}
            className="relative z-10 w-full h-full object-contain select-none bg-transparent focus-visible:outline-2 focus-visible:outline-burnt focus-visible:-outline-offset-4"
          >
            <source src="/video/wallpaperlive-showcase-v0.2.5-v2.webm" type="video/webm" />
            <source src="/video/wallpaperlive-showcase-v0.2.5-v2.mp4" type="video/mp4" />
            {t.simulator.videoUnsupported}
          </video>

          {activeTab !== 'desktop' && activeImageSpec && (
            <button
              type="button"
              onClick={() => openLightbox(activeImageSpec.key)}
              aria-label={`${t.simulator.inspectFull}: ${activeImageSpec.alt}`}
              className="group relative w-full h-full block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-burnt focus-visible:-outline-offset-4"
            >
              <picture key={activeImageSpec.src} className={`w-full h-full block ${swapClass}`}>
                <source type="image/webp" srcSet={activeImageSpec.srcSet} sizes="(max-width: 768px) 92vw, 1080px" />
                <img
                  src={activeImageSpec.src}
                  alt={activeImageSpec.alt}
                  width={activeImageSpec.width}
                  height={activeImageSpec.height}
                  className="w-full h-full object-contain select-none transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </button>
          )}
        </div>

        {/* Caption Bar */}
        <div key={activeTab} className={`${swapClass} mt-4 px-3.5 py-3 rounded-2xl bg-canvas/70 border border-fg/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-fg`}>
          <div>
            <h3 className="font-display font-bold text-sm text-fg">
              {caption.title}
            </h3>
            <p className="text-xs text-fg/75 mt-0.5 leading-relaxed">
              {caption.desc}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-burnt text-ink text-[11px] font-mono shrink-0 font-bold">
            {activeTab === 'desktop' ? t.simulator.desktopBadge : t.simulator.tabs[activeTab]}
          </span>
        </div>

      </div>

      {/* Native Top-Layer Interactive Lightbox Gallery (Prev/Next + Zoom) */}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        className="lightbox-dialog"
        aria-label={t.simulator.inspectFull}
        onCancel={event => {
          event.preventDefault();
          closeLightbox();
        }}
        onClose={handleDialogClose}
        onClick={event => {
          if (event.target === dialogRef.current) closeLightbox();
        }}
      >
        {lightboxKey && lightboxMeta && (
          <div className="flex flex-col bg-ink text-cream">
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-cream/15">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="shrink-0 rounded-full bg-burnt px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink tabular-nums">
                  0{lightboxIndex} / 0{IMAGE_TAB_KEYS.length}
                </span>
                <p className="text-xs font-mono text-cream/85 truncate">{lightboxCaption}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label={isId ? 'Cuplikan sebelumnya' : 'Previous capture'}
                  className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl bg-cream/10 hover:bg-burnt hover:text-ink text-cream transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label={isId ? 'Cuplikan berikutnya' : 'Next capture'}
                  className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl bg-cream/10 hover:bg-burnt hover:text-ink text-cream transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-pressed={lightboxZoom}
                  onClick={() => setLightboxZoom(curr => !curr)}
                  aria-label={lightboxZoom ? (isId ? 'Perkecil tampilan' : 'Reset zoom') : (isId ? 'Perbesar detail gambar' : 'Zoom in capture')}
                  className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl bg-cream/10 hover:bg-burnt hover:text-ink text-cream transition-colors cursor-pointer"
                >
                  {lightboxZoom ? <ZoomOut className="w-4 h-4" aria-hidden="true" /> : <ZoomIn className="w-4 h-4" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={t.simulator.closeLightbox}
                  className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl bg-cream/10 hover:bg-burnt hover:text-ink text-cream transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className={`p-2 sm:p-4 flex items-center justify-center bg-ink ${lightboxZoom ? 'overflow-auto max-h-[80dvh]' : ''}`}>
              <img
                src={lightboxMeta.src}
                alt={lightboxAlt}
                width={lightboxMeta.width}
                height={lightboxMeta.height}
                onClick={() => setLightboxZoom(curr => !curr)}
                className={`rounded-xl transition-transform duration-300 ease-out ${
                  lightboxZoom
                    ? 'max-w-none w-[145%] sm:w-[135%] cursor-zoom-out'
                    : 'max-h-[78dvh] w-auto h-auto object-contain cursor-zoom-in'
                }`}
                decoding="async"
              />
            </div>
          </div>
        )}
      </dialog>

    </section>
  );
};
