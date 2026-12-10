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
import { scrollToSection } from '../utils/scroll';
import type { ProductReleases } from '../releases';
import releaseManifest from '../release-manifest.json';
import { HeroMagneticGrid } from './HeroMagneticGrid';

interface HeroProps {
  t: Translation;
  releases: ProductReleases;
  lang: Language;
  onSelectShowcaseTab: (tab: SimulatorTabKey) => void;
}

const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_+';

function ScrambleText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number>(0);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [text]);

  const trigger = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    let step = 0;
    const total = text.length;
    timerRef.current = window.setInterval(() => {
      step += 0.75;
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || ch === '·' || ch === '/' || ch === '&' || idx < step) return ch;
          return CIPHER_CHARS[(Math.floor(step * 7) + idx * 5) % CIPHER_CHARS.length];
        })
        .join('');
      setDisplay(next);
      if (step >= total) {
        window.clearInterval(timerRef.current);
        timerRef.current = 0;
        setDisplay(text);
      }
    }, 22);
  };

  return (
    <span onMouseEnter={trigger} className="cursor-default">
      {display}
    </span>
  );
}

interface DeckItem {
  id: 'wallpaperlive' | 'transparentbar' | 'ferric' | 'ferricAndroid';
  name: string;
  version: string;
  platform: string;
  metric: string;
  title: string;
  desc: string;
  tags: string[];
  icon: string;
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
      version: releases.WallpaperLive.version ?? releaseManifest.WallpaperLive.tag,
      platform: 'Windows 10/11',
      metric: `${t.hero.stat1} tray`,
      title: t.features.items.f1Title,
      desc: t.download.wpDesc,
      tags: t.features.items.f1Tags.slice(0, 4),
      icon: '/icons/wallpaperlive-128-v1.webp',
      workbenchTab: 'desktop',
      productHref: isId ? '/wallpaperlive/id' : '/wallpaperlive',
    },
    {
      id: 'transparentbar',
      name: t.download.tbTitle,
      version: releases.TransparentBar.version ?? releaseManifest.TransparentBar.tag,
      platform: 'Windows 10/11',
      metric: `${t.hero.stat2} host`,
      title: t.features.items.f4Title,
      desc: t.download.tbDesc,
      tags: ['Win11 XAML', 'Win10 DWM', 'Per-Monitor', 'Named Pipe IPC'],
      icon: '/icons/transparentbar-128-v2.webp',
      workbenchTab: 'taskbar',
      productHref: isId ? '/transparentbar/id' : '/transparentbar',
    },
    {
      id: 'ferric',
      name: 'Ferric Desktop',
      version: releases.Ferric.version ?? releaseManifest.Ferric.tag,
      platform: 'Windows 10/11',
      metric: `${t.hero.stat3} idle`,
      title: t.features.items.f2Title,
      desc: t.download.frDesc,
      tags: t.features.items.f2Tags.slice(0, 4),
      icon: '/icons/ferric-128-v2.webp',
      workbenchTab: 'ferric',
      productHref: isId ? '/ferric/id' : '/ferric',
    },
    {
      id: 'ferricAndroid',
      name: t.download.frATitle,
      version: androidVer,
      platform: 'Android 9+',
      metric: t.hero.stat4,
      title: t.features.items.f5Title,
      desc: t.download.frADesc,
      tags: ['64-Bit Oboe', 'AGSL Liquid Glass', 'Share Studio MP4', 'TOFU Connect'],
      icon: '/icons/ferric-128-v2.webp',
      workbenchTab: 'ferricAndroid',
      productHref: isId ? '/ferric-android/id' : '/ferric-android',
    },
  ];

  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [manualPaused, setManualPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    setTabHidden(document.hidden);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) setManualPaused(true);
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const isPaused = manualPaused || hoverPaused || focusPaused || tabHidden;
  const currentItem = deckItems[index] ?? deckItems[0];

  const selectIndex = (nextIdx: number) => {
    if (nextIdx === index) return;
    setSlideDir(nextIdx > index ? 1 : -1);
    setIndex(nextIdx);
    setCycle(c => c + 1);
  };

  const stepSlide = (delta: 1 | -1) => {
    setSlideDir(delta);
    setIndex(curr => (curr + delta + deckItems.length) % deckItems.length);
    setCycle(c => c + 1);
  };

  const handleProgressEnd = (event: React.AnimationEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || deckItems.length <= 1) return;
    stepSlide(1);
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
    <section className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20">
      <HeroMagneticGrid />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Column: Masked Curtain Editorial Copy & Magnetic Actions */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="flex justify-center lg:justify-start">
              <p className="text-xs font-mono tracking-wide uppercase text-fg/75 border-b border-fg/15 pb-1.5">
                <ScrambleText text={t.hero.badge} />
              </p>
            </div>

            <h1 className="curtain-rise font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.1rem] font-extrabold tracking-tight text-fg leading-[1.05]">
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
                data-magnetic="true"
                onClick={scrollToSection('download')}
                className="motion-button w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-burnt text-ink font-semibold text-sm hover:bg-burnt-hover cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 opacity-75" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-magnetic="true"
                onClick={scrollToSection('simulator')}
                className="motion-button w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-surface text-fg border border-fg/20 font-semibold text-sm hover:border-burnt cursor-pointer"
              >
                <Monitor className="w-4 h-4 text-accent-text" aria-hidden="true" />
                <span>{t.nav.simulator}</span>
              </button>

              <button
                type="button"
                data-magnetic="true"
                onClick={scrollToSection('support')}
                className="motion-button w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-inverse text-on-inverse font-semibold text-sm hover:bg-inverse/90 cursor-pointer"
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

          {/* Right Column: RaflyfPorto-style Clean Editorial Featured Suite Deck (no duplicate video frame) */}
          <div className="lg:col-span-5">
            <div
              data-spotlight
              data-tilt="true"
              onPointerEnter={e => { if (e.pointerType === 'mouse') setHoverPaused(true); }}
              onPointerLeave={e => { if (e.pointerType === 'mouse') setHoverPaused(false); }}
              onFocus={e => { if ((e.target as HTMLElement).matches?.(':focus-visible')) setFocusPaused(true); }}
              onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusPaused(false); }}
              className="motion-card relative rounded-3xl border border-fg/15 bg-surface p-5 sm:p-7"
            >
              <span aria-hidden="true" className="corner-tick corner-tick-tl" />
              <span aria-hidden="true" className="corner-tick corner-tick-tr" />
              <span aria-hidden="true" className="corner-tick corner-tick-bl" />
              <span aria-hidden="true" className="corner-tick corner-tick-br" />

              {/* Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-fg/10">
                <span className="font-mono text-xs uppercase tracking-wider text-fg/70">
                  {isId ? 'Sorotan Suite' : 'Suite Spotlight'}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-fg/5 border border-fg/15 px-2.5 py-1 text-[11px] font-mono font-semibold text-fg/80 tabular-nums">
                    0{index + 1} / 0{deckItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setManualPaused(p => !p)}
                    aria-pressed={manualPaused}
                    aria-label={manualPaused ? (isId ? 'Lanjutkan rotasi otomatis' : 'Resume auto showcase') : (isId ? 'Jeda rotasi otomatis' : 'Pause auto showcase')}
                    className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 inline-flex items-center justify-center rounded-full border border-fg/15 bg-canvas/80 hover:border-burnt text-fg transition-colors cursor-pointer"
                  >
                    {manualPaused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label={isId ? 'Aplikasi sebelumnya' : 'Previous app'}
                    className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 inline-flex items-center justify-center rounded-full border border-fg/15 bg-canvas/80 hover:border-burnt text-fg transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    aria-label={isId ? 'Aplikasi berikutnya' : 'Next app'}
                    className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 inline-flex items-center justify-center rounded-full border border-fg/15 bg-canvas/80 hover:border-burnt text-fg transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Clean Text + Spec Card Body (mirrors HeroDeck layout without duplicating Workbench video) */}
              <div
                key={currentItem.id}
                className={`${slideDir > 0 ? 'motion-swap-next' : 'motion-swap-prev'} mt-5 flex min-h-[268px] flex-col justify-between`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={currentItem.icon}
                        alt=""
                        width="32"
                        height="32"
                        decoding="async"
                        className="h-8 w-8 object-contain shrink-0"
                      />
                      <span className="rounded-full bg-burnt px-2.5 py-0.5 text-[11px] font-mono font-bold text-ink">
                        {currentItem.version}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-fg/70">
                      {currentItem.platform}
                    </span>
                  </div>

                  <h2 className="font-display mt-4 text-2xl font-extrabold tracking-tight text-fg sm:text-[1.65rem]">
                    {currentItem.name}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-accent-text">
                    {currentItem.title}
                  </p>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-fg/75 line-clamp-3">
                    {currentItem.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {currentItem.tags.map(tag => (
                      <span
                        key={tag}
                        className="rounded-lg border border-fg/12 bg-canvas/75 px-2.5 py-1 text-[11px] font-mono text-fg/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-fg/10 pt-4">
                  <span className="font-mono text-xs font-bold text-fg tabular-nums">
                    {currentItem.metric}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={currentItem.productHref}
                      className="min-h-11 sm:min-h-9 inline-flex items-center gap-1 rounded-full border border-fg/15 bg-canvas/80 px-3.5 py-1.5 text-xs font-semibold text-fg hover:border-burnt transition-colors"
                    >
                      <span>{isId ? 'Detail' : 'Details'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => jumpToShowcase(currentItem.workbenchTab)}
                      className="min-h-11 sm:min-h-9 inline-flex items-center gap-1.5 rounded-full bg-burnt px-3.5 py-1.5 text-xs font-bold text-ink hover:bg-burnt-hover transition-colors cursor-pointer"
                    >
                      <span>{isId ? 'Lihat Showcase' : 'Open Workbench'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Smooth CSS 8s Progress Rail + App Selector Dots */}
              <div className="deck-progress-track mt-4" aria-hidden="true" key={`prog-${index}-${cycle}`}>
                <div
                  className="deck-progress-fill"
                  style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                  onAnimationEnd={handleProgressEnd}
                />
              </div>

              <div
                className="mt-2 flex flex-wrap items-center gap-1"
                role="group"
                aria-label={isId ? 'Pilih aplikasi unggulan' : 'Select featured app'}
              >
                {deckItems.map((item, itemIdx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={itemIdx === index ? 'true' : undefined}
                    aria-label={item.name}
                    title={item.name}
                    onClick={() => selectIndex(itemIdx)}
                    className="flex min-h-10 items-center px-1 cursor-pointer"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        itemIdx === index ? 'w-7 bg-burnt' : 'w-2.5 bg-fg/25 hover:bg-fg/55'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* 4 Interactive Telemetry Metric Cards */}
        <div className="motion-sequence grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-4 mt-12 pt-8 border-t border-fg/10">
          {statCards.map((card, idx) => (
            <button
              key={idx}
              type="button"
              data-reveal
              data-spotlight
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
      </div>

    </section>
  );
};
