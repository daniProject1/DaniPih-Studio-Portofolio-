import type { ProductCategoryInput, ProductFormInput } from '../types/product';

export interface StudioMediaPreset {
  label: string;
  url: string;
  kind: 'logo' | 'cover';
}

export const STUDIO_MEDIA_PRESETS: StudioMediaPreset[] = [
  {
    label: 'Ikon Aplikasi DaniPih Studio',
    url: '/assets/aistudio/01-ikon-app_9dbc48f5.png',
    kind: 'logo',
  },
  {
    label: 'Emblem Resmi DaniPih Studio',
    url: '/assets/aistudio/05-emblem_9ca78ec1.png',
    kind: 'logo',
  },
  {
    label: 'Monogram D DaniPih Studio',
    url: '/assets/aistudio/04-monogram-d_224474c7.png',
    kind: 'logo',
  },
  {
    label: 'Cover — Sistem Desain UI Monokrom',
    url: '/src/assets/images/portfolio_uiux_system_1796894579633.jpg',
    kind: 'cover',
  },
  {
    label: 'Cover — Arsitektur Web Korporat',
    url: '/src/assets/images/portfolio_corporate_web_1796894607033.jpg',
    kind: 'cover',
  },
  {
    label: 'Cover — Alur Kerja AI Terstruktur',
    url: '/src/assets/images/portfolio_ai_workflow_1796894631042.jpg',
    kind: 'cover',
  },
  {
    label: 'Cover — Identitas Editorial Monokrom',
    url: '/src/assets/images/portfolio_brand_identity_1796894652092.jpg',
    kind: 'cover',
  },
  {
    label: 'Cover — Monolit Geometris Studio',
    url: '/src/assets/images/hero_abstract_geometry_1796894909989.jpg',
    kind: 'cover',
  },
];

export const STARTER_CATEGORIES: Array<{ id: string } & ProductCategoryInput> = [
  {
    id: 'cat-ui-kit',
    name: 'UI Kit & Sistem Desain',
    slug: 'ui-kit-sistem-desain',
    description:
      'Token desain monokrom, komponen antarmuka aksesibel, dan panduan tata letak modern.',
    displayOrder: 1,
  },
  {
    id: 'cat-web-template',
    name: 'Template Web & Produk',
    slug: 'template-web-produk',
    description:
      'Fondasi frontend siap pakai berbasis React, TypeScript, dan arsitektur semantik.',
    displayOrder: 2,
  },
  {
    id: 'cat-ai-workflow',
    name: 'Kerangka Prompt & AI',
    slug: 'kerangka-prompt-ai',
    description:
      'Dokumentasi prompt terstruktur, checklist audit manusia, dan playbook alur kerja AI.',
    displayOrder: 3,
  },
];

export const STARTER_PRODUCTS: Array<{ id: string } & ProductFormInput> = [
  {
    id: 'prod-monochrome-ui-kit',
    name: 'DaniPih Monochrome Design Kit',
    slug: 'danipih-monochrome-design-kit',
    categoryId: 'cat-ui-kit',
    categoryName: 'UI Kit & Sistem Desain',
    shortDescription:
      'Sistem token Dark & Light Mode monokrom dengan komponen antarmuka aksesibel untuk website korporat modern.',
    fullDescription:
      'DaniPih Monochrome Design Kit merupakan paket fondasi visual internal studio yang mencakup token warna semantik Dark dan Light Mode, skala tipografi editorial, struktur grid 12 kolom responsif, serta panduan kontras WCAG AA.\n\nDirancang agar tim desain dan developer dapat membangun antarmuka korporat yang rapi, cepat, dan bebas ornamen generik.',
    logoUrl: '/assets/aistudio/01-ikon-app_9dbc48f5.png',
    coverUrl: '/src/assets/images/portfolio_uiux_system_1796894579633.jpg',
    galleryUrls: [
      '/src/assets/images/portfolio_uiux_system_1796894579633.jpg',
      '/src/assets/images/portfolio_corporate_web_1796894607033.jpg',
    ],
    videoUrl: '',
    websiteUrl: 'https://github.com/daniProject1/DaniPih-Studio-Portofolio-',
    demoUrl: '',
    documentationUrl: 'https://github.com/daniProject1/DaniPih-Studio-Portofolio-/tree/main/documentation',
    downloadUrl: '',
    status: 'published',
    featured: true,
    displayOrder: 1,
  },
  {
    id: 'prod-corporate-web-starter',
    name: 'Studio Corporate Web Blueprint',
    slug: 'studio-corporate-web-blueprint',
    categoryId: 'cat-web-template',
    categoryName: 'Template Web & Produk',
    shortDescription:
      'Arsitektur website profil perusahaan berbasis React 19, Vite, Tailwind CSS v4, GSAP, Motion, dan Lenis.',
    fullDescription:
      'Paket fondasi website korporat modular dari DaniPih Studio. Menggunakan pemisahan komponen yang bersih, dukungan aksesibilitas keyboard penuh, transisi ramah prefers-reduced-motion, serta siap deploy statis maupun terintegrasi dengan katalog dinamis.\n\nCocok untuk agensi, studio produk independen, dan tim teknologi yang mengutamakan kecepatan muat serta struktur rapi.',
    logoUrl: '/assets/aistudio/05-emblem_9ca78ec1.png',
    coverUrl: '/src/assets/images/portfolio_corporate_web_1796894607033.jpg',
    galleryUrls: [
      '/src/assets/images/portfolio_corporate_web_1796894607033.jpg',
      '/src/assets/images/hero_abstract_geometry_1796894909989.jpg',
    ],
    videoUrl: '',
    websiteUrl: 'https://github.com/daniProject1/DaniPih-Studio-Portofolio-',
    demoUrl: '',
    documentationUrl: '',
    downloadUrl: '',
    status: 'published',
    featured: true,
    displayOrder: 2,
  },
  {
    id: 'prod-human-led-ai-playbook',
    name: 'Human-Led AI Review Playbook',
    slug: 'human-led-ai-review-playbook',
    categoryId: 'cat-ai-workflow',
    categoryName: 'Kerangka Prompt & AI',
    shortDescription:
      'Kerangka kerja prompt terstruktur dan daftar periksa tinjauan manusia untuk produksi desain dan kode yang konsisten.',
    fullDescription:
      'Playbook metodologi internal DaniPih Studio yang merangkum pola penyusunan prompt spesifikasi, verifikasi keamanan dasar, serta tahapan audit kualitas berbasis bukti.\n\nDibuat untuk memastikan pemanfaatan AI selalu berada di bawah kendali keputusan manusia dengan standar kualitas yang terukur.',
    logoUrl: '/assets/aistudio/04-monogram-d_224474c7.png',
    coverUrl: '/src/assets/images/portfolio_ai_workflow_1796894631042.jpg',
    galleryUrls: [
      '/src/assets/images/portfolio_ai_workflow_1796894631042.jpg',
      '/src/assets/images/portfolio_brand_identity_1796894652092.jpg',
    ],
    videoUrl: '',
    websiteUrl: '',
    demoUrl: '',
    documentationUrl: 'https://github.com/daniProject1/DaniPih-Studio-Portofolio-/tree/main/documentation',
    downloadUrl: '',
    status: 'published',
    featured: false,
    displayOrder: 3,
  },
];
