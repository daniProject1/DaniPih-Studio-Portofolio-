export type ServiceDiagramType =
  | 'web-architecture'
  | 'uiux-grid'
  | 'brand-geometry'
  | 'ai-pipeline'
  | 'digital-product';

export type ServiceGroupId =
  | 'digital-experience'
  | 'brand-visual-design'
  | 'ai-digital-solutions';

export interface ServiceGroupMeta {
  id: ServiceGroupId;
  code: string;
  title: string;
  subtitle: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  groupId: ServiceGroupId;
  title: string;
  shortDescription: string;
  detailedOverview: string;
  deliverables: string[];
  idealFor: string;
  diagramType: ServiceDiagramType;
  featured?: boolean;
}

export const SERVICE_GROUPS: ServiceGroupMeta[] = [
  {
    id: 'digital-experience',
    code: 'A',
    title: 'Digital Experience',
    subtitle: 'Arsitektur web modern dan sistem antarmuka pengguna yang terstruktur.',
  },
  {
    id: 'brand-visual-design',
    code: 'B',
    title: 'Brand & Visual Design',
    subtitle: 'Identitas visual konsisten yang menegaskan otoritas merek.',
  },
  {
    id: 'ai-digital-solutions',
    code: 'C',
    title: 'AI & Digital Solutions',
    subtitle: 'Alur kerja AI terarah dan pengembangan produk digital yang praktis.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    groupId: 'digital-experience',
    title: 'Pengembangan Website',
    shortDescription:
      'Website perusahaan dan halaman profil produk yang cepat, responsif, dan dibangun dengan HTML semantik serta arsitektur frontend modern.',
    detailedOverview:
      'Kami merancang dan membangun website siap produksi yang mengomunikasikan kredibilitas serta tampil rapi di semua ukuran layar. Fokus kami mencakup struktur semantik, kedisiplinan grid responsif, dan kesiapan deploy statis.',
    deliverables: [
      'Tata letak responsif penuh (seluler, tablet, dan desktop)',
      'Arsitektur komponen React atau frontend statis yang modular',
      'Optimasi media, lazy loading, dan metadata SEO dasar',
      'Verifikasi aksesibilitas (navigasi keyboard & kontras WCAG AA)',
    ],
    idealFor: 'Profil perusahaan, peluncuran produk, dan situs korporat modern.',
    diagramType: 'web-architecture',
    featured: true,
  },
  {
    id: 'ui-ux-design',
    number: '02',
    groupId: 'digital-experience',
    title: 'Desain UI/UX',
    shortDescription:
      'Antarmuka pengguna yang terstruktur, wireframe, dan sistem desain terukur yang dirancang demi keterbacaan dan alur interaksi yang jelas.',
    detailedOverview:
      'Proses desain kami selalu diawali arsitektur informasi dan alur pengguna nyata sebelum menyempurnakan tipografi, jarak visual, dan state interaktif ke dalam pustaka komponen yang konsisten.',
    deliverables: [
      'Arsitektur informasi & wireframe struktural',
      'Spesifikasi antarmuka monokrom berpresisi tinggi',
      'Token desain, skala tipografi, dan komponen UI yang dapat dipakai ulang',
      'Prototipe interaktif untuk validasi bersama pemangku kepentingan',
    ],
    idealFor: 'Aplikasi web, antarmuka SaaS, dan perancangan ulang layanan digital.',
    diagramType: 'uiux-grid',
    featured: true,
  },
  {
    id: 'branding-graphic-design',
    number: '03',
    groupId: 'brand-visual-design',
    title: 'Branding & Desain Grafis',
    shortDescription:
      'Identitas visual yang konsisten, sistem penggunaan logo, dan aset grafis editorial agar merek mudah dikenali di media digital maupun cetak.',
    detailedOverview:
      'Kami membangun sistem identitas monokromatik dan korporat modern—menetapkan proporsi simbol, variasi latar, aturan tipografi, serta panduan praktis agar tim dapat menerapkannya secara konsisten.',
    deliverables: [
      'Sistem identitas visual & variasi lockup logo resmi',
      'Panduan tipografi, token warna, dan tata letak merek',
      'Materi presentasi perusahaan dan kolateral merek digital',
      'Templat grafis editorial yang konsisten',
    ],
    idealFor: 'Founder, studio modern, dan perusahaan yang membangun otoritas visual.',
    diagramType: 'brand-geometry',
  },
  {
    id: 'ai-prompt-engineering',
    number: '04',
    groupId: 'ai-digital-solutions',
    title: 'AI & Rekayasa Prompt',
    shortDescription:
      'Arsitektur prompt terstruktur, alur kerja AI dengan kendali manusia, dan cetak biru otomatisasi praktis demi keandalan hasil.',
    detailedOverview:
      'Kami membantu tim melampaui penggunaan prompt acak dengan menyusun sistem prompt yang dapat diulang, standar dokumentasi, serta alur kerja kreatif dan operasional berbasis AI yang aman.',
    deliverables: [
      'System prompt terstruktur dan pustaka prompt siap pakai ulang',
      'Daftar periksa peninjauan dan evaluasi human-in-the-loop',
      'Spesifikasi alur kerja konten, desain, dan rekayasa berbantuan AI',
      'Panduan kerja praktis dengan fokus akurasi dan keamanan',
    ],
    idealFor: 'Tim yang mengadopsi AI secara terukur ke dalam riset, penulisan, dan produk.',
    diagramType: 'ai-pipeline',
  },
  {
    id: 'digital-products',
    number: '05',
    groupId: 'ai-digital-solutions',
    title: 'Produk Digital',
    shortDescription:
      'Perangkat lunak fokus, produk mikro frontend, templat desain, dan utilitas web interaktif yang dirancang dari konsep hingga rilis.',
    detailedOverview:
      'Sebagai studio produk, kami membawa gagasan dari validasi awal dan arsitektur antarmuka hingga implementasi frontend yang rapi—mengutamakan kegunaan nyata sehari-hari dan kode yang mudah dirawat.',
    deliverables: [
      'Perumusan ruang lingkup produk dan cetak biru MVP ramping',
      'Arsitektur aplikasi frontend dan pengelolaan state antarmuka',
      'Kit desain siap pakai ulang, dokumentasi, dan paket rilis',
      'Pengujian QA terstruktur sebelum publikasi',
    ],
    idealFor: 'Alat web mandiri, templat studio, dan utilitas digital terfokus.',
    diagramType: 'digital-product',
  },
];
