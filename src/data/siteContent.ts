export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PhilosophyItem {
  number: string;
  title: string;
  description: string;
}

export interface WhyItem {
  number: string;
  title: string;
  summary: string;
  practice: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'Tentang', href: '#about' },
  { id: 'services', label: 'Layanan', href: '#services' },
  { id: 'products', label: 'Produk', href: '#products' },
  { id: 'portfolio', label: 'Portofolio', href: '#portfolio' },
  { id: 'process', label: 'Proses', href: '#process' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const BRAND_INFO = {
  name: 'DaniPih Studio',
  category: 'Agensi Digital & Studio Produk Berbasis AI',
  tagline: 'Dipimpin manusia. Didukung AI. Dibangun untuk masa depan.',
  heroHeadline: 'Kami Membangun Pengalaman Digital.',
  heroDescription:
    'DaniPih Studio adalah agensi digital dan studio produk yang berfokus pada solusi modern, desain yang terstruktur, dan teknologi yang andal.',
  copyrightYear: 2026,
  logos: {
    darkPrimary: '/assets/aistudio/07-versi-gelap_3b5f9811.png',
    appIcon: '/assets/aistudio/01-ikon-app_9dbc48f5.png',
    lightPrimary: '/assets/aistudio/00-logo-utama_2be03876.png',
    stacked: '/assets/aistudio/02-bertumpuk_d4fa4b35.png',
    oneLine: '/assets/aistudio/03-satu-baris_b452a6f2.png',
    monogramD: '/assets/aistudio/04-monogram-d_224474c7.png',
    emblem: '/assets/aistudio/05-emblem_9ca78ec1.png',
    outline: '/assets/aistudio/06-outline_a12ce6aa.png',
    stamp: '/assets/aistudio/08-stempel_2a2c3d9c.png',
    minimal: '/assets/aistudio/09-minimal_7af4fef0.png',
    colorAccent: '/assets/aistudio/10-aksen-warna_8bc9f5bb.png',
  },
};

export const ABOUT_CONTENT = {
  eyebrow: 'Tentang DaniPih Studio',
  heading: 'Pertimbangan manusia yang disiplin dipadukan dengan alur kerja AI modern.',
  overview:
    'DaniPih Studio beroperasi sebagai agensi digital dan studio produk independen. Kami merancang website, antarmuka pengguna, sistem identitas visual, serta alur kerja AI terapan agar tetap jernih, mudah dikelola, dan bernilai jangka panjang setelah diluncurkan.',
  approachTitle: 'Dipimpin manusia. Didukung AI.',
  approachBody:
    'Kecerdasan buatan mempercepat eksplorasi, pembuatan prototipe, dan iterasi teknis—bukan menggantikan tanggung jawab. Setiap keputusan arsitektur, hierarki visual, batas keamanan, dan hasil akhir selalu ditinjau dan dipertanggungjawabkan langsung oleh manusia.',
  vision: {
    label: 'Visi',
    statement:
      'Menjadi standar tepercaya bagi studio digital independen tempat desain yang matang, rekayasa yang andal, dan pemanfaatan AI yang bertanggung jawab melahirkan produk digital bernilai jangka panjang.',
  },
  mission: {
    label: 'Misi',
    statement:
      'Menghadirkan pengalaman digital yang jernih dan sistem produk yang praktis dengan berlandaskan bukti nyata, kesederhanaan fungsional, serta manfaat terukur bagi setiap mitra.',
  },
};

export const BRAND_PHILOSOPHY: PhilosophyItem[] = [
  {
    number: '01',
    title: 'Akuntabilitas manusia',
    description:
      'Manusia memimpin setiap strategi, keputusan kreatif, dan persetujuan kualitas. Alat membantu eksekusi; manusia bertanggung jawab atas hasilnya.',
  },
  {
    number: '02',
    title: 'Bukti di atas klaim',
    description:
      'Kami memisahkan secara tegas karya yang selesai dari eksperimen dan konsep, serta menyusun rekomendasi desain berdasarkan realitas penggunaan.',
  },
  {
    number: '03',
    title: 'Keamanan sejak awal',
    description:
      'Arsitektur yang bersih, permukaan risiko yang minim, dan penanganan data yang cermat dirancang sejak tahap perencanaan paling awal.',
  },
  {
    number: '04',
    title: 'Pembelajaran berkelanjutan',
    description:
      'Standar web dan kemampuan AI berkembang cepat. Kami menguji metode baru secara internal sebelum merekomendasikannya untuk produksi.',
  },
  {
    number: '05',
    title: 'Kesederhanaan yang praktis',
    description:
      'Setiap komponen memiliki fungsi yang jelas. Kami memangkas kerumitan yang tidak perlu agar antarmuka cepat dimuat dan nyaman dibaca.',
  },
  {
    number: '06',
    title: 'Nilai nyata bagi pelanggan',
    description:
      'Estetika hadir untuk melayani kejelasan dan tujuan bisnis. Setiap lingkup pekerjaan disusun demi manfaat konkret bagi pengguna dan pemangku kepentingan.',
  },
];

export const WHY_DANIPIH: WhyItem[] = [
  {
    number: '01',
    title: 'Keputusan dipimpin manusia',
    summary:
      'Arah senior menjaga arsitektur, selera visual, dan kompromi produk sejak diskusi awal hingga serah terima akhir.',
    practice: 'Peninjauan langsung oleh founder dan spesialis di setiap tahap.',
  },
  {
    number: '02',
    title: 'Produktivitas didukung AI',
    summary:
      'Alur kerja AI terstruktur mempercepat sintesis riset, prototipe awal, dan pengujian berulang tanpa mengorbankan ketelitian.',
    practice: 'Siklus iterasi lebih ringkas untuk ruang penyempurnaan lebih dalam.',
  },
  {
    number: '03',
    title: 'Solusi yang praktis',
    summary:
      'Kami membangun apa yang benar-benar menjawab masalah—memilih arsitektur ramping yang mudah dirawat dibandingkan tumpukan teknologi berlebihan.',
    practice: 'Batasan teknis transparan dan dokumentasi serah terima yang rapi.',
  },
  {
    number: '04',
    title: 'Pengiriman berfokus kualitas',
    summary:
      'Setiap antarmuka diuji pada tampilan desktop, tablet, dan seluler untuk kontras, akses keyboard, serta kestabilan tata letak.',
    practice: 'Audit QA terstruktur sebelum website dinyatakan siap rilis.',
  },
  {
    number: '05',
    title: 'Kesadaran keamanan',
    summary:
      'Frontend yang menghormati privasi, dependensi minimal, dan kebersihan kode menjadi standar bawaan di setiap proyek.',
    practice: 'Tanpa pelacak pihak ketiga yang tidak perlu atau skrip membebani.',
  },
  {
    number: '06',
    title: 'Perbaikan berkelanjutan',
    summary:
      'Sistem desain modular dan fondasi komponen yang terpisah memudahkan pengembangan lanjutan seiring pertumbuhan organisasi Anda.',
    practice: 'Dirancang untuk kejelasan jangka panjang, bukan sekali pakai.',
  },
];
