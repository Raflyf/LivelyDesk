import React, { useState } from 'react';
import { Translation } from '../types/content';
import { Plus, HelpCircle } from 'lucide-react';

interface FAQProps {
  t: Translation;
}

export const FAQ: React.FC<FAQProps> = ({ t }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 },
    { q: t.faq.q4, a: t.faq.a4 },
    { q: t.faq.q5, a: t.faq.a5 },
    { q: t.faq.q6, a: t.faq.a6 },
  ];

  return (
    <section id="faq" className="py-16 md:py-20 px-4 sm:px-6 max-w-4xl mx-auto">

      <div data-reveal className="text-center mb-12 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fg/5 border border-fg/10 text-xs font-mono text-fg">
          <HelpCircle className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
          <span>{t.faq.badge}</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
          {t.faq.title}
        </h2>
      </div>

      <div className="space-y-3.5">
        {faqs.map((item, idx) => (
          <div
            key={idx}
            data-reveal
            data-spotlight
            className={`bg-surface rounded-2xl border overflow-hidden transition-colors shadow-xs ${
              openIdx === idx ? 'border-burnt/45' : 'border-fg/10 hover:border-fg/25'
            }`}
          >
            <h3 className="m-0">
              <button
                type="button"
                id={`faq-question-${idx}`}
                aria-expanded={openIdx === idx}
                aria-controls={`faq-answer-${idx}`}
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-display font-bold text-base text-fg hover:text-accent-text transition-colors cursor-pointer"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    openIdx === idx
                      ? 'rotate-45 border-transparent bg-burnt text-ink'
                      : 'border-fg/15 text-fg/70'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                </span>
              </button>
            </h3>

            <div
              id={`faq-answer-${idx}`}
              className="faq-answer"
              role="region"
              aria-labelledby={`faq-question-${idx}`}
              aria-hidden={openIdx !== idx}
              inert={openIdx !== idx}
              data-open={openIdx === idx}
            >
              <div>
                <div className="px-5 pb-5 text-xs sm:text-sm text-fg/75 leading-relaxed border-t border-fg/5 pt-3">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
