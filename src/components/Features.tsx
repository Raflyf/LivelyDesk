import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Translation, type Language } from '../types/content';
import type { SimulatorTabKey } from '../types/schema';
import { Cpu, Music, Clock, Layers, Smartphone, ShieldCheck, ArrowUpRight, Monitor } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

type FeatureScope = 'all' | 'wallpaperlive' | 'transparentbar' | 'ferric' | 'ferricAndroid';

interface FeaturesProps {
  t: Translation;
  lang: Language;
  onSelectShowcaseTab: (tab: SimulatorTabKey) => void;
}

export const Features: React.FC<FeaturesProps> = ({ t, lang, onSelectShowcaseTab }) => {
  const isId = lang === 'id';
  const { items } = t.features;
  const [scope, setScope] = useState<FeatureScope>('all');
  const [indicator, setIndicator] = useState<{ left: number; top: number; width: number; height: number; ready: boolean }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const filterRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<FeatureScope, HTMLButtonElement | null>>({
    all: null,
    wallpaperlive: null,
    transparentbar: null,
    ferric: null,
    ferricAndroid: null,
  });

  const filterTabs: { id: FeatureScope; label: string }[] = [
    { id: 'all', label: isId ? 'Semua Suite' : 'All 4 Apps' },
    { id: 'wallpaperlive', label: 'WallpaperLive' },
    { id: 'transparentbar', label: 'TransparentBar' },
    { id: 'ferric', label: 'Ferric Desktop' },
    { id: 'ferricAndroid', label: 'Ferric Android' },
  ];

  const syncIndicator = useCallback(() => {
    const container = filterRef.current;
    const btn = btnRefs.current[scope];
    if (!container || !btn) return;
    setIndicator({
      left: btn.offsetLeft,
      top: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight,
      ready: true,
    });
  }, [scope]);

  useEffect(() => {
    let rafId = 0;
    const schedule = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        syncIndicator();
      });
    };
    schedule();
    const container = filterRef.current;
    const ro = container && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (container && ro) ro.observe(container);
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [syncIndicator]);

  const showF1 = scope === 'all' || scope === 'wallpaperlive';
  const showF2 = scope === 'all' || scope === 'ferric';

  const secondaryCards: {
    scopes: FeatureScope[];
    icon: React.ReactNode;
    title: string;
    desc: string;
    spec: string;
    productHref: string;
    workbenchTab: SimulatorTabKey;
  }[] = [
    {
      scopes: ['all', 'wallpaperlive'],
      icon: <Clock className="w-5 h-5 text-accent-text" aria-hidden="true" />,
      title: items.f3Title,
      desc: items.f3Desc,
      spec: 'WallpaperLive',
      productHref: isId ? '/wallpaperlive/id' : '/wallpaperlive',
      workbenchTab: 'library',
    },
    {
      scopes: ['all', 'transparentbar'],
      icon: <Layers className="w-5 h-5 text-accent-text" aria-hidden="true" />,
      title: items.f4Title,
      desc: items.f4Desc,
      spec: 'TransparentBar',
      productHref: isId ? '/transparentbar/id' : '/transparentbar',
      workbenchTab: 'taskbar',
    },
    {
      scopes: ['all', 'ferricAndroid'],
      icon: <Smartphone className="w-5 h-5 text-accent-text" aria-hidden="true" />,
      title: items.f5Title,
      desc: items.f5Desc,
      spec: items.f5Spec,
      productHref: isId ? '/ferric-android/id' : '/ferric-android',
      workbenchTab: 'ferricAndroid',
    },
    {
      scopes: ['all', 'wallpaperlive', 'transparentbar', 'ferric', 'ferricAndroid'],
      icon: <ShieldCheck className="w-5 h-5 text-accent-text" aria-hidden="true" />,
      title: items.f6Title,
      desc: items.f6Desc,
      spec: items.f6Spec,
      productHref: isId ? '/doc/id' : '/doc',
      workbenchTab: 'desktop',
    },
  ];

  const visibleSecondary = secondaryCards.filter(card => card.scopes.includes(scope));

  const inspectTab = (tab: SimulatorTabKey) => {
    onSelectShowcaseTab(tab);
    scrollToSection('simulator')();
  };

  return (
    <section id="features" className="py-16 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto">

      {/* Header */}
      <div data-reveal className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <p className="text-xs font-mono uppercase tracking-wider text-accent-text font-semibold">
          {t.features.badge}
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-fg tracking-tight">
          {t.features.title}
        </h2>
        <p className="text-sm sm:text-base text-fg/75 leading-relaxed">
          {t.features.subtitle}
        </p>
      </div>

      {/* Interactive App Capability Filter */}
      <div
        ref={filterRef}
        data-reveal
        role="group"
        aria-label={isId ? 'Filter fitur berdasarkan aplikasi' : 'Filter capabilities by application'}
        className="showcase-tablist flex flex-wrap items-center justify-center gap-2 mb-10"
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
        {filterTabs.map(tab => {
          const active = scope === tab.id;
          return (
            <button
              key={tab.id}
              ref={el => { btnRefs.current[tab.id] = el; }}
              type="button"
              aria-pressed={active}
              onClick={() => setScope(tab.id)}
              className={`relative z-10 min-h-11 px-4 py-2 rounded-2xl text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer ${
                active
                  ? (indicator.ready ? 'text-on-inverse font-bold' : 'bg-inverse text-on-inverse font-bold')
                  : 'bg-surface/90 hover:bg-fg/10 text-fg/85 border border-fg/15'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Asymmetric Editorial Bento Grid */}
      <div data-reveal>
        <div key={scope} className="motion-swap space-y-5">
          {(showF1 || showF2) && (
            <div className="motion-sequence grid grid-cols-1 lg:grid-cols-12 gap-5">
              {showF1 && (
                <article
                  data-spotlight
                  data-tilt="true"
                  className={`motion-card ${showF2 ? 'lg:col-span-7' : 'lg:col-span-12'} bg-surface p-7 sm:p-8 rounded-3xl border border-fg/10 hover:border-burnt/40 shadow-xs flex flex-col justify-between gap-6`}
                >
                  <span aria-hidden="true" className="corner-tick corner-tick-tl" />
                  <span aria-hidden="true" className="corner-tick corner-tick-tr" />
                  <span aria-hidden="true" className="corner-tick corner-tick-bl" />
                  <span aria-hidden="true" className="corner-tick corner-tick-br" />
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-fg/5 flex items-center justify-center">
                      <Cpu className="w-5 h-5 text-accent-text" aria-hidden="true" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-fg/5 border border-fg/10 text-[11px] font-mono text-fg/80 font-semibold">
                      {t.features.featuredBadge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-fg mb-3">
                    {items.f1Title}
                  </h3>
                  <p className="text-sm text-fg/75 leading-relaxed">
                    {items.f1Desc}
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {items.f1Tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg bg-fg/5 border border-fg/10 text-[11px] font-mono text-fg/85">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-fg/10 text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => inspectTab('library')}
                      className="min-h-11 sm:min-h-8 inline-flex items-center gap-1.5 text-accent-text font-semibold hover:underline underline-offset-4 cursor-pointer"
                    >
                      <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isId ? 'Lihat di Workbench' : 'Inspect in Workbench'}</span>
                    </button>
                    <a
                      href={isId ? '/wallpaperlive/id' : '/wallpaperlive'}
                      className="min-h-11 sm:min-h-8 inline-flex items-center gap-1 text-fg/80 hover:text-accent-text"
                    >
                      <span>{isId ? 'Spesifikasi WallpaperLive' : 'WallpaperLive specs'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )}

              {showF2 && (
                <article
                  data-spotlight
                  data-tilt="true"
                  className={`motion-card ${showF1 ? 'lg:col-span-5' : 'lg:col-span-12'} bg-surface p-7 sm:p-8 rounded-3xl border border-fg/10 hover:border-burnt/40 shadow-xs flex flex-col justify-between gap-6`}
                >
                  <span aria-hidden="true" className="corner-tick corner-tick-tl" />
                  <span aria-hidden="true" className="corner-tick corner-tick-tr" />
                  <span aria-hidden="true" className="corner-tick corner-tick-bl" />
                  <span aria-hidden="true" className="corner-tick corner-tick-br" />
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-fg/5 flex items-center justify-center">
                      <Music className="w-5 h-5 text-accent-text" aria-hidden="true" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-fg/5 border border-fg/10 text-[11px] font-mono text-fg/80 font-semibold">
                      {t.features.featuredBadge2}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-fg mb-3">
                    {items.f2Title}
                  </h3>
                  <p className="text-sm text-fg/75 leading-relaxed">
                    {items.f2Desc}
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {items.f2Tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg bg-fg/5 border border-fg/10 text-[11px] font-mono text-fg/85">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-fg/10 text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => inspectTab('ferric')}
                      className="min-h-11 sm:min-h-8 inline-flex items-center gap-1.5 text-accent-text font-semibold hover:underline underline-offset-4 cursor-pointer"
                    >
                      <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isId ? 'Lihat di Workbench' : 'Inspect in Workbench'}</span>
                    </button>
                    <a
                      href={isId ? '/ferric/id' : '/ferric'}
                      className="min-h-11 sm:min-h-8 inline-flex items-center gap-1 text-fg/80 hover:text-accent-text"
                    >
                      <span>{isId ? 'Spesifikasi Ferric' : 'Ferric specs'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )}
          </div>
        )}

          {/* Supporting Cards */}
          <div className={`motion-sequence grid grid-cols-1 ${visibleSecondary.length <= 2 ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'} auto-rows-fr gap-5`}>
            {visibleSecondary.map(card => (
              <article
                key={card.title}
                data-spotlight
                className="motion-card bg-surface p-6 rounded-3xl border border-fg/10 hover:border-burnt/40 shadow-xs flex flex-col justify-between gap-4"
              >
              <div>
                <div className="w-10 h-10 rounded-xl bg-fg/5 flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <h3 className="font-display text-base font-bold text-fg mb-2">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-fg/75 leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <div className="pt-3 border-t border-fg/10 flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-accent-text font-semibold">{card.spec}</span>
                <a
                  href={card.productHref}
                  className="min-h-11 sm:min-h-8 inline-flex items-center gap-1 text-fg/80 hover:text-accent-text"
                >
                  <span>{isId ? 'Detail' : 'Details'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              </article>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};
