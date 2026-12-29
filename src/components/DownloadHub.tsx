import React from 'react';
import { Translation, type Language } from '../types/content';
import type { ProductReleases } from '../releases';
import { Download, Github, Monitor, Terminal, ExternalLink, Package, ShieldCheck, Lock } from 'lucide-react';

interface DownloadHubProps {
  t: Translation;
  releases: ProductReleases;
  lang: Language;
}

export const DownloadHub: React.FC<DownloadHubProps> = ({ t, releases, lang }) => {
  const wl = releases.WallpaperLive;
  const tb = releases.TransparentBar;
  const fr = releases.Ferric;
  const frA = releases.FerricAndroid;
  const numberLocale = lang === 'id' ? 'id-ID' : 'en-US';
  const statusLabel = (status: string) => status === 'loading' ? t.download.releaseLoading : t.download.releaseUnavailable;
  const installerLabel = (url: string | null) => {
    if (!url) return t.download.latestRelease;
    return url.toLowerCase().endsWith('.exe')
      ? t.download.installerBtn.replace('(.msi)', '(.exe)')
      : t.download.installerBtn.replace('(.exe)', '(.msi)');
  };

  return (
    <section id="download" className="py-16 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto">

      {/* Header */}
      <div data-reveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-burnt/10 border border-burnt/20 text-xs font-mono text-accent-text font-semibold">
          <span className="text-fg/70 tabular-nums" aria-hidden="true">04</span>
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.download.badge}</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-fg tracking-tight">
          {t.download.title}
        </h2>
        <p className="text-sm sm:text-base text-fg/75 leading-relaxed">
          {t.download.subtitle}
        </p>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {[wl, tb, fr, frA].every(r => r.status === 'ready')
            ? `WallpaperLive ${wl.version ?? ''}, TransparentBar ${tb.version ?? ''}, Ferric ${fr.version ?? ''}, Ferric Android ${frA.version ?? ''}`
            : ''}
        </p>
      </div>

      {/* Four Main Cards: 2x2 Grid (WallpaperLive, TransparentBar, Ferric, Ferric Android) */}
      <div className="motion-sequence grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

        {/* Card 1: WallpaperLive */}
        <div data-reveal data-spotlight data-tilt="true" className="motion-card bg-surface p-6 sm:p-7 lg:p-8 rounded-3xl border border-fg/10 flex flex-col justify-between shadow-xs hover:border-burnt/40">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-inverse text-on-inverse text-xs font-mono font-semibold">
                {wl.version ? `${wl.version} ${t.download.latest}` : statusLabel(wl.status)}
              </span>
              <span className="text-xs font-mono text-fg/70 shrink-0">{t.download.wpLicense}</span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <img src="/icons/wallpaperlive-128-v1.webp" alt={t.download.wpIconAlt} width="64" height="64" loading="lazy" decoding="async" className="product-icon h-16 w-16 shrink-0 object-contain" />
              <h3 className="font-display text-2xl font-bold text-fg">
                <a href={lang === 'id' ? '/wallpaperlive/id' : '/wallpaperlive'} className="hover:text-accent-text inline-flex items-center min-h-11">
                  {t.download.wpTitle}
                </a>
              </h3>
            </div>
            <p className="text-sm text-fg/75 mb-4 leading-relaxed md:min-h-[4.5rem]">
              {t.download.wpDesc}
            </p>
            <a href={lang === 'id' ? '/wallpaperlive/id' : '/wallpaperlive'} className="mb-6 min-h-11 inline-flex items-center text-sm font-semibold text-accent-text underline underline-offset-4">
              {t.download.wpFeaturesLink}
            </a>

            {/* Feature Checklist */}
            <ul className="text-xs font-mono text-fg/70 space-y-2 mb-6 md:min-h-[5.5rem]">
              {t.download.wpChecklist.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-burnt shrink-0" aria-hidden="true"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-fg/70 leading-relaxed mb-6 md:min-h-[4.75rem]">
              {t.download.wpCompatibility}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-fg/10">
            {/* Direct dynamic download link to latest installer */}
            <a
              href={wl.downloadUrl ?? 'https://github.com/Raflyf/WallpaperLive/releases/latest'}
              rel={wl.downloadUrl ? 'nofollow' : undefined}
              className="motion-button w-full min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-burnt text-ink font-semibold text-xs sm:text-sm hover:bg-burnt-hover shadow-md shadow-burnt/20"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{installerLabel(wl.downloadUrl)}</span>
            </a>

            <a
              href={
                wl.portableUrl ??
                (wl.version
                  ? `https://github.com/Raflyf/WallpaperLive/releases/download/${encodeURIComponent(wl.version)}/SHA256SUMS.txt`
                  : 'https://github.com/Raflyf/WallpaperLive/releases/latest')
              }
              target={wl.portableUrl ? undefined : '_blank'}
              rel={wl.portableUrl ? 'nofollow' : (wl.version ? 'nofollow noopener noreferrer' : 'noopener noreferrer')}
              className="motion-button w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15 font-semibold text-xs"
            >
              {wl.portableUrl ? (
                <Package className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              )}
              <span>{wl.portableUrl ? `${t.download.portableBtn}${wl.portableSizeMb ? ` (${wl.portableSizeMb})` : ''}` : t.download.wpChecksumBtn}</span>
            </a>

            {/* Release version, size, and download count (fixed height to prevent CLS) */}
            <div className="text-center py-0.5 min-h-[2.75rem] flex flex-col justify-center">
              {wl.version && (
                <div className="text-[11px] text-fg/70 font-mono">
                  {t.download.version} {wl.version.replace(/^v/, '')}{wl.sizeMb && <>, {t.download.about} {wl.sizeMb}</>}.
                </div>
              )}
              <div className="text-xs font-mono text-fg/80 mt-0.5">
                {wl.downloads !== null
                  ? <><strong className="text-fg font-bold text-sm tabular-nums">{wl.downloads.toLocaleString(numberLocale)}</strong> {t.download.downloadsSoFar}</>
                  : wl.status === 'loading'
                    ? t.download.releaseLoading
                    : t.download.downloadsUnavailable}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href="https://github.com/Raflyf/WallpaperLive/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15 text-xs font-medium transition-colors"
              >
                <span>{t.download.releasesBtn}</span>
                <ExternalLink className="w-3 h-3 text-fg/70" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/Raflyf/WallpaperLive"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-inverse text-on-inverse text-xs font-medium hover:bg-inverse/90 transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Card 2: TransparentBar */}
        <div data-reveal data-spotlight data-tilt="true" className="motion-card bg-surface p-6 sm:p-7 lg:p-8 rounded-3xl border border-fg/10 flex flex-col justify-between shadow-xs hover:border-burnt/40">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-inverse text-on-inverse text-xs font-mono font-semibold">
                {tb.version ? `${tb.version} ${t.download.latest}` : statusLabel(tb.status)}
              </span>
              <span className="text-xs font-mono text-fg/70 shrink-0">{t.download.tbLicense}</span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <img src="/icons/transparentbar-128-v2.webp" alt={t.download.tbIconAlt} width="64" height="64" loading="lazy" decoding="async" className="product-icon h-16 w-16 shrink-0 object-contain" />
              <h3 className="font-display text-2xl font-bold text-fg">
                <a href={lang === 'id' ? '/transparentbar/id' : '/transparentbar'} className="hover:text-accent-text inline-flex items-center min-h-11">
                  {t.download.tbTitle}
                </a>
              </h3>
            </div>
            <p className="text-sm text-fg/75 mb-4 leading-relaxed md:min-h-[4.5rem]">
              {t.download.tbDesc}
            </p>
            <a href={lang === 'id' ? '/transparentbar/id' : '/transparentbar'} className="mb-6 min-h-11 inline-flex items-center text-sm font-semibold text-accent-text underline underline-offset-4">
              {t.download.tbFeaturesLink}
            </a>

            {/* Feature Checklist */}
            <ul className="text-xs font-mono text-fg/70 space-y-2 mb-6 md:min-h-[5.5rem]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-burnt shrink-0" aria-hidden="true"></span>
                <span>{t.hero.stat2} · {t.hero.stat2Sub}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-burnt shrink-0" aria-hidden="true"></span>
                <span>{t.features.items.f4Title}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-burnt shrink-0" aria-hidden="true"></span>
                <span>{t.download.tbStartup}</span>
              </li>
            </ul>
            <p className="text-xs text-fg/70 leading-relaxed mb-6 md:min-h-[4.75rem]">
              {t.download.tbCompatibility}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-fg/10">
            {/* Direct dynamic download link to latest installer */}
            <a
              href={tb.downloadUrl ?? 'https://github.com/Raflyf/TransparentBar/releases/latest'}
              rel={tb.downloadUrl ? 'nofollow' : undefined}
              className="motion-button w-full min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-burnt text-ink font-semibold text-xs sm:text-sm hover:bg-burnt-hover shadow-md shadow-burnt/20"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{installerLabel(tb.downloadUrl)}</span>
            </a>

            <a
              href={tb.portableUrl ?? 'https://github.com/Raflyf/TransparentBar/releases/latest'}
              rel={tb.portableUrl ? 'nofollow' : undefined}
              className="motion-button w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15 font-semibold text-xs"
            >
              <Package className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <span>{t.download.portableBtn}{tb.portableSizeMb ? ` (${tb.portableSizeMb})` : ''}</span>
            </a>

            {/* Release version, size, and download count (fixed height to prevent CLS) */}
            <div className="text-center py-0.5 min-h-[2.75rem] flex flex-col justify-center">
              {tb.version && (
                <div className="text-[11px] text-fg/70 font-mono">
                  {t.download.version} {tb.version.replace(/^v/, '')}{tb.sizeMb && <>, {t.download.about} {tb.sizeMb}</>}.
                </div>
              )}
              <div className="text-xs font-mono text-fg/80 mt-0.5">
                {tb.downloads !== null
                  ? <><strong className="text-fg font-bold text-sm tabular-nums">{tb.downloads.toLocaleString(numberLocale)}</strong> {t.download.downloadsSoFar}</>
                  : tb.status === 'loading'
                    ? t.download.releaseLoading
                    : t.download.downloadsUnavailable}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href="https://github.com/Raflyf/TransparentBar/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15 text-xs font-medium transition-colors"
              >
                <span>{t.download.releasesBtn}</span>
                <ExternalLink className="w-3 h-3 text-fg/70" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/Raflyf/TransparentBar"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-inverse text-on-inverse text-xs font-medium hover:bg-inverse/90 transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Card 3: Ferric Desktop */}
        <div data-reveal data-spotlight data-tilt="true" className="motion-card bg-surface p-6 sm:p-7 lg:p-8 rounded-3xl border border-fg/10 flex flex-col justify-between shadow-xs hover:border-burnt/40">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-inverse text-on-inverse text-xs font-mono font-semibold">
                {fr.version ? `${fr.version} ${t.download.latest}` : statusLabel(fr.status)}
              </span>
              <span className="text-xs font-mono text-fg/70 shrink-0">{t.download.frLicense}</span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <img src="/icons/ferric-128-v2.webp" alt={t.download.frIconAlt} width="64" height="64" loading="lazy" decoding="async" className="product-icon h-16 w-16 shrink-0 object-contain" />
              <h3 className="font-display text-2xl font-bold text-fg">
                <a href={lang === 'id' ? '/ferric/id' : '/ferric'} className="hover:text-accent-text inline-flex items-center min-h-11">
                  {t.download.frTitle}
                </a>
              </h3>
            </div>
            <p className="text-sm text-fg/75 mb-4 leading-relaxed md:min-h-[4.5rem]">
              {t.download.frDesc}
            </p>
            <a href={lang === 'id' ? '/ferric/id' : '/ferric'} className="mb-6 min-h-11 inline-flex items-center text-sm font-semibold text-accent-text underline underline-offset-4">
              {t.download.frFeaturesLink}
            </a>

            {/* Feature Checklist */}
            <ul className="text-xs font-mono text-fg/70 space-y-2 mb-6 md:min-h-[5.5rem]">
              {t.download.frChecklist.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-burnt shrink-0" aria-hidden="true"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-fg/70 leading-relaxed mb-6 md:min-h-[4.75rem]">
              {t.download.frCompatibility}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-fg/10">
            {/* Direct dynamic download link to latest MSI installer */}
            <a
              href={fr.downloadUrl ?? 'https://github.com/Raflyf/Ferric/releases/latest'}
              rel={fr.downloadUrl ? 'nofollow' : undefined}
              className="motion-button w-full min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-burnt text-ink font-semibold text-xs sm:text-sm hover:bg-burnt-hover shadow-md shadow-burnt/20"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{installerLabel(fr.downloadUrl)}</span>
            </a>

            <a
              href={fr.portableUrl ?? 'https://github.com/Raflyf/Ferric/releases/latest'}
              rel={fr.portableUrl ? 'nofollow' : undefined}
              className="motion-button w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15 font-semibold text-xs"
            >
              <Package className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <span>{t.download.portableBtn}{fr.portableSizeMb ? ` (${fr.portableSizeMb})` : ''}</span>
            </a>

            {/* Release version, size, SHA-256 link, and download count (fixed height matching sibling cards) */}
            <div className="text-center py-0.5 min-h-[2.75rem] flex flex-col justify-center">
              {fr.version && (
                <div className="text-[11px] text-fg/70 font-mono">
                  {t.download.version} {fr.version.replace(/^v/, '')}{fr.sizeMb && <>, {t.download.about} {fr.sizeMb}</>} ·{' '}
                  <a
                    href={`https://github.com/Raflyf/Ferric/releases/download/${encodeURIComponent(fr.version)}/SHA256SUMS.txt`}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="text-accent-text underline underline-offset-2"
                    title="SHA256SUMS.txt"
                  >
                    SHA-256
                  </a>
                </div>
              )}
              <div className="text-xs font-mono text-fg/80 mt-0.5">
                {fr.downloads !== null
                  ? <><strong className="text-fg font-bold text-sm tabular-nums">{fr.downloads.toLocaleString(numberLocale)}</strong> {t.download.downloadsSoFar}</>
                  : fr.status === 'loading'
                    ? t.download.releaseLoading
                    : t.download.downloadsUnavailable}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href="https://github.com/Raflyf/Ferric/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15 text-xs font-medium transition-colors"
              >
                <span>{t.download.releasesBtn}</span>
                <ExternalLink className="w-3 h-3 text-fg/70" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/Raflyf/Ferric"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-inverse text-on-inverse text-xs font-medium hover:bg-inverse/90 transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Card 4: Ferric Android */}
        <div data-reveal data-spotlight data-tilt="true" className="motion-card bg-surface p-6 sm:p-7 lg:p-8 rounded-3xl border border-fg/10 flex flex-col justify-between shadow-xs hover:border-burnt/40">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-inverse text-on-inverse text-xs font-mono font-semibold">
                {frA.version ? `${frA.version.replace(/^android-/, '')} ${t.download.latest}` : statusLabel(frA.status)}
              </span>
              <span className="text-xs font-mono text-fg/70 shrink-0">{t.download.frALicense}</span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <img src="/icons/ferric-128-v2.webp" alt={t.download.frAIconAlt} width="64" height="64" loading="lazy" decoding="async" className="product-icon h-16 w-16 shrink-0 object-contain" />
              <h3 className="font-display text-2xl font-bold text-fg">
                <a href={lang === 'id' ? '/ferric-android/id' : '/ferric-android'} className="hover:text-accent-text inline-flex items-center min-h-11">
                  {t.download.frATitle}
                </a>
              </h3>
            </div>
            <p className="text-sm text-fg/75 mb-4 leading-relaxed md:min-h-[4.5rem]">
              {t.download.frADesc}
            </p>
            <a href={lang === 'id' ? '/ferric-android/id' : '/ferric-android'} className="mb-6 min-h-11 inline-flex items-center text-sm font-semibold text-accent-text underline underline-offset-4">
              {t.download.frAFeaturesLink}
            </a>

            {/* Feature Checklist */}
            <ul className="text-xs font-mono text-fg/70 space-y-2 mb-6 md:min-h-[5.5rem]">
              {t.download.frAChecklist.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-burnt shrink-0" aria-hidden="true"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-fg/70 leading-relaxed mb-6 md:min-h-[4.75rem]">
              {t.download.frACompatibility}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-fg/10">
            <a
              href={frA.downloadUrl ?? 'https://github.com/Raflyf/Ferric/releases/latest'}
              rel={frA.downloadUrl ? 'nofollow' : undefined}
              className="motion-button w-full min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-burnt text-ink font-semibold text-xs sm:text-sm hover:bg-burnt-hover shadow-md shadow-burnt/20"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.download.apkBtn}</span>
            </a>

            <a
              href={frA.portableUrl ?? 'https://github.com/Raflyf/Ferric/releases/latest'}
              rel={frA.portableUrl ? 'nofollow' : undefined}
              className="motion-button w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15 font-semibold text-xs"
            >
              <Package className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <span>{t.download.apkUniversalBtn}{frA.portableSizeMb ? ` (${frA.portableSizeMb})` : ''}</span>
            </a>

            <div className="text-center py-0.5 min-h-[2.75rem] flex flex-col justify-center">
              {frA.version && (
                <div className="text-[11px] text-fg/70 font-mono">
                  Android {frA.version.replace(/^(?:android-)?v/, '')}{frA.sizeMb && <>, {t.download.about} {frA.sizeMb}</>} ·{' '}
                  <a
                    href={`https://github.com/Raflyf/Ferric/releases/download/${encodeURIComponent(frA.version)}/SHA256SUMS.txt`}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="text-accent-text underline underline-offset-2"
                    title="SHA256SUMS.txt"
                  >
                    SHA-256
                  </a>
                </div>
              )}
              <div className="text-xs font-mono text-fg/80 mt-0.5">
                {frA.downloads !== null
                  ? <><strong className="text-fg font-bold text-sm tabular-nums">{frA.downloads.toLocaleString(numberLocale)}</strong> {t.download.downloadsSoFar}</>
                  : frA.status === 'loading'
                    ? t.download.releaseLoading
                    : t.download.downloadsUnavailable}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href="https://github.com/Raflyf/Ferric/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15 text-xs font-medium transition-colors"
              >
                <span>{t.download.releasesBtn}</span>
                <ExternalLink className="w-3 h-3 text-fg/70" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/Raflyf/Ferric/tree/main/apps/ferric-android"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-inverse text-on-inverse text-xs font-medium hover:bg-inverse/90 transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* System Requirements and Security Banner */}
      <div data-reveal className="bg-fg/5 p-5 sm:p-6 rounded-2xl border border-fg/10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-center text-xs font-mono text-fg/70">
        <div className="flex items-start sm:items-center gap-2.5">
          <Monitor className="w-4 h-4 text-accent-text shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>{t.download.requirements}</span>
        </div>
        <div className="flex items-start sm:items-center gap-2.5 text-fg/70">
          <Terminal className="w-4 h-4 text-accent-text shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>{t.download.checksumNote}</span>
        </div>
      </div>

      {/* Code Signing Policy & Privacy Policy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <article
          id="code-signing-policy"
          data-reveal
          className="scroll-mt-24 bg-surface p-6 rounded-2xl border border-fg/10 text-xs leading-relaxed text-fg/80 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-display font-bold text-base text-fg">
              <ShieldCheck className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <h3>{t.download.signingTitle}</h3>
            </div>
            <p className="text-fg font-medium">{t.download.signingSummary}</p>
            <p>{t.download.signingDetails}</p>
            <ul className="space-y-1.5 font-mono text-[11px] text-fg/80">
              {t.download.signingSteps.map((step, idx) => (
                <li key={idx}>
                  <strong className="text-fg">{step.label}</strong> {step.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-y-2 pt-3 mt-4 border-t border-fg/10 md:min-h-[3.5rem] lg:min-h-0 font-mono text-[11px]">
            <a
              href="https://github.com/Raflyf/WallpaperLive#code-signing-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 sm:min-h-0 pointer-coarse:min-h-11 inline-flex items-center text-accent-text underline underline-offset-2"
            >
              {t.download.wpVerificationLink}
            </a>
            <a
              href="https://github.com/Raflyf/TransparentBar#code-signing-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 sm:min-h-0 pointer-coarse:min-h-11 inline-flex items-center text-accent-text underline underline-offset-2"
            >
              {t.download.tbPolicyLink}
            </a>
            <a
              href="https://github.com/Raflyf/Ferric#privacy--signing-notes"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 sm:min-h-0 pointer-coarse:min-h-11 inline-flex items-center text-accent-text underline underline-offset-2"
            >
              {t.download.frPolicyLink}
            </a>
            <a
              href="https://github.com/Raflyf/Ferric/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 sm:min-h-0 pointer-coarse:min-h-11 inline-flex items-center text-accent-text underline underline-offset-2"
            >
              {t.download.frAPolicyLink}
            </a>
          </div>
        </article>

        <article
          id="privacy-policy"
          data-reveal
          className="scroll-mt-24 bg-surface p-6 rounded-2xl border border-fg/10 text-xs leading-relaxed text-fg/80 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-display font-bold text-base text-fg">
              <Lock className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <h3>{t.download.privacyTitle}</h3>
            </div>
            <p className="text-fg font-medium">{t.download.privacyIntro}</p>
            <p>
              <strong className="text-fg">{t.download.privacyWpLabel}</strong> {t.download.privacyWpText}
            </p>
            <p>
              <strong className="text-fg">{t.download.privacyTbLabel}</strong> {t.download.privacyTbText}
            </p>
            <p>
              <strong className="text-fg">{t.download.privacyFrLabel}</strong> {t.download.privacyFrText}
            </p>
            <p>
              <strong className="text-fg">{t.download.privacyFrALabel}</strong> {t.download.privacyFrAText}
            </p>
            <p>
              <strong className="text-fg">{t.download.privacyWebLabel}</strong> {t.download.privacyWebText}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-y-2 pt-3 mt-4 border-t border-fg/10 md:min-h-[3.5rem] lg:min-h-0 font-mono text-[11px]">
            <a
              href="https://github.com/Raflyf/WallpaperLive#privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 sm:min-h-0 pointer-coarse:min-h-11 inline-flex items-center text-accent-text underline underline-offset-2"
            >
              {t.download.wpPrivacyLink}
            </a>
            <a
              href="https://github.com/Raflyf/TransparentBar#privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 sm:min-h-0 pointer-coarse:min-h-11 inline-flex items-center text-accent-text underline underline-offset-2"
            >
              {t.download.tbPrivacyLink}
            </a>
            <a
              href="https://github.com/Raflyf/Ferric#privacy--signing-notes"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 sm:min-h-0 pointer-coarse:min-h-11 inline-flex items-center text-accent-text underline underline-offset-2"
            >
              {t.download.frPrivacyLink}
            </a>
            <a
              href="https://github.com/Raflyf/Ferric/tree/main/apps/ferric-android"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 sm:min-h-0 pointer-coarse:min-h-11 inline-flex items-center text-accent-text underline underline-offset-2"
            >
              {t.download.frAPrivacyLink}
            </a>
          </div>
        </article>
      </div>

    </section>
  );
};
