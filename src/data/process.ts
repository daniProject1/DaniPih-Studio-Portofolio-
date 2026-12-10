export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  humanFocus: string;
  output: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Penemuan (Discovery)',
    summary:
      'Menyelaraskan konteks bisnis, kebutuhan audiens, batasan merek, dan ruang lingkup secara eksplisit sebelum pekerjaan visual atau teknis dimulai.',
    humanFocus: 'Penyelarasan langsung bersama founder mengenai tujuan nyata dan batas proyek.',
    output: 'Brief proyek disepakati, daftar batasan, dan kriteria keberhasilan.',
  },
  {
    step: '02',
    title: 'Riset (Research)',
    summary:
      'Mengaudit aset merek yang tersedia, struktur konten, posisi kompetitif, dan kebutuhan teknis agar setiap keputusan berdiri di atas bukti.',
    humanFocus: 'Sintesis temuan secara kritis tanpa mengandalkan asumsi permukaan.',
    output: 'Audit aset, inventaris konten, dan temuan arsitektur utama.',
  },
  {
    step: '03',
    title: 'Perencanaan (Planning)',
    summary:
      'Menyusun hierarki bagian, tata letak responsif, arsitektur komponen, dan tahapan pengiriman agar eksekusi berjalan terukur.',
    humanFocus: 'Arsitektur informasi, kejelasan lingkup, dan mitigasi risiko awal.',
    output: 'Cetak biru wireframe struktural dan rencana eksekusi teknis.',
  },
  {
    step: '04',
    title: 'Desain (Design)',
    summary:
      'Menetapkan token visual, skala tipografi, ritme jarak, serta state komponen interaktif yang setia pada arah merek yang disetujui.',
    humanFocus: 'Selera visual, uji keterbacaan, dan penjagaan integritas logo.',
    output: 'Sistem desain disetujui, tata letak responsif, dan spesifikasi aset.',
  },
  {
    step: '05',
    title: 'Pengembangan (Development)',
    summary:
      'Menerjemahkan tata letak ke kode frontend modular yang bersih, semantik, aksesibel, dengan interaksi halus di browser.',
    humanFocus: 'Keterawatan kode, semantik HTML, dan rekayasa tanpa beban berlebih.',
    output: 'Kode sumber modular lengkap yang siap masuk tahap pengujian.',
  },
  {
    step: '06',
    title: 'Jaminan Kualitas (QA)',
    summary:
      'Menguji setiap tautan, interaksi, filter, fokus keyboard, rasio kontras, dan tampilan responsif pada desktop, tablet, serta seluler.',
    humanFocus: 'Inspeksi berbasis bukti—tidak pernah menyatakan selesai tanpa uji nyata.',
    output: 'Build terverifikasi bebas error konsol beserta laporan QA tertulis.',
  },
  {
    step: '07',
    title: 'Pengiriman (Delivery)',
    summary:
      'Menyiapkan paket produksi statis siap deploy lengkap dengan dokumentasi, panduan desain, dan instruksi publikasi yang jelas.',
    humanFocus: 'Serah terima rapi dan kejelasan operasional jangka panjang.',
    output: 'Build statis siap rilis, dokumentasi lengkap, dan serah terima kode.',
  },
];
