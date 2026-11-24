import { escapeHtml } from './docs/render.ts';

export const siteOrigin = 'https://livelydesk.vercel.app';
export type PageLanguage = 'en' | 'id';

export function renderPageMetadata({
  title,
  description,
  lang,
  paths,
  schema,
  image = '/images/og-livelydesk-v1.jpg',
  imageAlt,
  imageWidth = 1200,
  imageHeight = 630,
  imageType = 'image/jpeg',
  ogType = 'website',
}: {
  title: string;
  description: string;
  lang: PageLanguage;
  paths: Record<PageLanguage, string>;
  schema: Record<string, unknown>;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageType?: string;
  ogType?: 'website' | 'article';
}) {
  const canonical = siteOrigin + paths[lang];
  const imageUrl = siteOrigin + image;
  const resolvedImageAlt = imageAlt ?? (
    lang === 'id'
      ? 'LivelyDesk — WallpaperLive dan TransparentBar untuk Windows 10 & 11'
      : 'LivelyDesk — WallpaperLive and TransparentBar for Windows 10 & 11'
  );
  const json = JSON.stringify(schema).replace(/</g, '\\u003c');
  return [
    '<title>' + escapeHtml(title) + '</title>',
    '<meta name="description" content="' + escapeHtml(description) + '" />',
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<link rel="canonical" href="' + canonical + '" />',
    ...(['en', 'id'] as const).map(locale => '<link rel="alternate" hreflang="' + locale + '" href="' + siteOrigin + paths[locale] + '" />'),
    '<link rel="alternate" hreflang="x-default" href="' + siteOrigin + paths.en + '" />',
    '<meta property="og:type" content="' + ogType + '" />',
    '<meta property="og:site_name" content="LivelyDesk" />',
    '<meta property="og:locale" content="' + (lang === 'id' ? 'id_ID' : 'en_US') + '" />',
    '<meta property="og:locale:alternate" content="' + (lang === 'id' ? 'en_US' : 'id_ID') + '" />',
    '<meta property="og:title" content="' + escapeHtml(title) + '" />',
    '<meta property="og:description" content="' + escapeHtml(description) + '" />',
    '<meta property="og:url" content="' + canonical + '" />',
    '<meta property="og:image" content="' + imageUrl + '" />',
    '<meta property="og:image:secure_url" content="' + imageUrl + '" />',
    '<meta property="og:image:type" content="' + imageType + '" />',
    '<meta property="og:image:width" content="' + imageWidth + '" />',
    '<meta property="og:image:height" content="' + imageHeight + '" />',
    '<meta property="og:image:alt" content="' + escapeHtml(resolvedImageAlt) + '" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + escapeHtml(title) + '" />',
    '<meta name="twitter:description" content="' + escapeHtml(description) + '" />',
    '<meta name="twitter:image" content="' + imageUrl + '" />',
    '<meta name="twitter:image:alt" content="' + escapeHtml(resolvedImageAlt) + '" />',
    '<script type="application/ld+json">' + json + '</script>',
  ].join('\n');
}

export function renderHomeMetadata(lang: PageLanguage) {
  const title = lang === 'id'
    ? 'LivelyDesk | Wallpaper Bergerak & Taskbar Transparan Windows 10 & 11'
    : 'LivelyDesk | Live Wallpaper & Transparent Taskbar for Windows 10 & 11';
  const description = lang === 'id'
    ? 'LivelyDesk: WallpaperLive memutar video dan GIF lokal sebagai wallpaper bergerak, TransparentBar membuat taskbar transparan. Unduh gratis untuk Windows 10 & 11.'
    : 'LivelyDesk: WallpaperLive plays your own videos and GIFs as live wallpapers, TransparentBar makes the taskbar transparent. Free apps for Windows 10 & 11.';
  const paths = { en: '/', id: '/id' };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': siteOrigin + '/#website', name: 'LivelyDesk', alternateName: ['LivelyDesk Windows Suite'], url: siteOrigin + '/', inLanguage: ['en', 'id'], sameAs: 'https://github.com/Raflyf/LivelyDesk' },
      { '@type': 'CollectionPage', '@id': siteOrigin + paths[lang] + '#webpage', url: siteOrigin + paths[lang], name: title, description, inLanguage: lang,
        isPartOf: { '@id': siteOrigin + '/#website' },
        about: ['wallpaperlive', 'transparentbar'].map(slug => ({ '@type': 'SoftwareApplication', name: slug === 'wallpaperlive' ? 'WallpaperLive' : 'TransparentBar', url: siteOrigin + '/' + slug + (lang === 'id' ? '/id' : '') })) },
    ],
  };
  return renderPageMetadata({ title, description, lang, paths, schema });
}
