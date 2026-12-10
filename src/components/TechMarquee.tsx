import React, { useEffect, useRef, useState } from 'react';
import type { Language } from '../types/content';

const ROW_TOP = [
  'Native Rust Core',
  'Win32 & Direct3D 11',
  'libmpv D3D11VA',
  'NVENC / AMF / Quick Sync',
  'XAML & Legacy Taskbar',
  '64-Bit Sinc Oboe Audio',
  'AGSL Liquid Glass',
  'Zero Electron Runtime',
];

const ROW_BOTTOM = [
  'Spotify Pathfinder Sync',
  'WASAPI Exclusive Output',
  '10-Band 64-Bit AutoEq',
  'TOFU X25519 E2EE Connect',
  'ML Kit On-Device Poster',
  'Per-Monitor DWM Hook',
  'SHA-256 Verified Builds',
  '16 KB ELF Aligned APK',
];

export const TechMarquee: React.FC<{ lang: Language }> = ({ lang }) => {
  const bandRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let visible = typeof IntersectionObserver === 'undefined';
    const sync = () => {
      setActive(visible && !document.hidden);
    };

    let io: IntersectionObserver | undefined;
    if (bandRef.current && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          sync();
        },
        { rootMargin: '160px 0px' },
      );
      io.observe(bandRef.current);
    }

    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      io?.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const playState = active ? 'running' : 'paused';

  return (
    <section
      ref={bandRef}
      aria-label={lang === 'id' ? 'Arsitektur native dan teknologi inti' : 'Native architecture and core stack'}
      className="relative border-y border-fg/10 bg-surface/55 py-4 overflow-hidden select-none"
    >
      <div className="marquee-edge-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20" aria-hidden="true" />
      <div className="marquee-edge-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20" aria-hidden="true" />

      <div className="space-y-2.5 marquee-track">
        <div
          className="animate-marquee-left gap-3 px-2"
          style={{ animationPlayState: playState }}
        >
          {[0, 1].map(loopIdx => (
            <React.Fragment key={loopIdx}>
              {ROW_TOP.map(item => (
                <span
                  key={`${loopIdx}-${item}`}
                  className="inline-flex items-center gap-2 rounded-full border border-fg/12 bg-canvas/85 px-3.5 py-1.5 text-xs font-mono text-fg/85 shadow-2xs"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-burnt shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>

        <div
          className="animate-marquee-right gap-3 px-2"
          style={{ animationPlayState: playState }}
        >
          {[0, 1].map(loopIdx => (
            <React.Fragment key={loopIdx}>
              {ROW_BOTTOM.map(item => (
                <span
                  key={`${loopIdx}-${item}`}
                  className="inline-flex items-center gap-2 rounded-full border border-fg/12 bg-surface px-3.5 py-1.5 text-xs font-mono text-fg/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-fg/45 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
