import React from 'react';
import type { Language } from '../types/content';

interface PillarItem {
  metric: string;
  labelEn: string;
  labelId: string;
  descEn: string;
  descId: string;
}

const PILLARS: PillarItem[] = [
  {
    metric: '~30.5 MB',
    labelEn: 'Combined Desktop Suite',
    labelId: 'Total 3 Aplikasi Desktop',
    descEn: 'WallpaperLive (24.3 MB), TransparentBar (0.2 MB), and Ferric (6.0 MB idle) together use less RAM than a single browser tab.',
    descId: 'WallpaperLive (24.3 MB), TransparentBar (0.2 MB), dan Ferric (6.0 MB idle) secara gabungan lebih ringan dari satu tab browser.',
  },
  {
    metric: 'GPU + 64-Bit',
    labelEn: 'Hardware-First Native Engine',
    labelId: 'Pipeline Native Berbasis Hardware',
    descEn: 'Screen-native 4K H.264 caching via D3D11VA/libmpv, direct Win32 DWM taskbar hooks, and a shared pure-Rust WASAPI & Oboe audio core.',
    descId: 'Cache H.264 4K via D3D11VA/libmpv, kontrol taskbar Win32 DWM langsung, serta mesin audio murni Rust WASAPI & Android Oboe.',
  },
  {
    metric: '0 Telemetry',
    labelEn: 'Open Source & Verifiable',
    labelId: 'Open Source & Terverifikasi',
    descEn: 'Built transparently via public GitHub Actions with SHA-256 release manifests, local media libraries, and signed Android keystore APKs.',
    descId: 'Dibangun terbuka lewat GitHub Actions publik disertai checksum SHA-256, pustaka media tetap lokal, dan APK bertanda tangan resmi.',
  },
];

export const TechMarquee: React.FC<{ lang: Language }> = ({ lang }) => {
  const isId = lang === 'id';

  return (
    <section
      aria-label={isId ? 'Ringkasan arsitektur LivelyDesk' : 'Why LivelyDesk runs native'}
      className="py-4 md:py-6 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div
        data-reveal
        className="rounded-3xl border border-fg/12 bg-surface divide-y md:divide-y-0 md:divide-x divide-fg/10 grid grid-cols-1 md:grid-cols-3 overflow-hidden"
      >
        {PILLARS.map((item, idx) => (
          <div
            key={item.metric}
            data-spotlight
            className="p-6 sm:p-7 flex flex-col justify-start gap-2.5"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-text">
                {isId ? item.labelId : item.labelEn}
              </span>
              <span className="font-mono text-[11px] text-fg/40 tabular-nums">
                0{idx + 1}
              </span>
            </div>
            <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-fg tabular-nums">
              {item.metric}
            </p>
            <p className="text-xs sm:text-sm text-fg/75 leading-relaxed">
              {isId ? item.descId : item.descEn}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
