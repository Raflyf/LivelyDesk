import React from 'react';
import { Translation, type Language } from '../types/content';
import type { SimulatorTabKey } from '../types/schema';
import {
  Download,
  Heart,
  ArrowRight,
  Layers,
  Zap,
  Music,
  Smartphone,
  Monitor,
} from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import type { ProductReleases } from '../releases';
import releaseManifest from '../release-manifest.json';
import { LiveDesktopStage } from './LiveDesktopStage';

interface HeroProps {
  t: Translation;
  releases: ProductReleases;
  lang: Language;
  onSelectShowcaseTab: (tab: SimulatorTabKey) => void;
}

export const Hero: React.FC<HeroProps> = ({ t, releases, lang, onSelectShowcaseTab }) => {
  const anyUnavailable =
    releases.WallpaperLive.status === 'unavailable' ||
    releases.TransparentBar.status === 'unavailable' ||
    releases.Ferric.status === 'unavailable' ||
    releases.FerricAndroid.status === 'unavailable';
  const androidVer = releases.FerricAndroid.version?.replace(/^android-/, '') ?? releaseManifest.FerricAndroid.tag.replace(/^android-/, '');

  const jumpToShowcase = (tab: SimulatorTabKey) => {
    onSelectShowcaseTab(tab);
    scrollToSection('simulator')();
  };

  const telemetryQuadrants: {
    app: string;
    value: string;
    label: string;
    tab: SimulatorTabKey;
    icon: React.ReactNode;
  }[] = [
    { app: 'WallpaperLive', value: t.hero.stat1, label: t.hero.stat1Sub, tab: 'desktop', icon: <Zap className="w-4 h-4" aria-hidden="true" /> },
    { app: 'TransparentBar', value: t.hero.stat2, label: t.hero.stat2Sub, tab: 'taskbar', icon: <Layers className="w-4 h-4" aria-hidden="true" /> },
    { app: 'Ferric Desktop', value: t.hero.stat3, label: t.hero.stat3Sub, tab: 'ferric', icon: <Music className="w-4 h-4" aria-hidden="true" /> },
    { app: 'Ferric Android', value: t.hero.stat4, label: t.hero.stat4Sub, tab: 'ferricAndroid', icon: <Smartphone className="w-4 h-4" aria-hidden="true" /> },
  ];

  return (
    <section className="relative overflow-hidden pt-10 pb-14 md:pt-14 md:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Column: LivelyDesk Editorial Product Pitch & Magnetic Actions */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <h1 className="hero-headline-rise font-display text-4xl sm:text-5xl md:text-6xl xl:text-[3.9rem] font-extrabold tracking-tight text-fg leading-[1.05]">
              <span className="block">{t.hero.titlePart1}</span>
              <span className="block text-burnt italic font-normal">
                {t.hero.titlePart2}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-fg/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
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
              WallpaperLive {releases.WallpaperLive.version ?? releaseManifest.WallpaperLive.tag} · TransparentBar {releases.TransparentBar.version ?? releaseManifest.TransparentBar.tag} · Ferric {releases.Ferric.version ?? releaseManifest.Ferric.tag} · Ferric Android {androidVer}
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

          {/* Right Column: Interactive Living Windows 11 + Audio Desktop Simulation */}
          <div className="lg:col-span-6">
            <LiveDesktopStage
              t={t}
              lang={lang}
              onInspectTab={jumpToShowcase}
            />
          </div>

        </div>

        {/* Single Unified Native Telemetry Instrument Strip */}
        <div
          data-reveal
          className="mt-12 rounded-2xl border border-fg/12 bg-surface divide-y sm:divide-y-0 sm:divide-x divide-fg/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden"
        >
          {telemetryQuadrants.map((item, idx) => (
            <button
              key={idx}
              type="button"
              data-spotlight
              onClick={() => jumpToShowcase(item.tab)}
              className="group text-left p-5 hover:bg-fg/[0.025] transition-colors flex flex-col justify-between gap-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-text">
                  {item.icon}
                  <span>{item.app}</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-fg/40 group-hover:text-accent-text group-hover:translate-x-0.5 transition-[color,transform] shrink-0" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display font-bold text-2xl sm:text-[1.75rem] text-fg tabular-nums leading-tight">
                  {item.value}
                </p>
                <p className="text-xs text-fg/75 mt-1 leading-relaxed">
                  {item.label}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
