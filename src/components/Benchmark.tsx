import React, { useEffect, useRef, useState } from 'react';
import { Translation } from '../types/content';
import { Zap, AlertCircle, MoveHorizontal } from 'lucide-react';
import { subscribeScrollProgress } from '../utils/scroll';

interface BenchmarkProps {
  t: Translation;
}

export const Benchmark: React.FC<BenchmarkProps> = ({ t }) => {
  const [split, setSplit] = useState<number>(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const beamTrackRef = useRef<HTMLDivElement>(null);
  const beamFillRef = useRef<HTMLDivElement>(null);
  const tweenRafRef = useRef<number>(0);
  const touchStateRef = useRef<{ pointerId: number; startX: number; startY: number; dragging: boolean } | null>(null);

  // Scroll-linked vertical telemetry beam + milestone node ignition (visibility-gated)
  useEffect(() => {
    const track = beamTrackRef.current;
    const fill = beamFillRef.current;
    if (!track || !fill) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      fill.style.transform = 'scaleY(1)';
      track.querySelectorAll<HTMLElement>('[data-beam-node]').forEach(el => { el.dataset.lit = 'true'; });
      return undefined;
    }

    let inView = false;
    const nodes = [...track.querySelectorAll<HTMLElement>('[data-beam-node]')];

    const syncBeam = () => {
      const vh = window.innerHeight || 800;
      const line = vh * 0.72;
      const rect = track.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (line - rect.top) / Math.max(1, rect.height)));
      fill.style.transform = `scaleY(${progress.toFixed(3)})`;
      for (const node of nodes) {
        const lit = node.getBoundingClientRect().top <= line;
        if (node.dataset.lit !== String(lit)) node.dataset.lit = String(lit);
      }
    };

    const updateBeam = () => {
      if (!inView && typeof IntersectionObserver !== 'undefined') return;
      syncBeam();
    };

    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          entries => {
            const nextInView = entries.some(e => e.isIntersecting);
            if (nextInView !== inView) {
              inView = nextInView;
              syncBeam();
            }
          },
          { rootMargin: '160px 0px' },
        )
      : null;
    io?.observe(track);

    const unsub = subscribeScrollProgress(updateBeam);
    syncBeam();
    return () => {
      unsub();
      io?.disconnect();
    };
  }, []);

  const stopTween = () => {
    if (tweenRafRef.current) {
      cancelAnimationFrame(tweenRafRef.current);
      tweenRafRef.current = 0;
    }
  };

  useEffect(() => () => stopTween(), []);

  const animateSplitTo = (target: number) => {
    stopTween();
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setSplit(target);
      return;
    }
    const startVal = split;
    if (Math.abs(target - startVal) < 1) {
      setSplit(target);
      return;
    }
    const duration = 340;
    const startTime = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setSplit(Math.round(startVal + (target - startVal) * eased));
      if (p < 1) {
        tweenRafRef.current = requestAnimationFrame(step);
      } else {
        tweenRafRef.current = 0;
      }
    };
    tweenRafRef.current = requestAnimationFrame(step);
  };

  const updateSplitFromPointer = (clientX: number) => {
    stopTween();
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.min(96, Math.max(4, Math.round(((clientX - rect.left) / rect.width) * 100)));
    setSplit(pct);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('input')) return;
    if (event.pointerType === 'touch') {
      touchStateRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        dragging: false,
      };
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    updateSplitFromPointer(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') {
      const state = touchStateRef.current;
      if (!state || state.pointerId !== event.pointerId) return;
      if (!state.dragging) {
        const dx = event.clientX - state.startX;
        const dy = event.clientY - state.startY;
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
          state.dragging = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          updateSplitFromPointer(event.clientX);
        } else if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          touchStateRef.current = null;
        }
        return;
      }
      updateSplitFromPointer(event.clientX);
      return;
    }
    if (event.buttons === 0 && event.pointerType === 'mouse') return;
    if (event.currentTarget.hasPointerCapture(event.pointerId) || event.buttons === 1) {
      updateSplitFromPointer(event.clientX);
    }
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (touchStateRef.current?.pointerId === event.pointerId) {
      touchStateRef.current = null;
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section id="benchmark" className="py-16 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto">

      <div className="bg-surface text-fg rounded-3xl p-5 sm:p-10 md:p-12 border border-fg/10 shadow-xs">

        <div data-reveal className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fg/5 border border-fg/10 text-xs font-mono text-fg mb-4">
            <Zap className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
            <span>{t.benchmark.badge}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-fg">
            {t.benchmark.title}
          </h2>
          <p className="text-sm sm:text-base text-fg/75 leading-relaxed">
            {t.benchmark.subtitle}
          </p>
        </div>

        {/* Interactive 4K GPU Cache Before / After Comparison Scrubber */}
        <div data-reveal="scale" data-spotlight className="mb-12 rounded-2xl border border-fg/10 bg-canvas/70 p-4 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div className="max-w-2xl">
              <p className="text-[11px] font-mono uppercase tracking-wider text-accent-text font-semibold mb-1.5">
                {t.benchmark.compare.badge}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-fg">
                {t.benchmark.compare.title}
              </h3>
              <p className="text-xs sm:text-sm text-fg/75 mt-1 leading-relaxed">
                {t.benchmark.compare.subtitle}
              </p>
            </div>
            <span className="self-start lg:self-auto px-3.5 py-1.5 rounded-full bg-burnt text-ink font-mono text-xs font-bold shrink-0 tabular-nums">
              {t.benchmark.compare.deltaBadge}
            </span>
          </div>

          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            style={{ '--split': `${split}%` } as React.CSSProperties}
            className="compare-stage rounded-2xl border border-fg/15 bg-ink aspect-video cursor-ew-resize"
          >
            {/* Base Layer: Cache Ready */}
            <picture className="block w-full h-full">
              <source
                type="image/webp"
                srcSet="/images/opt/showcase-after-cache-640-v2.webp 640w, /images/opt/showcase-after-cache-1280-v2.webp 1280w"
                sizes="(max-width: 768px) 92vw, 1080px"
              />
              <img
                src="/images/opt/showcase-after-cache-1280-v2.webp"
                alt={t.benchmark.compare.afterAlt}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="w-full h-full object-contain pointer-events-none select-none"
              />
            </picture>

            {/* Clipped Layer: During 4K GPU Cache */}
            <div className="compare-before" aria-hidden="true">
              <picture className="block w-full h-full">
                <source
                  type="image/webp"
                  srcSet="/images/opt/showcase-during-cache-640-v2.webp 640w, /images/opt/showcase-during-cache-1280-v2.webp 1280w"
                  sizes="(max-width: 768px) 92vw, 1080px"
                />
                <img
                  src="/images/opt/showcase-during-cache-1280-v2.webp"
                  alt=""
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none select-none"
                />
              </picture>
            </div>

            <div className="hidden sm:block pointer-events-none absolute bottom-3 left-3 z-10 max-w-[44%] rounded-lg bg-ink border border-cream/25 px-2.5 py-1.5 font-mono text-xs">
              <span className="block text-[#F28C5E] font-bold">{t.benchmark.compare.beforeLabel}</span>
              <span className="block text-cream tabular-nums truncate">{t.benchmark.compare.beforeMetric}</span>
            </div>

            <div className="hidden sm:block pointer-events-none absolute bottom-3 right-3 z-10 max-w-[44%] rounded-lg bg-ink border border-cream/25 px-2.5 py-1.5 font-mono text-xs text-right">
              <span className="block text-[#F28C5E] font-bold">{t.benchmark.compare.afterLabel}</span>
              <span className="block text-cream tabular-nums truncate">{t.benchmark.compare.afterMetric}</span>
            </div>

            <div className="compare-divider" aria-hidden="true">
              <div className="compare-handle">
                <MoveHorizontal className="w-4 h-4 text-burnt" />
              </div>
            </div>
          </div>

          <div className="sm:hidden mt-2.5 grid grid-cols-2 gap-2 font-mono text-[11px]">
            <div className="rounded-xl bg-fg/5 border border-fg/10 px-2.5 py-2">
              <span className="block text-accent-text font-bold">{t.benchmark.compare.beforeLabel}</span>
              <span className="block text-fg tabular-nums">{t.benchmark.compare.beforeMetric}</span>
            </div>
            <div className="rounded-xl bg-fg/5 border border-fg/10 px-2.5 py-2 text-right">
              <span className="block text-accent-text font-bold">{t.benchmark.compare.afterLabel}</span>
              <span className="block text-fg tabular-nums">{t.benchmark.compare.afterMetric}</span>
            </div>
          </div>

          {/* Smooth Scrubber Controls */}
          <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <label htmlFor="cache-compare-range" className="sr-only">
              {t.benchmark.compare.sliderAriaLabel}
            </label>
            <p id="cache-compare-desc" className="sr-only">
              {t.benchmark.compare.beforeAlt}. {t.benchmark.compare.afterAlt}.
            </p>
            <div className="flex items-center gap-2.5 flex-1">
              <input
                id="cache-compare-range"
                type="range"
                min={4}
                max={96}
                value={split}
                onChange={event => {
                  stopTween();
                  setSplit(Number(event.target.value));
                }}
                aria-describedby="cache-compare-desc"
                aria-valuetext={`${split}% ${t.benchmark.compare.beforeLabel}, ${100 - split}% ${t.benchmark.compare.afterLabel}`}
                className="compare-range flex-1 min-h-11"
              />
              <span className="shrink-0 rounded-lg bg-fg/5 border border-fg/10 px-2.5 py-1.5 font-mono text-[11px] font-bold text-fg tabular-nums">
                {split}% / {100 - split}%
              </span>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => animateSplitTo(88)}
                aria-pressed={split >= 75}
                className={`motion-button min-h-11 px-3 py-2 rounded-xl font-mono text-xs cursor-pointer ${
                  split >= 75 ? 'bg-burnt text-ink font-bold' : 'bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15'
                }`}
              >
                {t.benchmark.compare.presetBefore}
              </button>
              <button
                type="button"
                onClick={() => animateSplitTo(50)}
                aria-pressed={split > 25 && split < 75}
                className={`motion-button min-h-11 px-3 py-2 rounded-xl font-mono text-xs cursor-pointer ${
                  split > 25 && split < 75 ? 'bg-inverse text-on-inverse font-bold' : 'bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15'
                }`}
              >
                {t.benchmark.compare.presetSplit}
              </button>
              <button
                type="button"
                onClick={() => animateSplitTo(12)}
                aria-pressed={split <= 25}
                className={`motion-button min-h-11 px-3 py-2 rounded-xl font-mono text-xs cursor-pointer ${
                  split <= 25 ? 'bg-burnt text-ink font-bold' : 'bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15'
                }`}
              >
                {t.benchmark.compare.presetAfter}
              </button>
            </div>
          </div>
        </div>

        {/* Per-Application Performance Cards with Vertical Telemetry Beam */}
        <div ref={beamTrackRef} className="relative pl-9 md:pl-12 space-y-5 mb-10">
          <div className="scroll-beam" aria-hidden="true">
            <div ref={beamFillRef} className="scroll-beam-fill" />
          </div>

          {t.benchmark.groups.slice(0, 1).map(group => (
            <div key={group.id} data-beam-node className="relative">
              <span
                aria-hidden="true"
                className="scroll-beam-node absolute -left-9 md:-left-12 top-6 z-10 flex h-6 w-6 md:h-8 md:w-8 items-center justify-center rounded-full border-2 border-fg/25 bg-surface"
              >
                <span className="h-2 w-2 rounded-full bg-burnt" />
              </span>
              <section
                data-reveal
                data-spotlight
                aria-label={group.name}
                className="relative rounded-2xl border border-fg/10 bg-canvas/55 p-4 sm:p-6"
              >
              <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2 sm:gap-3 pb-4 mb-4 border-b border-fg/10">
                <div className="flex items-start gap-3 min-w-0">
                  <img src={group.icon} alt="" width="32" height="32" loading="lazy" decoding="async" className="h-8 w-8 object-contain shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-fg leading-tight">{group.name}</h3>
                    <p className="text-xs text-fg/70 mt-0.5 leading-snug">{group.summary}</p>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-fg/5 border border-fg/10 font-mono text-[11px] font-semibold text-accent-text whitespace-nowrap">
                  {group.version}
                </span>
              </div>

              {/* Mobile stacked rows */}
              <div className="space-y-2.5 md:hidden">
                {group.rows.map((row, idx) => {
                  const pct = Math.max(3, Math.min(100, Math.round((row.ramMb / group.maxRamMb) * 100)));
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl border border-fg/10 p-3.5 ${
                        row.highlight === 'accent'
                          ? 'bg-burnt/10 border-l-2 border-l-burnt'
                          : 'bg-surface/80'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <span className="font-sans text-sm font-bold text-fg">{row.state}</span>
                        <span className="font-mono text-xs font-bold text-fg tabular-nums shrink-0">{row.ram}</span>
                      </div>
                      <div className="telemetry-bar-track mb-2" aria-hidden="true">
                        <div className="telemetry-bar-fill" style={{ width: `${pct}%`, '--bar-delay': `${idx * 70}ms` } as React.CSSProperties} />
                      </div>
                      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-fg/75">
                        <span>{row.notes}</span>
                        <span className="font-bold text-fg tabular-nums shrink-0">{row.cpu} CPU</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop compact table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-fg/10 text-fg/65 text-[10px] uppercase tracking-wider">
                      <th className="py-2.5 px-3">{t.benchmark.stateCol}</th>
                      <th className="py-2.5 px-3 text-fg whitespace-nowrap">{t.benchmark.ramCol}</th>
                      <th className="py-2.5 px-3 whitespace-nowrap">{t.benchmark.cpuCol}</th>
                      <th className="py-2.5 px-3">{t.benchmark.notesCol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-fg/8 text-fg/90">
                    {group.rows.map((row, idx) => {
                      const pct = Math.max(3, Math.min(100, Math.round((row.ramMb / group.maxRamMb) * 100)));
                      const rowBg = row.highlight === 'accent'
                        ? 'bg-burnt/10 border-l-2 border-burnt'
                        : 'hover:bg-fg/[0.03]';
                      return (
                        <tr key={idx} className={`${rowBg} transition-colors`}>
                          <td className="py-3 px-3 font-sans text-sm font-bold text-fg whitespace-nowrap">{row.state}</td>
                          <td className="py-3 px-3 min-w-[10.5rem]">
                            <div className="tabular-nums font-bold text-fg mb-1">{row.ram}</div>
                            <div className="telemetry-bar-track" aria-hidden="true">
                              <div className="telemetry-bar-fill" style={{ width: `${pct}%`, '--bar-delay': `${idx * 70}ms` } as React.CSSProperties} />
                            </div>
                          </td>
                          <td className="py-3 px-3 tabular-nums whitespace-nowrap font-bold text-fg">{row.cpu}</td>
                          <td className="py-3 px-3 text-fg/75">{row.notes}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              </section>
            </div>
          ))}

          {/* Side-by-side cards for Ferric & TransparentBar */}
          <div data-beam-node className="relative grid grid-cols-1 lg:grid-cols-2 gap-5">
            <span
              aria-hidden="true"
              className="scroll-beam-node absolute -left-9 md:-left-12 top-6 flex h-6 w-6 md:h-8 md:w-8 items-center justify-center rounded-full border-2 border-fg/25 bg-surface"
            >
              <span className="h-2 w-2 rounded-full bg-burnt" />
            </span>
            {t.benchmark.groups.slice(1).map((group, groupIdx) => (
              <section
                key={group.id}
                data-reveal={groupIdx === 0 ? 'left' : 'right'}
                data-spotlight
                aria-label={group.name}
                className="motion-card rounded-2xl border border-fg/10 bg-canvas/55 p-4 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-fg/10">
                    <div className="flex items-start gap-3 min-w-0">
                      <img src={group.icon} alt="" width="32" height="32" loading="lazy" decoding="async" className="h-8 w-8 object-contain shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-fg leading-tight">{group.name}</h3>
                        <p className="text-xs text-fg/70 mt-0.5 leading-snug">{group.summary}</p>
                      </div>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-fg/5 border border-fg/10 font-mono text-[11px] font-semibold text-accent-text whitespace-nowrap">
                      {group.version}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {group.rows.map((row, idx) => {
                      const pct = Math.max(4, Math.min(100, Math.round((row.ramMb / group.maxRamMb) * 100)));
                      return (
                        <div
                          key={idx}
                          className={`rounded-xl border border-fg/10 p-3.5 ${
                            row.highlight === 'accent'
                              ? 'bg-burnt/10 border-l-2 border-l-burnt'
                              : 'bg-surface/80'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-3 mb-1.5">
                            <span className="font-sans text-sm font-bold text-fg min-w-0">{row.state}</span>
                            <div className="flex items-center gap-3 font-mono text-xs tabular-nums shrink-0">
                              <span className="font-bold text-fg">{row.ram}</span>
                              <span className="hidden sm:inline text-fg/70">{row.cpu} CPU</span>
                            </div>
                          </div>
                          <div className="telemetry-bar-track mb-2" aria-hidden="true">
                            <div className="telemetry-bar-fill" style={{ width: `${pct}%`, '--bar-delay': `${idx * 75}ms` } as React.CSSProperties} />
                          </div>
                          <div className="flex items-baseline justify-between gap-3 font-mono text-[11px] text-fg/75 leading-relaxed">
                            <span>{row.notes}</span>
                            <span className="sm:hidden font-bold text-fg tabular-nums shrink-0">{row.cpu} CPU</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Context Box */}
        <div data-reveal className="bg-fg/5 border border-fg/10 rounded-2xl p-5 flex items-start gap-3.5 text-xs font-mono text-fg/75 leading-relaxed">
          <AlertCircle className="w-5 h-5 text-accent-text shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="font-bold text-fg block mb-1">{t.benchmark.contextTitle}</span>
            <span>{t.benchmark.disclaimer}</span>
          </div>
        </div>

      </div>

    </section>
  );
};
