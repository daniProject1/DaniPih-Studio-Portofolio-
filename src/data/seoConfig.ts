export const SEO_CONFIG = {
  siteName: 'DaniPih Studio',
  category: 'Digital Creative Studio',
  siteUrl: 'https://dani-pih-studio-portofolio.vercel.app',
  canonicalUrl: 'https://dani-pih-studio-portofolio.vercel.app/',
  locale: 'id_ID',
  language: 'id',
  themeColor: '#0B0B0B',
  homepageTitle:
    'DaniPih Studio — Digital Creative Studio | Website, UI/UX & Branding',
  homepageDescription:
    'DaniPih Studio membantu bisnis membangun kehadiran digital melalui pengembangan website, desain UI/UX, branding, solusi AI, dan produk digital.',
  adminTitle: 'Admin Panel — DaniPih Studio',
  robotsPublic: 'index, follow, max-image-preview:large',
  robotsAdmin: 'noindex, nofollow',
  ogImagePath: '/og-image.jpg',
  ogImageAlt:
    'DaniPih Studio — Digital Creative Studio berfokus pada pengembangan website, desain UI/UX, branding, AI, dan produk digital',
  logoPath: '/assets/aistudio/07-versi-gelap_3b5f9811.png',
  iconPath: '/assets/aistudio/01-ikon-app_9dbc48f5.png',
  officialServices: [
    'Pengembangan Website',
    'Desain UI/UX',
    'Branding & Desain Grafis',
    'AI & Rekayasa Prompt',
    'Produk Digital',
  ],
} as const;

export function buildAbsoluteUrl(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SEO_CONFIG.siteUrl}${normalized}`;
}

export function buildStructuredDataGraph() {
  const orgId = `${SEO_CONFIG.canonicalUrl}#organization`;
  const websiteId = `${SEO_CONFIG.canonicalUrl}#website`;
  const webpageId = `${SEO_CONFIG.canonicalUrl}#webpage`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SEO_CONFIG.siteName,
        url: SEO_CONFIG.canonicalUrl,
        description: SEO_CONFIG.homepageDescription,
        slogan: 'Dipimpin manusia. Didukung AI. Dibangun untuk masa depan.',
        logo: {
          '@type': 'ImageObject',
          url: buildAbsoluteUrl(SEO_CONFIG.logoPath),
        },
        knowsAbout: [...SEO_CONFIG.officialServices],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SEO_CONFIG.canonicalUrl,
        name: SEO_CONFIG.siteName,
        description: SEO_CONFIG.homepageDescription,
        inLanguage: SEO_CONFIG.language,
        publisher: {
          '@id': orgId,
        },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: SEO_CONFIG.canonicalUrl,
        name: SEO_CONFIG.homepageTitle,
        description: SEO_CONFIG.homepageDescription,
        inLanguage: SEO_CONFIG.language,
        isPartOf: {
          '@id': websiteId,
        },
        about: {
          '@id': orgId,
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: buildAbsoluteUrl(SEO_CONFIG.ogImagePath),
        },
      },
    ],
  };
}
