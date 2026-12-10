import React, { useEffect, useRef, useState } from 'react';
import type { Language } from '../types/content';
import { subscribeScrollProgress } from '../utils/scroll';

interface PipelineNode {
  id: string;
  label: string;
  specEn: string;
  specId: string;
  detailEn: string;
  detailId: string;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: 'd3d11va',
    label: 'D3D11VA / libmpv',
    specEn: 'GPU 4K Cache',
    specId: 'Cache GPU 4K',
    detailEn: 'Decodes high-bitrate 4K footage once into screen-native H.264 cache (~24.3 MB tray playback).',
    detailId: 'Mengonversi video 4K ke cache H.264 native layar agar pemutaran ringan (~24.3 MB di tray).',
  },
  {
    id: 'dwm',
    label: 'Win32 DWM Host',
    specEn: '0.2 MB Taskbar',
    specId: 'Host 0.2 MB',
    detailEn: 'Direct Windows 11 XAML & Win10 composition attributes with zero shell-injection DLL bloat.',
    detailId: 'Mengatur komposisi XAML Win11 & DWM Win10 secara langsung tanpa suntikan DLL berat.',
  },
  {
    id: 'oboe',
    label: 'WASAPI + Oboe DSP',
    specEn: '64-Bit Sinc',
    specId: 'Sinc 64-Bit',
    detailEn: 'Bit-transparent Rust mixing pipeline shared identically across Ferric Desktop and Ferric Android.',
    detailId: 'Pipeline audio Rust 64-bit identik yang digunakan bersama di Ferric Desktop dan Ferric Android.',
  },
  {
    id: 'agsl',
    label: 'AGSL RuntimeShader',
    specEn: 'Liquid Glass UI',
    specId: 'Optik Liquid Glass',
    detailEn: 'Single-pass Android optical refraction shader running smoothly across Jetpack Compose views.',
    detailId: 'Shader refraksi optik Android single-pass di Jetpack Compose untuk umpan balik responsif.',
  },
  {
    id: 'rust',
    label: 'Pure Rust Native',
    specEn: 'Zero Chromium',
    specId: 'Tanpa Electron',
    detailEn: 'No bundled browser runtimes, no background telemetry daemons, and deterministic SHA-256 installers.',
    detailId: 'Bebas runtime browser bawaan, tanpa proses latar tersembunyi, dengan rilis terverifikasi SHA-256.',
  },
];

const STREAM_TERMS = [
  'NATIVE RUST',
  'D3D11VA ZERO-COPY',
  '0.2 MB WIN32 HOST',
  'WASAPI EXCLUSIVE',
  '64-BIT SINC OBOE',
  'AGSL LIQUID GLASS',
  'SPOTIFY TOFU SYNC',
  'SHA-256 VERIFIED',
];

export const TechMarquee: React.FC<{ lang: Language }> = ({ lang }) => {
  const isId = lang === 'id';
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>('d3d11va');

  const selectedNode = PIPELINE_NODES.find(n => n.id === selectedId) ?? PIPELINE_NODES[0];

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    let rafId = 0;
    let offset = 0;
    let velocity = 0.36;
    let direction = 1;
    let inView = typeof IntersectionObserver === 'undefined';
    let lastScrollY = window.scrollY || 0;

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (document.hidden || !inView) {
        rafId = 0;
        return;
      }
      const halfWidth = Math.max(1, track.scrollWidth / 2);
      velocity += (0.36 - velocity) * 0.08;
      offset = (offset + velocity * direction + halfWidth) % halfWidth;
      track.style.transform = `translate3d(${(-offset).toFixed(2)}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!rafId && inView && !document.hidden) rafId = requestAnimationFrame(tick);
    };

    const unsubScroll = subscribeScrollProgress(({ scrollY }) => {
      const deltaY = scrollY - lastScrollY;
      lastScrollY = scrollY;
      if (inView && Math.abs(deltaY) > 0.5) {
        direction = deltaY >= 0 ? 1 : -1;
        velocity = Math.min(3.6, Math.max(velocity, Math.abs(deltaY) * 0.14));
      }
    });

    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          entries => {
            inView = entries.some(e => e.isIntersecting);
            if (inView) start();
            else stop();
          },
          { threshold: 0.01 },
        )
      : null;
    io?.observe(wrap);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      unsubScroll();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      track.style.transform = '';
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      aria-label={isId ? 'Lapisan arsitektur native LivelyDesk' : 'LivelyDesk native architecture pipeline'}
      className="arch-rail"
    >
      {/* Non-interactive scroll-reactive ambient telemetry stream (zero moving click targets) */}
      <div className="arch-ticker-mask border-b border-fg/10 py-2.5 bg-canvas/50" aria-hidden="true">
        <div ref={trackRef} className="arch-ticker-track">
          {[0, 1].map(copyIdx => (
            <div key={copyIdx} className="arch-ticker-group">
              {STREAM_TERMS.map((term, idx) => (
                <span key={`${copyIdx}-${idx}`} className="inline-flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.14em] text-fg/55 whitespace-nowrap">
                  <span>{term}</span>
                  <span className="h-1 w-1 rounded-full bg-burnt/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Stationary Interactive Subsystem Selector + Instant Architectural Readout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={isId ? 'Pilih subsistem inti' : 'Inspect core subsystem'}>
          {PIPELINE_NODES.map(node => {
            const active = selectedId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(node.id)}
                className={`min-h-11 sm:min-h-9 pointer-coarse:min-h-11 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-burnt text-ink border-burnt font-bold'
                    : 'bg-canvas/85 text-fg/80 border-fg/12 hover:border-burnt/50 hover:text-fg'
                }`}
              >
                <span>{node.label}</span>
                <span className={`hidden sm:inline px-1.5 py-0.5 rounded text-[10px] ${active ? 'bg-ink/15 text-ink' : 'bg-fg/6 text-accent-text'}`}>
                  {isId ? node.specId : node.specEn}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-mono text-fg/80 leading-relaxed max-w-xl">
          <span className="font-bold text-accent-text">{selectedNode.label}:</span>{' '}
          {isId ? selectedNode.detailId : selectedNode.detailEn}
        </p>
      </div>
    </section>
  );
};
