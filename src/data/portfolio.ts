export type PortfolioCategory = 'Semua' | 'Website' | 'UI/UX' | 'Branding' | 'Konsep AI';

export type ProjectClassification =
  | 'Proyek Selesai'
  | 'Eksperimen Internal'
  | 'Konsep Demo'
  | 'Konsep Desain Belum Dibangun';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'Semua'>;
  classification: ProjectClassification;
  year: string;
  summary: string;
  objective: string;
  approach: string;
  deliverables: string[];
  imageUrl: string;
  imageAlt: string;
  imageStyle?: 'cover' | 'logo-plate';
  scopeNote: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Semua',
  'Website',
  'UI/UX',
  'Branding',
  'Konsep AI',
];

export const CLASSIFICATION_GUIDE: {
  label: ProjectClassification;
  meaning: string;
}[] = [
  {
    label: 'Proyek Selesai',
    meaning: 'Karya studio yang benar-benar telah dibangun dan digunakan secara aktif.',
  },
  {
    label: 'Eksperimen Internal',
    meaning: 'Prototipe R&D internal untuk menguji sistem, token, dan alur kerja.',
  },
  {
    label: 'Konsep Demo',
    meaning: 'Demonstrasi visual atau interaktif non-komersial untuk menunjukkan kapabilitas.',
  },
  {
    label: 'Konsep Desain Belum Dibangun',
    meaning: 'Studi desain struktural dan visual murni untuk eksplorasi kreatif.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'danipih-corporate-web',
    title: 'Website Resmi DaniPih Studio',
    category: 'Website',
    classification: 'Proyek Selesai',
    year: '2026',
    summary:
      'Situs profil perusahaan satu halaman bergaya dark-premium dengan React, arsitektur semantik, smooth scroll, dan kesiapan deploy statis.',
    objective:
      'Membangun rumah digital yang jernih dan transparan bagi DaniPih Studio untuk mengomunikasikan filosofi, layanan, dan alur kerja tanpa beban backend yang tidak perlu.',
    approach:
      'Menerapkan palet monokromatik terukur (#0B0B0B hingga #222222), hierarki Space Grotesk & Inter, integrasi logo resmi, serta verifikasi responsif di semua ukuran layar.',
    deliverables: [
      'Arsitektur korporat 8 bagian yang responsif penuh',
      'Filter portofolio sisi klien & panel inspeksi detail',
      'Animasi GSAP ScrollTrigger, Motion, dan Lenis yang ramah aksesibilitas',
      'Paket build produksi statis beserta dokumentasi QA',
    ],
    imageUrl: '/assets/aistudio/07-versi-gelap_3b5f9811.png',
    imageAlt: 'Logo resmi DaniPih Studio versi latar gelap untuk proyek website studio yang telah selesai',
    imageStyle: 'logo-plate',
    scopeNote: 'Platform web utama studio — selesai dibangun dan aktif.',
  },
  {
    id: 'danipih-brand-system',
    title: 'Sistem Identitas Visual DaniPih Studio',
    category: 'Branding',
    classification: 'Proyek Selesai',
    year: '2026',
    summary:
      'Sistem merek monokromatik lengkap mencakup lockup utama, varian latar gelap, ikon aplikasi, monogram, emblem melingkar, dan wordmark minimal.',
    objective:
      'Menciptakan simbol geometris dan tipografi multi-format yang tetap tajam dari ukuran favicon 16px hingga presentasi korporat layar penuh.',
    approach:
      'Menyatukan simbol chevron-centang berkarakter dengan tipografi geometris bersih ke dalam 11 variasi aset resmi untuk penggunaan gelap, terang, ringkas, dan stempel.',
    deliverables: [
      'Lockup horizontal utama, bertumpuk, dan satu baris',
      'Varian latar gelap resmi serta versi garis (outline)',
      'Ikon aplikasi persegi, emblem melingkar, dan monogram D',
      'Panduan proporsi dan integritas penggunaan logo resmi',
    ],
    imageUrl: '/assets/aistudio/05-emblem_9ca78ec1.png',
    imageAlt: 'Emblem melingkar resmi DaniPih Studio dari sistem identitas visual yang telah selesai',
    imageStyle: 'logo-plate',
    scopeNote: 'Sistem identitas resmi studio — selesai dan dipakai aktif.',
  },
  {
    id: 'obsidian-design-system-lab',
    title: 'Sistem Token UI Korporat Monokrom',
    category: 'UI/UX',
    classification: 'Eksperimen Internal',
    year: '2026',
    summary:
      'Riset internal studio yang mengeksplorasi tingkat elevasi latar gelap aksesibel, grid 12 kolom responsif, dan token kontras ketat untuk antarmuka bisnis.',
    objective:
      'Menguji spesifikasi komponen mode gelap yang konsisten memenuhi kontras WCAG AA tanpa bergantung pada warna aksen berlebihan atau bayangan berat.',
    approach:
      'Mendokumentasikan perbedaan kontras permukaan (#0B0B0B, #151515, #222222), garis tepi 1px (#292929), hierarki tombol, serta penyejajaran angka tabular.',
    deliverables: [
      'Spesifikasi elevasi permukaan gelap & garis pembatas halus',
      'Skala tipografi dan catatan kompensasi optis mode gelap',
      'Pola filter interaktif, dialog modal, dan validasi formulir',
      'Referensi grid modular untuk pengembangan web studio berikutnya',
    ],
    imageUrl: '/src/assets/images/portfolio_uiux_system_1796894579633.jpg',
    imageAlt: 'Tampilan atas kartu spesifikasi sistem desain UI gelap monokrom dan panduan grid',
    imageStyle: 'cover',
    scopeNote: 'Eksperimen riset UI/UX internal studio — bukan proyek klien.',
  },
  {
    id: 'strategic-reporting-web-demo',
    title: 'Arsitektur Portal Laporan Eksekutif',
    category: 'Website',
    classification: 'Konsep Demo',
    year: '2026',
    summary:
      'Konsep demonstrasi non-komersial yang mengeksplorasi penyajian ringkasan kuartalan dan data operasional dalam tata letak web grid Swiss yang tenang.',
    objective:
      'Menunjukkan bagaimana narasi data korporat tetap mudah dipindai dan berwibawa pada layar gelap tanpa penumpukan widget dasbor yang ramai.',
    approach:
      'Menyusun hierarki tipografi berbasis ritme kolom ketat, angka tabular berkontras tinggi, serta ruang kosong lapang di atas permukaan obsidian.',
    deliverables: [
      'Studi tata letak desktop konseptual',
      'Ritme grid modular untuk ringkasan eksekutif',
      'Eksplorasi hierarki monokromatik kontras tinggi',
    ],
    imageUrl: '/src/assets/images/portfolio_corporate_web_1796894607033.jpg',
    imageAlt: 'Monitor studio menampilkan konsep demo tata letak web korporat monokrom',
    imageStyle: 'cover',
    scopeNote: 'Konsep demo studio — tampilan sampel fiktif, bukan proyek klien.',
  },
  {
    id: 'structured-prompt-architecture',
    title: 'Kerangka Prompt & Peninjauan Terstruktur',
    category: 'Konsep AI',
    classification: 'Eksperimen Internal',
    year: '2026',
    summary:
      'Eksperimen metodologi internal yang mendefinisikan templat prompt terukur, daftar periksa verifikasi, dan gerbang tinjauan manusia untuk alur kerja frontend.',
    objective:
      'Mengurangi ambiguitas dan risiko kesalahan saat tim mengintegrasikan AI generatif ke dalam dokumentasi desain, struktur kode, dan pengujian QA.',
    approach:
      'Memetakan input prompt bertahap, blok batasan eksplisit, dan kriteria persetujuan manusia ke dalam buku panduan studio yang diuji secara internal.',
    deliverables: [
      'Pustaka templat spesifikasi prompt modular',
      'Daftar periksa QA human-in-the-loop',
      'Panduan penulisan instruksi berbasis batasan untuk tim studio',
    ],
    imageUrl: '/src/assets/images/portfolio_ai_workflow_1796894631042.jpg',
    imageAlt: 'Prisma kaca gelap dan blok obsidian tersusun geometris merepresentasikan alur kerja AI terstruktur',
    imageStyle: 'cover',
    scopeNote: 'Eksperimen alur kerja AI internal yang dikembangkan DaniPih Studio.',
  },
  {
    id: 'tactile-monochrome-stationery',
    title: 'Studi Alat Tulis Korporat Monokrom Gelap',
    category: 'Branding',
    classification: 'Konsep Desain Belum Dibangun',
    year: '2026',
    summary:
      'Konsep desain visual belum dibangun yang mengeksplorasi teknik deboss, kertas katun matte, dan kesederhanaan tipografi untuk materi cetak eksekutif.',
    objective:
      'Meneliti bagaimana bahasa desain digital monokromatik dapat diterjemahkan ke materi cetak fisik melalui tekstur, bayangan, dan pola geometris halus.',
    approach:
      'Menyusun rangkaian konsep alat tulis dengan tekstur basal gelap, motif chevron deboss, serta tipografi minimal murni sebagai studi eksplorasi kreatif.',
    deliverables: [
      'Arah tekstur dan permukaan cetak eksploratif',
      'Studi pola geometris blind-deboss',
      'Konsep kolateral korporat monokrom belum dibangun',
    ],
    imageUrl: '/src/assets/images/portfolio_brand_identity_1796894652092.jpg',
    imageAlt: 'Konsep desain belum dibangun berupa alat tulis korporat hitam bertekstur di atas batu gelap',
    imageStyle: 'cover',
    scopeNote: 'Konsep desain belum dibangun — karya eksplorasi, bukan merek klien.',
  },
];
