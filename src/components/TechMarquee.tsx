import React from 'react';
import type { Translation } from '../types/content';

export const TechMarquee: React.FC<{ t: Translation }> = ({ t }) => {
  return (
    <section
      aria-label={t.pillars.sectionLabel}
      className="py-4 md:py-6 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div
        data-reveal
        className="motion-sequence rounded-3xl border border-fg/12 bg-surface divide-y md:divide-y-0 md:divide-x divide-fg/10 grid grid-cols-1 md:grid-cols-3 overflow-hidden shadow-xs"
      >
        {t.pillars.items.map((item, idx) => (
          <div
            key={item.metric}
            data-reveal
            data-spotlight
            className="pillar-cell p-6 sm:p-7 flex flex-col justify-start gap-2.5 transition-colors hover:bg-fg/[0.02]"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-text">
                {item.label}
              </span>
              <span className="font-mono text-[11px] text-fg/70 tabular-nums" aria-hidden="true">
                0{idx + 1}
              </span>
            </div>
            <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-fg tabular-nums">
              {item.metric}
            </p>
            <p className="text-xs sm:text-sm text-fg/75 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
