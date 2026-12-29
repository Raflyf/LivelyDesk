import { escapeHtml } from './docs/render.ts';

export const siteOrigin = 'https://livelydesk.vercel.app';
export type PageLanguage = 'en' | 'id';

export function escapeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function renderPageMetadata({
  title,
  description,
  lang,
  paths,
  schema,
  image = '/images/og-livelydesk-v8.jpg',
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
      ? 'LivelyDesk - WallpaperLive, TransparentBar, Ferric, dan Ferric Android'
      : 'LivelyDesk - WallpaperLive, TransparentBar, Ferric, and Ferric Android'
  );
  const json = escapeJsonLd(schema);
  return [
    '<title>' + escapeHtml(title) + '</title>',
    '<meta name="description" content="' + escapeHtml(description) + '" />',
    '<meta name="theme-color" content="#111111" media="(prefers-color-scheme: dark)" />',
    '<meta name="theme-color" content="#F3EEE3" media="(prefers-color-scheme: light)" />',
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<link rel="canonical" href="' + escapeHtml(canonical) + '" />',
    ...(['en', 'id'] as const).map(locale => '<link rel="alternate" hreflang="' + escapeHtml(locale) + '" href="' + escapeHtml(siteOrigin + paths[locale]) + '" />'),
    '<link rel="alternate" hreflang="x-default" href="' + escapeHtml(siteOrigin + paths.en) + '" />',
    '<meta property="og:type" content="' + escapeHtml(ogType) + '" />',
    '<meta property="og:site_name" content="LivelyDesk" />',
    '<meta property="og:locale" content="' + (lang === 'id' ? 'id_ID' : 'en_US') + '" />',
    '<meta property="og:locale:alternate" content="' + (lang === 'id' ? 'en_US' : 'id_ID') + '" />',
    '<meta property="og:title" content="' + escapeHtml(title) + '" />',
    '<meta property="og:description" content="' + escapeHtml(description) + '" />',
    '<meta property="og:url" content="' + escapeHtml(canonical) + '" />',
    '<meta property="og:image" content="' + escapeHtml(imageUrl) + '" />',
    '<meta property="og:image:secure_url" content="' + escapeHtml(imageUrl) + '" />',
    '<meta property="og:image:type" content="' + escapeHtml(imageType) + '" />',
    '<meta property="og:image:width" content="' + escapeHtml(String(imageWidth)) + '" />',
    '<meta property="og:image:height" content="' + escapeHtml(String(imageHeight)) + '" />',
    '<meta property="og:image:alt" content="' + escapeHtml(resolvedImageAlt) + '" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + escapeHtml(title) + '" />',
    '<meta name="twitter:description" content="' + escapeHtml(description) + '" />',
    '<meta name="twitter:image" content="' + escapeHtml(imageUrl) + '" />',
    '<meta name="twitter:image:alt" content="' + escapeHtml(resolvedImageAlt) + '" />',
    '<script type="application/ld+json">' + json + '</script>',
  ].join('\n');
}

export function renderHomeMetadata(lang: PageLanguage) {
  const title = lang === 'id'
    ? 'LivelyDesk | WallpaperLive, TransparentBar & Ferric untuk Windows & Android'
    : 'LivelyDesk | WallpaperLive, TransparentBar & Ferric (Windows & Android)';
  const description = lang === 'id'
    ? 'LivelyDesk: WallpaperLive untuk wallpaper bergerak 4K, TransparentBar untuk taskbar transparan/Blur/Acrylic, serta Ferric untuk Windows dan Android dengan Liquid Glass, Social, dan sinkronisasi Spotify.'
    : 'LivelyDesk: WallpaperLive plays 4K live wallpapers, TransparentBar brings clear/Blur/Acrylic taskbars, and Ferric brings Liquid Glass, Social & Rust Hi-Fi audio with Spotify sync to Windows and Android.';
  const paths = { en: '/', id: '/id' };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': siteOrigin + '/#website', name: 'LivelyDesk', alternateName: ['LivelyDesk Suite'], url: siteOrigin + '/', inLanguage: ['en', 'id'], sameAs: 'https://github.com/Raflyf/LivelyDesk' },
      { '@type': 'CollectionPage', '@id': siteOrigin + paths[lang] + '#webpage', url: siteOrigin + paths[lang], name: title, description, inLanguage: lang,
        isPartOf: { '@id': siteOrigin + '/#website' },
        about: [
          { '@type': 'SoftwareApplication', name: 'WallpaperLive', url: siteOrigin + '/wallpaperlive' + (lang === 'id' ? '/id' : '') },
          { '@type': 'SoftwareApplication', name: 'TransparentBar', url: siteOrigin + '/transparentbar' + (lang === 'id' ? '/id' : '') },
          { '@type': 'SoftwareApplication', name: 'Ferric', url: siteOrigin + '/ferric' + (lang === 'id' ? '/id' : '') },
          { '@type': 'SoftwareApplication', name: 'Ferric Android', url: siteOrigin + '/ferric-android' + (lang === 'id' ? '/id' : '') },
        ] },
    ],
  };
  return renderPageMetadata({ title, description, lang, paths, schema });
}
