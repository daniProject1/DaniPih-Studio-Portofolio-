import type { ServiceDiagramType } from './services';

export type LottieAssetId =
  | 'service-website'
  | 'service-uiux'
  | 'service-branding'
  | 'service-ai-prompt'
  | 'service-digital-product'
  | 'about-human-ai'
  | 'process-flow'
  | 'why-precision';

export interface LottieAssetRecord {
  id: LottieAssetId;
  name: string;
  src: string;
  format: 'lottie-json';
  section: 'Services' | 'About' | 'Process' | 'Why DaniPih';
  serviceDiagramType?: ServiceDiagramType;
  license: string;
  source: string;
  description: string;
  speed: number;
  loop: boolean;
  autoplay: boolean;
  status: 'active';
}

export const LOTTIE_ASSETS: Record<LottieAssetId, LottieAssetRecord> = {
  'service-website': {
    id: 'service-website',
    name: 'Pengembangan Website — Arsitektur Browser Monokrom',
    src: '/assets/lottie/service-website.json',
    format: 'lottie-json',
    section: 'Services',
    serviceDiagramType: 'web-architecture',
    license: 'Original Asset — DaniPih Studio (Commercial Use Clear)',
    source: 'Local /public/assets/lottie/service-website.json',
    description:
      'Ilustrasi garis tipis monokrom jendela browser, blok tata letak, dan pemindaian arsitektur halaman web.',
    speed: 0.85,
    loop: true,
    autoplay: true,
    status: 'active',
  },
  'service-uiux': {
    id: 'service-uiux',
    name: 'Desain UI/UX — Grid Modular & Komponen Wireframe',
    src: '/assets/lottie/service-uiux.json',
    format: 'lottie-json',
    section: 'Services',
    serviceDiagramType: 'uiux-grid',
    license: 'Original Asset — DaniPih Studio (Commercial Use Clear)',
    source: 'Local /public/assets/lottie/service-uiux.json',
    description:
      'Ilustrasi grid Swiss enam kolom dengan kartu antarmuka modular yang bergerak halus.',
    speed: 0.85,
    loop: true,
    autoplay: true,
    status: 'active',
  },
  'service-branding': {
    id: 'service-branding',
    name: 'Branding & Desain Grafis — Konstruksi Geometri & Kompas',
    src: '/assets/lottie/service-branding.json',
    format: 'lottie-json',
    section: 'Services',
    serviceDiagramType: 'brand-geometry',
    license: 'Original Asset — DaniPih Studio (Commercial Use Clear)',
    source: 'Local /public/assets/lottie/service-branding.json',
    description:
      'Garis konstruksi kompas berputar halus dengan tarikan presisi simbol V monokrom.',
    speed: 0.78,
    loop: true,
    autoplay: true,
    status: 'active',
  },
  'service-ai-prompt': {
    id: 'service-ai-prompt',
    name: 'AI & Rekayasa Prompt — Alur Sinyal Pipeline Terstruktur',
    src: '/assets/lottie/service-ai-prompt.json',
    format: 'lottie-json',
    section: 'Services',
    serviceDiagramType: 'ai-pipeline',
    license: 'Original Asset — DaniPih Studio (Commercial Use Clear)',
    source: 'Local /public/assets/lottie/service-ai-prompt.json',
    description:
      'Simpul input, inti penalaran AI, dan keluaran terverifikasi dengan sinyal monokrom mengalir halus.',
    speed: 0.9,
    loop: true,
    autoplay: true,
    status: 'active',
  },
  'service-digital-product': {
    id: 'service-digital-product',
    name: 'Produk Digital — Lapisan Antarmuka & Modul Sistem',
    src: '/assets/lottie/service-digital-product.json',
    format: 'lottie-json',
    section: 'Services',
    serviceDiagramType: 'digital-product',
    license: 'Original Asset — DaniPih Studio (Commercial Use Clear)',
    source: 'Local /public/assets/lottie/service-digital-product.json',
    description:
      'Dua lapisan kartu produk digital monokrom yang bergerak ringan menampilkan struktur modular.',
    speed: 0.82,
    loop: true,
    autoplay: true,
    status: 'active',
  },
  'about-human-ai': {
    id: 'about-human-ai',
    name: 'Tentang DaniPih — Keseimbangan Manusia & Teknologi AI',
    src: '/assets/lottie/about-human-ai.json',
    format: 'lottie-json',
    section: 'About',
    license: 'Original Asset — DaniPih Studio (Commercial Use Clear)',
    source: 'Local /public/assets/lottie/about-human-ai.json',
    description:
      'Orbit geometris monokrom yang melambangkan kolaborasi keputusan manusia dan presisi sistem AI.',
    speed: 0.75,
    loop: true,
    autoplay: true,
    status: 'active',
  },
  'process-flow': {
    id: 'process-flow',
    name: 'Proses Kerja — Mikro-Animasi Alur 7 Tahap',
    src: '/assets/lottie/process-flow.json',
    format: 'lottie-json',
    section: 'Process',
    license: 'Original Asset — DaniPih Studio (Commercial Use Clear)',
    source: 'Local /public/assets/lottie/process-flow.json',
    description:
      'Mikro-animasi ringan tujuh titik tahapan yang terhubung garis progres monokrom.',
    speed: 0.85,
    loop: true,
    autoplay: true,
    status: 'active',
  },
  'why-precision': {
    id: 'why-precision',
    name: 'Mengapa DaniPih — Kalibrasi Presisi & Kualitas',
    src: '/assets/lottie/why-precision.json',
    format: 'lottie-json',
    section: 'Why DaniPih',
    license: 'Original Asset — DaniPih Studio (Commercial Use Clear)',
    source: 'Local /public/assets/lottie/why-precision.json',
    description:
      'Cincin kalibrasi geometris monokrom yang menggambarkan ketelitian standar kualitas dan keamanan.',
    speed: 0.75,
    loop: true,
    autoplay: true,
    status: 'active',
  },
};

export const LOTTIE_ASSET_LIST: LottieAssetRecord[] = Object.values(LOTTIE_ASSETS);

export const SERVICE_DIAGRAM_TO_LOTTIE_ID: Record<
  ServiceDiagramType,
  LottieAssetId
> = {
  'web-architecture': 'service-website',
  'uiux-grid': 'service-uiux',
  'brand-geometry': 'service-branding',
  'ai-pipeline': 'service-ai-prompt',
  'digital-product': 'service-digital-product',
};
