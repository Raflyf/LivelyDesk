import React from 'react';
import { Translation, type Language } from '../types/content';
import { Github, Heart } from 'lucide-react';

interface FooterProps {
  t: Translation;
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ t, lang }) => {
  const isId = lang === 'id';
  return (
    <footer className="border-t border-fg/12 bg-surface text-fg pt-14 pb-10 px-4 sm:px-6">
      <div data-reveal className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

        {/* Brand & Promise */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <img src="/favicon.svg" alt="LivelyDesk" width="36" height="36" loading="lazy" decoding="async" className="h-9 w-9 shrink-0" />
            <div>
              <div className="font-display font-extrabold text-base text-fg tracking-tight">
                LivelyDesk
              </div>
              <div className="text-[11px] font-mono text-fg/75">
                {t.footer.licensedUnder}
              </div>
            </div>
          </div>
          <p className="text-xs font-mono text-fg/75 leading-relaxed max-w-sm">
            {t.footer.openSourcePromise}
          </p>
        </div>

        {/* Suite Repositories */}
        <div className="lg:col-span-3 space-y-3">
          <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent-text">
            {isId ? 'Suite Aplikasi' : 'Suite'}
          </h2>
          <ul className="space-y-1 text-xs font-mono text-fg/80">
            <li>
              <a
                href="https://github.com/Raflyf/WallpaperLive"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 hover:text-accent-text transition-colors inline-flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>WallpaperLive</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Raflyf/TransparentBar"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 hover:text-accent-text transition-colors inline-flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>TransparentBar</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Raflyf/Ferric"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 hover:text-accent-text transition-colors inline-flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Ferric</span>
              </a>
            </li>
            <li>
              <a
                href={isId ? '/ferric-android/id' : '/ferric-android'}
                className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 hover:text-accent-text transition-colors inline-flex items-center gap-2"
              >
                <span>Ferric Android</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Docs & Trust */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent-text">
            {t.nav.docs}
          </h2>
          <ul className="space-y-1 text-xs font-mono text-fg/80">
            <li>
              <a href={isId ? '/doc/id' : '/doc'} className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 inline-flex items-center hover:text-accent-text transition-colors">
                {t.nav.docs}
              </a>
            </li>
            <li>
              <a href={`${isId ? '/id' : '/'}#code-signing-policy`} className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 inline-flex items-center hover:text-accent-text transition-colors">
                {t.footer.signingPolicyLink}
              </a>
            </li>
            <li>
              <a href={`${isId ? '/id' : '/'}#privacy-policy`} className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 inline-flex items-center hover:text-accent-text transition-colors">
                {t.footer.privacyPolicyLink}
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent-text">
            {isId ? 'Dukung' : 'Support'}
          </h2>
          <ul className="space-y-1 text-xs font-mono">
            <li>
              <a
                href="https://yapp.ink/raflyf"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 hover:underline underline-offset-4 transition-colors inline-flex items-center gap-1.5 text-accent-text font-bold"
              >
                <Heart className="w-3.5 h-3.5 fill-burnt shrink-0" aria-hidden="true" />
                <span>yapp.ink/raflyf</span>
              </a>
            </li>
            <li>
              <a
                href="https://saweria.co/BuyMatcha"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11 hover:underline underline-offset-4 transition-colors inline-flex items-center gap-1.5 text-accent-text font-bold"
              >
                <Heart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Saweria</span>
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div data-reveal className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 mt-10 pt-6 border-t border-fg/10 text-[11px] font-mono text-fg/75">
        <span>{t.footer.rights}</span>
        <span>WallpaperLive · TransparentBar · Ferric · Ferric Android</span>
      </div>
    </footer>
  );
};
