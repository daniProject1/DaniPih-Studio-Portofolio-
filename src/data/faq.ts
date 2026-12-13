export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-layanan-utama',
    number: '01',
    question: 'Layanan apa saja yang dikerjakan oleh DaniPih Studio?',
    answer:
      'Kami berfokus pada lima bidang utama: Pengembangan Website korporat & produk, Desain UI/UX & sistem desain, Branding & desain grafis, AI & Rekayasa Prompt terapan, serta pengembangan Produk Digital. Setiap ruang lingkup disesuaikan dengan kebutuhan bisnis Anda tanpa paket kaku.',
  },
  {
    id: 'faq-human-led-ai',
    number: '02',
    question: 'Apa maksud pendekatan "Dipimpin manusia. Didukung AI."?',
    answer:
      'AI kami gunakan untuk mempercepat riset awal, eksplorasi struktur, dan audit teknis berulang. Namun seluruh keputusan strategi, arah visual, arsitektur kode, standar keamanan, dan pengujian kualitas akhir tetap dipimpin dan dipertanggungjawabkan langsung oleh manusia.',
  },
  {
    id: 'faq-katalog-vs-kustom',
    number: '03',
    question: 'Apa perbedaan Katalog Produk Digital dengan proyek layanan kustom?',
    answer:
      'Katalog Produk Digital berisi kit desain, fondasi website, dan playbook yang sudah dirancang secara modular oleh DaniPih Studio. Sementara itu, proyek layanan kustom dibangun khusus dari tahap penemuan (discovery) hingga pengiriman agar sesuai dengan tujuan, identitas merek, dan alur kerja organisasi Anda.',
  },
  {
    id: 'faq-estimasi-waktu',
    number: '04',
    question: 'Berapa lama waktu pengerjaan satu proyek website atau desain?',
    answer:
      'Durasi pengerjaan bergantung pada kompleksitas ruang lingkup. Website profil perusahaan terstruktur umumnya membutuhkan 2–4 minggu melalui tujuh tahapan proses kami (Penemuan hingga Pengiriman), sedangkan sistem produk digital atau integrasi fitur dinamis disepakati jadwalnya secara transparan sejak tahap Perencanaan.',
  },
  {
    id: 'faq-standar-kualitas',
    number: '05',
    question: 'Bagaimana standar kualitas, responsivitas, dan keamanan yang diterapkan?',
    answer:
      'Setiap proyek wajib melewati tahap Jaminan Kualitas (QA) yang mencakup pengujian layar seluler, tablet, hingga desktop, kontras baca WCAG AA, navigasi keyboard, serta arsitektur frontend dan basis data dengan prinsip keamanan sejak awal (security by default).',
  },
  {
    id: 'faq-deployment-serah-terima',
    number: '06',
    question: 'Apakah website sudah siap di-hosting ke GitHub, Vercel, atau domain sendiri?',
    answer:
      'Ya. Pada tahap Pengiriman (Delivery), kami menyerahkan kode sumber yang rapi, dokumentasi teknis dan panduan penggunaan, serta konfigurasi yang siap dipublikasikan ke GitHub dan Vercel maupun infrastruktur pilihan Anda.',
  },
  {
    id: 'faq-mulai-konsultasi',
    number: '07',
    question: 'Bagaimana cara memulai diskusi atau meminta estimasi proyek?',
    answer:
      'Anda dapat langsung menghubungi kami melalui tombol WhatsApp atau Email pada bagian Kontak di bawah, atau menyusun ringkasan proyek singkat lewat formulir penyusun brief agar pesan langsung terformat rapi sebelum dikirim.',
  },
];
