import React, { useEffect, useRef, useState } from 'react';
import { Translation, type Language } from '../types/content';
import type { SimulatorTabKey } from '../types/schema';
import {
  Download,
  Heart,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Zap,
  Music,
  Smartphone,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Monitor,
} from 'lucide-react';
import { scrollToSection, subscribeScrollProgress } from '../utils/scroll';
import type { ProductReleases } from '../releases';
import releaseManifest from '../release-manifest.json';

interface HeroProps {
  t: Translation;
  releases: ProductReleases;
  lang: Language;
  onSelectShowcaseTab: (tab: SimulatorTabKey) => void;
}

interface DeckItem {
  id: 'wallpaperlive' | 'transparentbar' | 'ferric' | 'ferricAndroid';
  name: string;
  shortLabel: string;
  version: string;
  platform: string;
  metric: string;
  title: string;
  desc: string;
  icon: string;
  preview: string;
  previewSrcSet: string;
  previewAlt: string;
  workbenchTab: SimulatorTabKey;
  productHref: string;
}

export const Hero: React.FC<HeroProps> = ({ t, releases, lang, onSelectShowcaseTab }) => {
  const isId = lang === 'id';
  const anyUnavailable =
    releases.WallpaperLive.status === 'unavailable' ||
    releases.TransparentBar.status === 'unavailable' ||
    releases.Ferric.status === 'unavailable' ||
    releases.FerricAndroid.status === 'unavailable';
  const androidVer = releases.FerricAndroid.version?.replace(/^android-/, '') ?? releaseManifest.FerricAndroid.tag.replace(/^android-/, '');

  const deckItems: DeckItem[] = [
    {
      id: 'wallpaperlive',
      name: t.download.wpTitle,
      shortLabel: 'Wallpaper',
      version: releases.WallpaperLive.version ?? releaseManifest.WallpaperLive.tag,
      platform: 'Windows 10/11',
      metric: `${t.hero.stat1} tray`,
      title: t.simulator.captions.desktop.title,
      desc: t.download.wpDesc,
      icon: '/icons/wallpaperlive-128-v1.webp',
      preview: '/images/opt/showcase-video-poster-640-v2.webp',
      previewSrcSet: '/images/opt/showcase-video-poster-640-v2.webp 640w, /images/opt/showcase-video-poster-1280-v2.webp 1280w',
      previewAlt: t.simulator.alts.desktop,
      workbenchTab: 'desktop',
      productHref: isId ? '/wallpaperlive/id' : '/wallpaperlive',
    },
    {
      id: 'transparentbar',
      name: t.download.tbTitle,
      shortLabel: 'Taskbar',
      version: releases.TransparentBar.version ?? releaseManifest.TransparentBar.tag,
      platform: 'Windows 10/11',
      metric: `${t.hero.stat2} host`,
      title: t.simulator.captions.taskbar.title,
      desc: t.download.tbDesc,
      icon: '/icons/transparentbar-128-v2.webp',
      preview: '/images/opt/desktop-preview-640-v3.webp',
      previewSrcSet: '/images/opt/desktop-preview-640-v3.webp 640w, /images/opt/desktop-preview-1200-v3.webp 1200w',
      previewAlt: t.simulator.alts.taskbar,
      workbenchTab: 'taskbar',
      productHref: isId ? '/transparentbar/id' : '/transparentbar',
    },
    {
      id: 'ferric',
      name: 'Ferric Desktop',
      shortLabel: 'Ferric PC',
      version: releases.Ferric.version ?? releaseManifest.Ferric.tag,
      platform: 'Windows 10/11',
      metric: `${t.hero.stat3} idle`,
      title: t.simulator.captions.ferric.title,
      desc: t.download.frDesc,
      icon: '/icons/ferric-128-v2.webp',
      preview: '/images/opt/ferric-home-640-v3.webp',
      previewSrcSet: '/images/opt/ferric-home-640-v3.webp 640w, /images/opt/ferric-home-1280-v3.webp 1024w',
      previewAlt: t.simulator.alts.ferric,
      workbenchTab: 'ferric',
      productHref: isId ? '/ferric/id' : '/ferric',
    },
    {
      id: 'ferricAndroid',
      name: t.download.frATitle,
      shortLabel: 'Android',
      version: androidVer,
      platform: 'Android 9+',
      metric: t.hero.stat4,
      title: t.simulator.captions.ferricAndroid.title,
      desc: t.download.frADesc,
      icon: '/icons/ferric-128-v2.webp',
      preview: '/images/opt/ferric-android-overview-640-v3.webp',
      previewSrcSet: '/images/opt/ferric-android-overview-640-v3.webp 640w, /images/opt/ferric-android-overview-1280-v3.webp 1280w',
      previewAlt: t.simulator.alts.ferricAndroid,
      workbenchTab: 'ferricAndroid',
      productHref: isId ? '/ferric-android/id' : '/ferric-android',
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const copyColRef = useRef<HTMLDivElement>(null);
  const deckColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIsPaused(true);
      return;
    }

    let visible = true;
    let io: IntersectionObserver | undefined;
    if (sectionRef.current && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          setIsInView(visible && !document.hidden);
        },
        { threshold: 0.05 },
      );
      io.observe(sectionRef.current);
    } else {
      setIsInView(!document.hidden);
    }

    const onVisibility = () => {
      setIsInView(visible && !document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    if (isPaused || isHovering || !isInView) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setSlideDir(1);
      setActiveSlide(curr => (curr + 1) % deckItems.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovering, isInView, deckItems.length]);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const desktopQuery = window.matchMedia?.('(min-width: 1024px)');
    const clearTransforms = () => {
      if (copyColRef.current) copyColRef.current.style.transform = '';
      if (deckColRef.current) deckColRef.current.style.transform = '';
    };

    const unsub = subscribeScrollProgress(({ scrollY }) => {
      if (desktopQuery && !desktopQuery.matches) {
        clearTransforms();
        return;
      }
      const p = Math.min(1, Math.max(0, scrollY / 720));
      if (copyColRef.current) {
        copyColRef.current.style.transform = p <= 0.002 ? '' : `translate3d(0, ${(p * 24).toFixed(1)}px, 0)`;
      }
      if (deckColRef.current) {
        deckColRef.current.style.transform = p <= 0.002 ? '' : `translate3d(0, ${(p * -22).toFixed(1)}px, 0)`;
      }
    });

    const onMediaChange = () => {
      if (desktopQuery && !desktopQuery.matches) clearTransforms();
    };
    desktopQuery?.addEventListener('change', onMediaChange);

    return () => {
      unsub();
      desktopQuery?.removeEventListener('change', onMediaChange);
      clearTransforms();
    };
  }, []);

  const currentItem = deckItems[activeSlide] ?? deckItems[0];

  const selectSlide = (nextIdx: number) => {
    if (nextIdx === activeSlide) return;
    setSlideDir(nextIdx > activeSlide ? 1 : -1);
    setActiveSlide(nextIdx);
  };

  const stepSlide = (delta: 1 | -1) => {
    setSlideDir(delta);
    setActiveSlide(curr => (curr + delta + deckItems.length) % deckItems.length);
  };

  const jumpToShowcase = (tab: SimulatorTabKey) => {
    onSelectShowcaseTab(tab);
    scrollToSection('simulator')();
  };

  const statCards: {
    value: string;
    label: string;
    tab: SimulatorTabKey;
    icon: React.ReactNode;
  }[] = [
    { value: t.hero.stat1, label: t.hero.stat1Sub, tab: 'desktop', icon: <Zap className="w-5 h-5" aria-hidden="true" /> },
    { value: t.hero.stat2, label: t.hero.stat2Sub, tab: 'taskbar', icon: <Layers className="w-5 h-5" aria-hidden="true" /> },
    { value: t.hero.stat3, label: t.hero.stat3Sub, tab: 'ferric', icon: <Music className="w-5 h-5" aria-hidden="true" /> },
    { value: t.hero.stat4, label: t.hero.stat4Sub, tab: 'ferricAndroid', icon: <Smartphone className="w-5 h-5" aria-hidden="true" /> },
  ];

  return (
    <section ref={sectionRef} className="relative pt-10 pb-14 md:pt-16 md:pb-20 px-4 sm:px-6 max-w-6xl mx-auto">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

        {/* Left Column: Editorial Headline & Direct Actions */}
        <div ref={copyColRef} className="lg:col-span-7 text-center lg:text-left space-y-6 will-change-transform">
          <div className="flex justify-center lg:justify-start">
            <p className="text-xs font-mono tracking-wide uppercase text-fg/75 border-b border-fg/15 pb-1.5">
              {t.hero.badge}
            </p>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.1rem] font-extrabold tracking-tight text-fg leading-[1.05]">
            <span className="hero-line block">{t.hero.titlePart1}</span>
            <span className="hero-line block text-burnt italic font-normal">
              {t.hero.titlePart2}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-fg/80 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {t.hero.subtitle}
          </p>

          <div className="pt-1 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={scrollToSection('download')}
              className="motion-button w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-burnt text-ink font-semibold text-sm hover:bg-burnt-hover shadow-md shadow-burnt/20 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 opacity-75" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={scrollToSection('simulator')}
              className="motion-button w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-surface text-fg border border-fg/20 font-semibold text-sm hover:border-burnt cursor-pointer"
            >
              <Monitor className="w-4 h-4 text-accent-text" aria-hidden="true" />
              <span>{t.nav.simulator}</span>
            </button>

            <button
              type="button"
              onClick={scrollToSection('support')}
              className="motion-button w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-inverse text-on-inverse font-semibold text-sm hover:bg-inverse/90 shadow-sm cursor-pointer"
            >
              <Heart className="w-4 h-4 text-burnt fill-burnt" aria-hidden="true" />
              <span>{t.nav.supportBtn}</span>
            </button>
          </div>

          <p className="text-xs font-mono text-fg/75 pt-1 leading-relaxed">
            WallpaperLive {releases.WallpaperLive.version ?? releaseManifest.WallpaperLive.tag} · TransparentBar {releases.TransparentBar.version ?? releaseManifest.TransparentBar.tag} · Ferric {releases.Ferric.version ?? releaseManifest.Ferric.tag} · Ferric Android {androidVer} · {t.hero.metaInfo}
            {anyUnavailable && (
              <span className="block mt-1">
                {t.download.releaseUnavailable}{' '}
                <a
                  href="https://github.com/Raflyf/WallpaperLive/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center pointer-coarse:min-h-11 underline text-accent-text"
                >
                  WallpaperLive
                </a>{' '}
                ·{' '}
                <a
                  href="https://github.com/Raflyf/TransparentBar/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center pointer-coarse:min-h-11 underline text-accent-text"
                >
                  TransparentBar
                </a>{' '}
                ·{' '}
                <a
                  href="https://github.com/Raflyf/Ferric/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center pointer-coarse:min-h-11 underline text-accent-text"
                >
                  Ferric
                </a>{' '}
                ·{' '}
                <a
                  href="https://github.com/Raflyf/Ferric/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center pointer-coarse:min-h-11 underline text-accent-text"
                >
                  Ferric Android
                </a>
              </span>
            )}
          </p>
        </div>

        {/* Right Column: Interactive 4-App Live Suite Deck */}
        <div
          ref={deckColRef}
          className="lg:col-span-5 will-change-transform"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onFocus={() => setIsHovering(true)}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsHovering(false);
            }
          }}
        >
          <div
            data-reveal="scale"
            data-reveal-once
            data-spotlight="tilt"
            className="motion-card rounded-3xl border border-fg/15 bg-surface p-4 sm:p-5 shadow-sm"
          >
            {/* Deck Top Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-fg/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={currentItem.icon}
                  alt=""
                  width="28"
                  height="28"
                  className="h-7 w-7 object-contain shrink-0"
                  decoding="async"
                />
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-fg leading-tight">
                    {currentItem.name}
                  </div>
                  <div className="text-[11px] font-mono text-fg/70">
                    {currentItem.platform} · {currentItem.version}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0 ml-auto">
                <span className="text-[11px] font-mono font-semibold text-fg/75 tabular-nums px-1.5">
                  0{activeSlide + 1} / 0{deckItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsPaused(curr => !curr)}
                  aria-pressed={isPaused}
                  aria-label={isPaused ? (isId ? 'Lanjutkan rotasi otomatis' : 'Resume auto showcase') : (isId ? 'Jeda rotasi otomatis' : 'Pause auto showcase')}
                  className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 inline-flex items-center justify-center rounded-xl border border-fg/15 bg-canvas/80 hover:border-burnt text-fg transition-colors cursor-pointer"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label={isId ? 'Aplikasi sebelumnya' : 'Previous app'}
                  className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 inline-flex items-center justify-center rounded-xl border border-fg/15 bg-canvas/80 hover:border-burnt text-fg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label={isId ? 'Aplikasi berikutnya' : 'Next app'}
                  className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 inline-flex items-center justify-center rounded-xl border border-fg/15 bg-canvas/80 hover:border-burnt text-fg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Active App Interactive Preview Frame */}
            <div
              key={currentItem.id}
              className={slideDir > 0 ? 'motion-swap-next space-y-3.5' : 'motion-swap-prev space-y-3.5'}
            >
              <button
                type="button"
                onClick={() => jumpToShowcase(currentItem.workbenchTab)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-fg/15 bg-ink aspect-video cursor-pointer focus-visible:outline-2 focus-visible:outline-burnt"
                aria-label={`${isId ? 'Buka pratinjau di Workbench:' : 'Open preview in Workbench:'} ${currentItem.name}`}
              >
                <picture className="block w-full h-full">
                  <source type="image/webp" srcSet={currentItem.previewSrcSet} sizes="(max-width: 1024px) 90vw, 460px" />
                  <img
                    src={currentItem.preview}
                    alt={currentItem.previewAlt}
                    width={640}
                    height={360}
                    fetchPriority={activeSlide === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </picture>
                <span className="absolute bottom-2.5 right-2.5 rounded-full bg-ink/90 border border-cream/25 px-3 py-1 text-[11px] font-mono font-semibold text-cream shadow-sm inline-flex items-center gap-1.5">
                  <span>{isId ? 'Buka di Workbench' : 'Open Workbench'}</span>
                  <ArrowRight className="w-3 h-3 text-burnt" aria-hidden="true" />
                </span>
              </button>

              <div className="space-y-1.5 px-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display font-bold text-sm sm:text-base text-fg leading-snug">
                    {currentItem.title}
                  </h2>
                  <span className="shrink-0 rounded-full bg-burnt px-2.5 py-0.5 text-[11px] font-mono font-bold text-ink tabular-nums">
                    {currentItem.metric}
                  </span>
                </div>
                <p className="text-xs text-fg/75 leading-relaxed line-clamp-2 min-h-[2.4rem]">
                  {currentItem.desc}
                </p>
              </div>
            </div>

            {/* Quick Deck App Selector + Product Page Link */}
            <div className="mt-4 pt-3 border-t border-fg/10 flex flex-col gap-2.5">
              <div className="grid grid-cols-4 gap-1.5" role="group" aria-label={isId ? 'Pilih aplikasi pratinjau' : 'Select preview application'}>
                {deckItems.map((item, idx) => {
                  const selected = idx === activeSlide;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectSlide(idx)}
                      aria-pressed={selected}
                      className={`min-h-11 sm:min-h-9 rounded-xl px-2 py-1.5 text-[11px] font-mono font-semibold transition-colors cursor-pointer truncate ${
                        selected
                          ? 'bg-inverse text-on-inverse shadow-2xs'
                          : 'bg-canvas/75 text-fg/80 hover:bg-fg/10 border border-fg/10'
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 px-0.5">
                <button
                  type="button"
                  onClick={() => jumpToShowcase(currentItem.workbenchTab)}
                  className="min-h-11 sm:min-h-8 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-text hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>{isId ? 'Lihat detail di Workbench' : 'Inspect inside Workbench'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <a
                  href={currentItem.productHref}
                  className="min-h-11 sm:min-h-8 inline-flex items-center gap-1 text-xs font-mono text-fg/80 hover:text-accent-text"
                >
                  <span>{isId ? 'Halaman produk' : 'Product page'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 4 Interactive Telemetry Metric Cards (click jumps directly to app showcase) */}
      <div className="motion-sequence grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-4 mt-12 pt-8 border-t border-fg/10">
        {statCards.map((card, idx) => (
          <button
            key={idx}
            type="button"
            data-reveal
            data-spotlight="tilt"
            onClick={() => jumpToShowcase(card.tab)}
            className="motion-card group text-left bg-surface p-5 rounded-2xl border border-fg/10 flex items-start gap-3.5 cursor-pointer"
          >
            <span className="p-2.5 rounded-xl bg-fg/5 text-accent-text shrink-0 group-hover:bg-burnt group-hover:text-ink transition-colors inline-flex">
              {card.icon}
            </span>
            <span className="block min-w-0 flex-1">
              <span className="font-display font-bold text-2xl text-fg tabular-nums flex items-center justify-between gap-2">
                <span>{card.value}</span>
                <ArrowRight className="w-3.5 h-3.5 text-fg/45 group-hover:text-accent-text group-hover:translate-x-0.5 transition-[color,transform] shrink-0" aria-hidden="true" />
              </span>
              <span className="block text-xs text-fg/75 font-medium mt-0.5 leading-relaxed">
                {card.label}
              </span>
            </span>
          </button>
        ))}
      </div>

    </section>
  );
};
