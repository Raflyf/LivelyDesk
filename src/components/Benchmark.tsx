import React, { useRef, useState } from 'react';
import { Translation } from '../types/content';
import { Zap, AlertCircle, MoveHorizontal } from 'lucide-react';

interface BenchmarkProps {
  t: Translation;
}

const MAX_RAM_MB = 449.8;

export const Benchmark: React.FC<BenchmarkProps> = ({ t }) => {
  const [split, setSplit] = useState<number>(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStateRef = useRef<{ pointerId: number; startX: number; startY: number; dragging: boolean } | null>(null);

  const updateSplitFromPointer = (clientX: number) => {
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

      {/* Semantic Theme Card Surface (consistent across Light and Dark modes) */}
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
        <div data-reveal className="mb-12 rounded-2xl border border-fg/10 bg-canvas/70 p-4 sm:p-6">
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
            {/* Base Layer: Cache Ready (~16s later, 35.4 MB / 1.8% CPU) */}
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

            {/* Clipped Layer: During 4K GPU Cache (449.8 MB / 12.8% CPU) */}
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

            {/* Corner Metric Labels (opaque dark pill with high-contrast accent) */}
            <div className="hidden sm:block pointer-events-none absolute bottom-3 left-3 z-10 max-w-[44%] rounded-lg bg-ink border border-cream/25 px-2.5 py-1.5 font-mono text-xs">
              <span className="block text-[#F28C5E] font-bold">{t.benchmark.compare.beforeLabel}</span>
              <span className="block text-cream tabular-nums truncate">{t.benchmark.compare.beforeMetric}</span>
            </div>

            <div className="hidden sm:block pointer-events-none absolute bottom-3 right-3 z-10 max-w-[44%] rounded-lg bg-ink border border-cream/25 px-2.5 py-1.5 font-mono text-xs text-right">
              <span className="block text-[#F28C5E] font-bold">{t.benchmark.compare.afterLabel}</span>
              <span className="block text-cream tabular-nums truncate">{t.benchmark.compare.afterMetric}</span>
            </div>

            {/* Vertical Divider & Grabber Handle */}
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

          {/* Accessible Range Scrubber & Preset Controls */}
          <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <label htmlFor="cache-compare-range" className="sr-only">
              {t.benchmark.compare.sliderAriaLabel}
            </label>
            <p id="cache-compare-desc" className="sr-only">
              {t.benchmark.compare.beforeAlt}. {t.benchmark.compare.afterAlt}.
            </p>
            <input
              id="cache-compare-range"
              type="range"
              min={4}
              max={96}
              value={split}
              onChange={event => setSplit(Number(event.target.value))}
              aria-describedby="cache-compare-desc"
              aria-valuetext={`${split}% ${t.benchmark.compare.beforeLabel}, ${100 - split}% ${t.benchmark.compare.afterLabel}`}
              className="compare-range flex-1 min-h-11"
            />
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSplit(88)}
                aria-pressed={split >= 75}
                className={`min-h-11 px-3 py-2 rounded-xl font-mono text-xs transition-colors cursor-pointer ${
                  split >= 75 ? 'bg-burnt text-ink font-bold' : 'bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15'
                }`}
              >
                {t.benchmark.compare.presetBefore}
              </button>
              <button
                type="button"
                onClick={() => setSplit(50)}
                aria-pressed={split > 25 && split < 75}
                className={`min-h-11 px-3 py-2 rounded-xl font-mono text-xs transition-colors cursor-pointer ${
                  split > 25 && split < 75 ? 'bg-inverse text-on-inverse font-bold' : 'bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15'
                }`}
              >
                {t.benchmark.compare.presetSplit}
              </button>
              <button
                type="button"
                onClick={() => setSplit(12)}
                aria-pressed={split <= 25}
                className={`min-h-11 px-3 py-2 rounded-xl font-mono text-xs transition-colors cursor-pointer ${
                  split <= 25 ? 'bg-burnt text-ink font-bold' : 'bg-fg/5 hover:bg-fg/10 text-fg border border-fg/15'
                }`}
              >
                {t.benchmark.compare.presetAfter}
              </button>
            </div>
          </div>
        </div>

        {/* Real Task Manager Captured Data + Proportional Bars */}
        <div data-reveal data-lenis-prevent-horizontal className="mb-10">
          {/* Mobile stacked cards (< 768px) to prevent horizontal table clipping */}
          <div className="space-y-3 md:hidden">
            {t.benchmark.rows.map((row, idx) => {
              const pct = Math.max(2, Math.round((row.ramMb / MAX_RAM_MB) * 100));
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border border-fg/10 p-4 ${
                    row.highlight === 'accent'
                      ? 'bg-burnt/10 border-l-2 border-l-burnt'
                      : row.highlight === 'subtle'
                        ? 'bg-fg/[0.04] border-l-2 border-l-fg/40'
                        : 'bg-canvas/50'
                  }`}
                >
                  <div className="font-sans text-sm font-bold text-fg mb-2">{row.state}</div>
                  <div className="telemetry-bar-track mb-3" aria-hidden="true">
                    <div className="telemetry-bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <dl className="grid grid-cols-2 gap-3 font-mono text-xs mb-2.5 pb-2.5 border-b border-fg/10">
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-accent-text mb-0.5">{t.benchmark.ramCol}</dt>
                      <dd className="tabular-nums font-bold text-fg">{row.ram}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-fg/70 mb-0.5">{t.benchmark.cpuCol}</dt>
                      <dd className="tabular-nums font-bold text-fg">{row.cpu}</dd>
                    </div>
                  </dl>
                  <p className="font-mono text-[11px] leading-relaxed text-fg/75">{row.notes}</p>
                </div>
              );
            })}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-fg/15 text-fg/70 text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4">{t.benchmark.stateCol}</th>
                  <th className="py-3 px-4 text-fg whitespace-nowrap">{t.benchmark.ramCol}</th>
                  <th className="py-3 px-4 whitespace-nowrap">{t.benchmark.cpuCol}</th>
                  <th className="py-3 px-4">{t.benchmark.notesCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-fg/10 text-fg/90">
                {t.benchmark.rows.map((row, idx) => {
                  const pct = Math.max(2, Math.round((row.ramMb / MAX_RAM_MB) * 100));
                  const rowBg = row.highlight === 'accent'
                    ? 'bg-burnt/10 border-l-2 border-burnt hover:bg-burnt/15'
                    : row.highlight === 'subtle'
                      ? 'bg-fg/[0.03] hover:bg-fg/[0.06]'
                      : 'hover:bg-fg/[0.04]';
                  return (
                    <tr key={idx} className={`${rowBg} transition-colors`}>
                      <td className="py-3.5 px-4 font-sans font-bold text-fg">{row.state}</td>
                      <td className="py-3.5 px-4 min-w-[11rem]">
                        <div className="tabular-nums font-bold text-fg mb-1.5">{row.ram}</div>
                        <div className="telemetry-bar-track" aria-hidden="true">
                          <div className="telemetry-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </td>
                      <td className="py-3.5 px-4 tabular-nums whitespace-nowrap font-bold text-fg">{row.cpu}</td>
                      <td className="py-3.5 px-4 text-fg/75 text-xs">{row.notes}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Disclaimer / Context Box directly echoing author's note */}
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
