import { inject } from '@vercel/analytics';
import '../tokens.css';
import './docs.css';
import { setupMotion } from '../motion';
import { setupSmoothScroll, scrollToSection, subscribeScrollProgress, subscribeScrollSpy } from '../utils/scroll';

inject();
const isIndonesian = document.documentElement.lang === 'id';
const switcher = document.querySelector<HTMLButtonElement>('[data-docs-theme]');
const syncTheme = () => {
  const dark = document.documentElement.dataset.theme !== 'light';
  switcher?.setAttribute('aria-checked', String(dark));
};
syncTheme();
switcher?.removeAttribute('disabled');
switcher?.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch { /* Keep the choice for this page. */ }
  syncTheme();
});
try { localStorage.setItem('lang', isIndonesian ? 'id' : 'en'); } catch { /* Storage is optional. */ }

for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-docs-language]')) {
  link.hash = window.location.hash;
}
window.addEventListener('hashchange', () => {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-docs-language]')) link.hash = window.location.hash;
});

const contents = document.querySelector<HTMLDetailsElement>('.docs-contents');
const desktop = window.matchMedia('(min-width: 960px)');
const syncContents = () => { if (contents) contents.open = desktop.matches; };
syncContents();
desktop.addEventListener('change', syncContents);

const progressFill = document.querySelector<HTMLElement>('[data-reading-progress]');
const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('.docs-sidebar a[href^="#"]')];
const tocSectionIds = tocLinks
  .map(a => a.hash.slice(1))
  .filter((id, idx, arr) => id.length > 0 && arr.indexOf(id) === idx);

let cleanup = () => {};
const start = () => {
  cleanup();
  const stopScroll = setupSmoothScroll();
  const stopMotion = setupMotion();
  const stopProgress = subscribeScrollProgress(({ progress }) => {
    if (progressFill) {
      progressFill.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
  });
  const stopSpy = tocSectionIds.length > 0
    ? subscribeScrollSpy(tocSectionIds, ({ activeSection }) => {
        for (const tocLink of tocLinks) {
          const active = tocLink.hash.slice(1) === activeSection;
          tocLink.classList.toggle('is-active', active);
          if (active) tocLink.setAttribute('aria-current', 'location');
          else tocLink.removeAttribute('aria-current');
        }
      })
    : () => {};
  cleanup = () => {
    stopSpy();
    stopProgress();
    stopMotion();
    stopScroll();
    cleanup = () => {};
  };
};
start();
window.addEventListener('pagehide', () => cleanup());
window.addEventListener('pageshow', event => { if (event.persisted) start(); });

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
  if (!link || link.matches('.docs-skip') || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  let id: string;
  try { id = decodeURIComponent(link.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  if (contents?.contains(link) && !desktop.matches) contents.open = false;
  if (event.detail === 0) {
    const focusTarget = (typeof target.querySelector === 'function' ? target.querySelector<HTMLElement>('h1, h2, h3') : null) ?? target;
    if (!focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1');
    focusTarget.focus({ preventScroll: true });
  }
  scrollToSection(id, true)();
  if (window.location.hash !== link.hash) {
    window.history.pushState(null, '', link.hash);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
});

// Progressive copy-code controls for command/config snippets on documentation pages
const copyLabel = isIndonesian ? 'Salin' : 'Copy';
const copiedLabel = isIndonesian ? 'Disalin' : 'Copied';
for (const pre of document.querySelectorAll<HTMLPreElement>('pre.docs-code')) {
  const code = pre.querySelector('code');
  if (!code || pre.querySelector('.docs-code-copy')) continue;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'docs-code-copy';
  btn.textContent = copyLabel;
  btn.setAttribute('aria-label', isIndonesian ? 'Salin kode' : 'Copy code snippet');
  let resetTimer = 0;
  btn.addEventListener('click', () => {
    const raw = code.textContent ?? '';
    navigator.clipboard?.writeText(raw).then(() => {
      btn.textContent = copiedLabel;
      btn.dataset.copied = 'true';
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        btn.textContent = copyLabel;
        delete btn.dataset.copied;
      }, 1800);
    }).catch(() => {});
  });
  pre.appendChild(btn);
}
