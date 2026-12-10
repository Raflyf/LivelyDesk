import { docs, docSources, type DocBlock, type DocGroup } from './content.ts';
import { renderPageMetadata, siteOrigin } from '../seo.ts';
import releaseManifest from '../release-manifest.json';

export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]!));

const externalLink = (label: string, href: string) => {
  const url = new URL(href);
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Documentation links must use HTTPS without credentials');
  return '<a href="' + escapeHtml(url.href) + '">' + escapeHtml(label) + '</a>';
};

export function renderBlock(block: DocBlock, title: string): string {
  switch (block.kind) {
    case 'p': return '<p>' + escapeHtml(block.text) + '</p>';
    case 'ol':
    case 'ul': return '<' + block.kind + '>' + block.items.map(item => '<li>' + escapeHtml(item) + '</li>').join('') + '</' + block.kind + '>';
    case 'code': return '<pre class="docs-code" tabindex="0"><code class="language-' + escapeHtml(block.language) + '">' + escapeHtml(block.text) + '</code></pre>';
    case 'note': return '<div role="note" data-spotlight class="docs-note"><strong>' + escapeHtml(block.title) + '</strong><p>' + escapeHtml(block.text) + '</p></div>';
    case 'links': return '<div class="docs-links">' + block.items.map(link => externalLink(link.label, link.url)).join('') + '</div>';
    case 'table': return '<div class="docs-table-wrap" role="region" tabindex="0" aria-label="' + escapeHtml(title) + '"><table class="docs-table"><thead><tr>' + block.headings.map(heading => '<th scope="col">' + escapeHtml(heading) + '</th>').join('') + '</tr></thead><tbody>' + block.rows.map(row => '<tr>' + row.map(cell => '<td>' + escapeHtml(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  }
}

export function renderSiteHeader(
  lang: 'en' | 'id',
  paths: Record<'en' | 'id', string>,
  activeSlug?: 'doc' | 'wallpaperlive' | 'transparentbar' | 'ferric' | 'ferric-android',
) {
  const id = lang === 'id';
  const home = id ? '/id' : '/';
  const suffix = id ? '/id' : '';
  const labels = id
    ? { home: 'Beranda', docs: 'Navigasi', guide: 'Panduan', language: 'Bahasa', theme: 'Mode gelap', download: 'Unduh' }
    : { home: 'Home', docs: 'Navigation', guide: 'Docs', language: 'Language', theme: 'Dark mode', download: 'Download' };
  const navItems: { slug: NonNullable<typeof activeSlug>; href: string; label: string }[] = [
    { slug: 'wallpaperlive', href: '/wallpaperlive' + suffix, label: 'WallpaperLive' },
    { slug: 'transparentbar', href: '/transparentbar' + suffix, label: 'TransparentBar' },
    { slug: 'ferric', href: '/ferric' + suffix, label: 'Ferric' },
    { slug: 'ferric-android', href: '/ferric-android' + suffix, label: 'Ferric Android' },
    { slug: 'doc', href: '/doc' + suffix, label: labels.guide },
  ];
  const suiteLinks = navItems.map(item =>
    '<a class="docs-suite-link desktop-nav-btn" href="' + escapeHtml(item.href) + '"' +
    (activeSlug === item.slug ? ' aria-current="page" data-active="true"' : '') +
    '>' + escapeHtml(item.label) + '</a>'
  ).join('');

  return '<header class="docs-topbar"><div class="docs-topbar-inner"><a href="' + escapeHtml(home) + '" class="docs-brand" aria-label="' + escapeHtml('LivelyDesk: ' + labels.home) + '"><img src="/favicon.svg" alt="" width="36" height="36" /><span>LivelyDesk</span></a>' +
    '<nav class="docs-suite-nav" aria-label="' + escapeHtml(labels.docs) + '">' + suiteLinks + '</nav>' +
    '<div class="docs-controls"><a class="docs-home-link" href="' + escapeHtml(home) + '">' + escapeHtml(labels.home) + '</a><div class="docs-language" role="group" aria-label="' + escapeHtml(labels.language) + '">' +
    '<a href="' + escapeHtml(paths.id) + '" hreflang="id" lang="id" data-docs-language' + (id ? ' aria-current="page"' : '') + '>ID</a>' +
    '<a href="' + escapeHtml(paths.en) + '" hreflang="en" lang="en" data-docs-language' + (!id ? ' aria-current="page"' : '') + '>EN</a></div>' +
    '<button type="button" role="switch" aria-checked="true" aria-label="' + escapeHtml(labels.theme) + '" class="docs-theme-switch" data-docs-theme disabled>' +
    '<span aria-hidden="true" class="docs-theme-track"><span class="docs-theme-thumb theme-switch-thumb">' +
    '<svg class="docs-theme-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.7 13.2A9 9 0 0 1 10.8 3.3a9 9 0 1 0 9.9 9.9Z"/></svg>' +
    '<svg class="docs-theme-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>' +
    '</span></span></button>' +
    '<a class="docs-download motion-button" href="' + escapeHtml(home) + '#download">' + escapeHtml(labels.download) + '</a></div></div>' +
    '<div aria-hidden="true" class="reading-progress-track"><div class="reading-progress-fill" data-reading-progress></div></div></header>';
}

export function renderSiteFooter(lang: 'en' | 'id') {
  const id = lang === 'id';
  const suffix = id ? '/id' : '';
  const home = id ? '/id' : '/';
  return '<footer class="docs-footer"><div data-reveal><span>LivelyDesk</span>' +
    '<a href="' + escapeHtml('/wallpaperlive' + suffix) + '">WallpaperLive</a>' +
    '<a href="' + escapeHtml('/transparentbar' + suffix) + '">TransparentBar</a>' +
    '<a href="' + escapeHtml('/ferric' + suffix) + '">Ferric</a>' +
    '<a href="' + escapeHtml('/ferric-android' + suffix) + '">Ferric Android</a>' +
    '<a href="' + escapeHtml('/doc' + suffix) + '">' + escapeHtml(id ? 'Panduan' : 'User guide') + '</a>' +
    '<a href="' + escapeHtml(home + '#code-signing-policy') + '">' + escapeHtml(id ? 'Verifikasi rilis' : 'Code signing policy') + '</a>' +
    '<a href="' + escapeHtml(home + '#privacy-policy') + '">' + escapeHtml(id ? 'Kebijakan privasi' : 'Privacy policy') + '</a>' +
    '<a href="' + escapeHtml(home + '#support') + '">' + escapeHtml(id ? 'Dukung pengembangan' : 'Support development') + '</a>' +
    '<a href="#docs-main">' + escapeHtml(id ? 'Kembali ke atas' : 'Back to top') + '</a></div></footer>';
}

export function renderDocumentation(lang: 'en' | 'id') {
  const content = docs[lang];
  const id = lang === 'id';
  const paths = { en: '/doc', id: '/doc/id' };
  const canonical = siteOrigin + paths[lang];
  const labels = id
    ? { home: 'Beranda', docs: 'Dokumentasi', contents: 'Daftar isi', skip: 'Langsung ke panduan', language: 'Bahasa', theme: 'Mode gelap', download: 'Unduh', source: 'Sumber panduan', section: 'Tautan ke', support: 'Dukung pengembangan', breadcrumb: 'Jejak navigasi' }
    : { home: 'Home', docs: 'Documentation', contents: 'On this page', skip: 'Skip to the guide', language: 'Language', theme: 'Dark mode', download: 'Download', source: 'Guide sources', section: 'Link to', support: 'Support development', breadcrumb: 'Breadcrumb' };
  const title = labels.docs + ' | LivelyDesk';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: content.title,
    description: content.summary,
    inLanguage: lang,
    url: canonical,
    author: { '@type': 'Person', name: 'Rafly Firmansyah', url: 'https://github.com/Raflyf' },
    image: siteOrigin + '/images/og-livelydesk-v7.jpg',
    dateModified: releaseManifest.latestPublishedDate,
    isPartOf: { '@type': 'WebSite', name: 'LivelyDesk', url: siteOrigin + '/' },
    citation: docSources.map(source => source.url),
  };
  const head = [
    renderPageMetadata({ title, description: content.summary, lang, paths, schema, ogType: 'article' }),
    '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 64x64" />',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />',
    '<script id="theme-init">try{document.documentElement.dataset.theme=localStorage.getItem(\'theme\')===\'light\'?\'light\':\'dark\'}catch{document.documentElement.dataset.theme=\'dark\'}</script>',
    '<link rel="preload" as="font" type="font/woff2" href="/fonts/bricolage-grotesque-latin-v2.woff2" crossorigin />',
    '<link rel="preload" as="font" type="font/woff2" href="/fonts/plus-jakarta-sans-latin-v2.woff2" crossorigin />',
  ].join('\n');
  const toc = (Object.entries(content.groups) as [DocGroup, string][]).map(([group, name]) =>
    '<div data-reveal class="docs-toc-group"><p class="docs-toc-title">' + escapeHtml(name) + '</p><ul>' + content.sections.filter(section => section.group === group).map(section => '<li><a href="#' + escapeHtml(section.id) + '">' + escapeHtml(section.title) + '</a></li>').join('') + '</ul></div>'
  ).join('');
  const sections = content.sections.map(section => '<section data-reveal id="' + escapeHtml(section.id) + '" class="docs-section"><h2>' + escapeHtml(section.title) + '<a class="docs-heading-link" href="#' + escapeHtml(section.id) + '" aria-label="' + escapeHtml(labels.section + ' ' + section.title) + '">#</a></h2>' + section.blocks.map(block => renderBlock(block, section.title)).join('') + '</section>').join('\n');
  const firstGroupAnchors = (Object.entries(content.groups) as [DocGroup, string][])
    .map(([group, name]) => {
      const firstSec = content.sections.find(s => s.group === group);
      return firstSec ? '<a class="docs-jump-pill" href="#' + escapeHtml(firstSec.id) + '">' + escapeHtml(name) + '</a>' : '';
    })
    .join('');

  const body =
    '<a class="docs-skip" href="#docs-main">' + escapeHtml(labels.skip) + '</a>' +
    renderSiteHeader(lang, { en: '/doc', id: '/doc/id' }, 'doc') +
    '<div class="docs-layout"><aside class="docs-sidebar" data-lenis-prevent-wheel><details class="docs-contents" open><summary>' + escapeHtml(labels.contents) + '</summary><nav aria-label="' + escapeHtml(labels.contents) + '">' + toc + '</nav></details></aside>' +
    '<main id="docs-main" tabindex="-1" class="docs-main"><nav class="docs-breadcrumbs" aria-label="' + escapeHtml(labels.breadcrumb) + '"><a href="' + escapeHtml(id ? '/id' : '/') + '">' + escapeHtml(labels.home) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + escapeHtml(labels.docs) + '</span></nav>' +
    '<div data-spotlight class="docs-intro docs-hero-card"><h1 class="hero-headline-rise">' + escapeHtml(content.title) + '</h1><p>' + escapeHtml(content.summary) + '</p><div class="docs-jump-strip">' + firstGroupAnchors + '</div><div class="docs-source-list"><span>' + escapeHtml(labels.source) + ':</span>' + docSources.map(source => externalLink(source.name + ' README', source.url)).join('') + '</div></div>' +
    sections + '</main></div>' +
    renderSiteFooter(lang);
  return { head, body };
}
