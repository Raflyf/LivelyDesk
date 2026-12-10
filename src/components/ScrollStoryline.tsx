import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Language, Translation } from '../types/content';
import { scrollToSection, subscribeScrollSpy } from '../utils/scroll';

const SECTION_IDS = ['top', 'simulator', 'features', 'benchmark', 'download', 'support', 'faq'] as const;

interface ScrollStorylineProps {
  t: Translation;
  lang: Language;
}

export const ScrollStoryline: React.FC<ScrollStorylineProps> = ({ t, lang }) => {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [showActiveLabel, setShowActiveLabel] = useState(false);
  const prevSectionRef = useRef<string | null>(null);
  const percentRef = useRef<HTMLDivElement>(null);

  const sections = useMemo(() => ([
    { id: 'top', label: lang === 'id' ? 'Beranda' : 'Overview' },
    { id: 'simulator', label: t.nav.simulator },
    { id: 'features', label: t.nav.features },
    { id: 'benchmark', label: t.nav.benchmark },
    { id: 'download', label: t.nav.download },
    { id: 'support', label: t.nav.support },
    { id: 'faq', label: t.faq.badge },
  ]), [lang, t.faq.badge, t.nav]);

  useEffect(() => {
    if (prevSectionRef.current !== null && prevSectionRef.current !== activeSection) {
      setShowActiveLabel(true);
      const timer = window.setTimeout(() => setShowActiveLabel(false), 1600);
      prevSectionRef.current = activeSection;
      return () => window.clearTimeout(timer);
    }
    prevSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    let lastPercent = -1;
    let lastWriteTime = 0;
    let settleTimer = 0;

    const writePercent = (value: number) => {
      if (percentRef.current) {
        percentRef.current.textContent = `${value.toString().padStart(2, '0')}%`;
      }
      lastPercent = value;
      lastWriteTime = performance.now();
    };

    const unsub = subscribeScrollSpy(SECTION_IDS, ({ activeSection: nextSection, percent, scrollY, width }) => {
      if (width < 1280) return;

      if (percent !== lastPercent) {
        const now = performance.now();
        if (settleTimer) {
          window.clearTimeout(settleTimer);
          settleTimer = 0;
        }
        if (now - lastWriteTime >= 160 || percent === 0 || percent === 100) {
          writePercent(percent);
        } else {
          settleTimer = window.setTimeout(() => {
            settleTimer = 0;
            writePercent(percent);
          }, 140);
        }
      }

      const current = scrollY < 100 ? 'top' : nextSection;
      setActiveSection(prev => (prev !== current ? current : prev));
    });

    return () => {
      if (settleTimer) window.clearTimeout(settleTimer);
      unsub();
    };
  }, []);

  const jumpPrefix = lang === 'id' ? 'Lompat ke' : 'Jump to';

  return (
    <aside
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end pointer-events-auto select-none"
      aria-label={t.nav.sectionNavLabel}
    >
      <div className="flex flex-col items-center gap-0.5 rounded-full border border-fg/15 bg-surface/95 p-1.5 shadow-md">
        {sections.map(sec => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={event => {
                event.currentTarget.blur();
                setActiveSection(sec.id);
                scrollToSection(sec.id)(event);
              }}
              aria-current={isActive ? 'location' : undefined}
              aria-label={`${jumpPrefix} ${sec.label}`}
              className="group relative flex h-6 w-6 items-center justify-center rounded-full cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-8 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide whitespace-nowrap shadow-md transition-[opacity,transform] duration-200 ${
                  isActive && showActiveLabel
                    ? 'opacity-100 translate-x-0 bg-burnt text-ink border-burnt'
                    : 'opacity-0 translate-x-1 bg-inverse text-on-inverse border-fg/15 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0'
                }`}
              >
                {sec.label}
              </span>
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full transition-[transform,background-color] duration-200 ${
                  isActive
                    ? 'bg-burnt scale-110 ring-2 ring-burnt/30'
                    : 'bg-fg/35 scale-[0.65] group-hover:bg-fg/75 group-hover:scale-90'
                }`}
              />
            </button>
          );
        })}

        <div
          ref={percentRef}
          className="mt-1 border-t border-fg/15 pt-1 text-center font-mono text-[9px] font-bold tracking-tighter text-fg/80 tabular-nums w-7"
          title={lang === 'id' ? 'Progres gulir halaman' : 'Page scroll progress'}
        >
          00%
        </div>
      </div>
    </aside>
  );
};
