import React, { useState } from 'react';
import { Translation, type Language } from '../types/content';
import type { SimulatorTabKey } from '../types/schema';
import {
  Download,
  ArrowRight,
  ArrowUpRight,
  Monitor,
  ChevronDown,
} from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import type { ProductReleases, ReleaseState } from '../releases';
import releaseManifest from '../release-manifest.json';

interface HeroProps {
  t: Translation;
  releases: ProductReleases;
  lang: Language;
  onSelectShowcaseTab: (tab: SimulatorTabKey) => void;
}

interface QuickAppItem {
  id: 'wallpaperlive' | 'transparentbar' | 'ferric' | 'ferricAndroid';
  name: string;
  role: string;
  platform: string;
  footprint: string;
  version: string;
  icon: string;
  release: ReleaseState;
  workbenchTab: SimulatorTabKey;
  productHref: string;
}

export const Hero: React.FC<HeroProps> = ({ t, releases, lang, onSelectShowcaseTab }) => {
  const isId = lang === 'id';
  const [activeAppId, setActiveAppId] = useState<QuickAppItem['id']>('wallpaperlive');

  const anyUnavailable =
    releases.WallpaperLive.status === 'unavailable' ||
    releases.TransparentBar.status === 'unavailable' ||
    releases.Ferric.status === 'unavailable' ||
    releases.FerricAndroid.status === 'unavailable';
  const androidVer =
    releases.FerricAndroid.version?.replace(/^android-/, '') ??
    releaseManifest.FerricAndroid.tag.replace(/^android-/, '');

  const jumpToShowcase = (tab: SimulatorTabKey) => {
    onSelectShowcaseTab(tab);
    scrollToSection('simulator')();
  };

  const quickApps: QuickAppItem[] = [
    {
      id: 'wallpaperlive',
      name: 'WallpaperLive',
      role: t.hero.roles.wallpaperlive,
      platform: 'Windows 10/11',
      footprint: t.hero.stat1,
      version: releases.WallpaperLive.version ?? releaseManifest.WallpaperLive.tag,
      icon: '/icons/wallpaperlive-128-v1.webp',
      release: releases.WallpaperLive,
      workbenchTab: 'desktop',
      productHref: isId ? '/wallpaperlive/id' : '/wallpaperlive',
    },
    {
      id: 'transparentbar',
      name: 'TransparentBar',
      role: t.hero.roles.transparentbar,
      platform: 'Windows 10/11',
      footprint: t.hero.stat2,
      version: releases.TransparentBar.version ?? releaseManifest.TransparentBar.tag,
      icon: '/icons/transparentbar-128-v2.webp',
      release: releases.TransparentBar,
      workbenchTab: 'taskbar',
      productHref: isId ? '/transparentbar/id' : '/transparentbar',
    },
    {
      id: 'ferric',
      name: 'Ferric Desktop',
      role: t.hero.roles.ferric,
      platform: 'Windows 10/11',
      footprint: t.hero.stat3,
      version: releases.Ferric.version ?? releaseManifest.Ferric.tag,
      icon: '/icons/ferric-128-v2.webp',
      release: releases.Ferric,
      workbenchTab: 'ferric',
      productHref: isId ? '/ferric/id' : '/ferric',
    },
    {
      id: 'ferricAndroid',
      name: 'Ferric Android',
      role: t.hero.roles.ferricAndroid,
      platform: 'Android 9+',
      footprint: t.hero.stat4,
      version: androidVer,
      icon: '/icons/ferric-128-v2.webp',
      release: releases.FerricAndroid,
      workbenchTab: 'ferricAndroid',
      productHref: isId ? '/ferric-android/id' : '/ferric-android',
    },
  ];

  return (
    <section className="relative overflow-hidden pt-10 pb-12 md:pt-16 md:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">

          {/* Left Column: Clear Product Statement & Direct Actions */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-fg/12 text-xs font-mono text-fg/85">
              <span className="hero-status-dot h-2 w-2 rounded-full bg-burnt shrink-0" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="hero-headline-rise font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight text-fg leading-[1.03]">
              <span className="block">{t.hero.titlePart1}</span>
              <span className="block text-burnt italic font-normal">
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
                <span>{t.hero.ctaWatch}</span>
              </button>
            </div>

            <p className="text-xs font-mono text-fg/70 pt-1 leading-relaxed">
              Windows 10/11 x64 & Android 9+ · Rust Native · {t.hero.metaInfo}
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

          {/* Right Column: Functional 4-App Quick-Access Launcher */}
          <div className="lg:col-span-5">
            <div
              className="rounded-3xl border border-fg/12 border-t-2 border-t-burnt/70 bg-surface divide-y divide-fg/10 overflow-hidden shadow-xs"
              aria-label={t.hero.quickAccessLabel}
            >
              {quickApps.map(app => {
                const isOpen = activeAppId === app.id;
                const directUrl = app.release.downloadUrl;
                return (
                  <div
                    key={app.id}
                    data-spotlight
                    className={`transition-colors border-l-2 ${isOpen ? 'bg-fg/[0.035] border-l-burnt' : 'border-l-transparent hover:bg-fg/[0.02]'}`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`hero-app-panel-${app.id}`}
                      onClick={() => setActiveAppId(app.id)}
                      className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={app.icon}
                          alt=""
                          width="36"
                          height="36"
                          decoding="async"
                          className="h-9 w-9 shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display font-bold text-base text-fg leading-tight">
                              {app.name}
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-accent-text tabular-nums">
                              {app.version}
                            </span>
                          </div>
                          <p className="text-xs text-fg/70 truncate mt-0.5">
                            {app.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="hidden sm:inline font-mono text-xs font-bold text-fg/85 tabular-nums">
                          {app.footprint}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`w-4 h-4 text-fg/70 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-burnt' : ''
                          }`}
                        />
                      </div>
                    </button>

                    <div
                      id={`hero-app-panel-${app.id}`}
                      className="hero-app-panel"
                      data-open={isOpen}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div>
                        <div className="px-4 sm:px-5 pb-4 pt-0.5 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-fg/75">
                            {app.platform}
                            <span className="sm:hidden"> · <strong className="text-fg/90 tabular-nums">{app.footprint}</strong></span>
                          </span>

                          <div className="flex flex-wrap items-center gap-2">
                            {directUrl ? (
                              <a
                                href={directUrl}
                                rel="nofollow"
                                className="motion-button min-h-9 pointer-coarse:min-h-11 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-burnt text-ink font-semibold text-xs hover:bg-burnt-hover transition-colors"
                              >
                                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.hero.quickDownload}</span>
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={scrollToSection('download')}
                                className="motion-button min-h-9 pointer-coarse:min-h-11 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-burnt text-ink font-semibold text-xs hover:bg-burnt-hover transition-colors cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.hero.quickDownload}</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => jumpToShowcase(app.workbenchTab)}
                              className="motion-button min-h-9 pointer-coarse:min-h-11 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-fg/15 bg-canvas/80 text-fg hover:border-burnt text-xs font-medium transition-colors cursor-pointer"
                            >
                              <span>{t.hero.quickPreview}</span>
                            </button>

                            <a
                              href={app.productHref}
                              className="min-h-9 pointer-coarse:min-h-11 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-accent-text hover:underline underline-offset-4"
                            >
                              <span>{t.hero.quickDetails}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
