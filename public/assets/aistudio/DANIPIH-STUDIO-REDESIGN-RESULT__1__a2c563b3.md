# DaniPih Studio — Dokumen Hasil Redesain

> Dokumen acuan hasil implementasi redesign frontend DaniPih Studio.  
> Status dokumen: berdasarkan laporan implementasi dan source project hasil redesign.  
> Tujuan: mencatat keputusan desain, ruang lingkup perubahan, bagian yang dipertahankan, serta status verifikasi secara transparan.

---

## 1. Ringkasan proyek

Redesign diterapkan pada source project DaniPih Studio yang sudah ada. Proyek tidak dibuat ulang dari nol dan fitur yang sudah bekerja tidak boleh dihapus hanya demi perubahan visual.

Arah visual yang dipilih adalah **Monolithic Digital Studio**: identitas studio digital yang tegas, minimal, modern, berkarakter, dan berfokus pada tipografi. Pendekatan visual menggunakan tema gelap monokrom dengan hierarki konten yang jelas.

### Tujuan redesign

- Membuat tampilan website lebih konsisten dan profesional.
- Memperkuat identitas visual DaniPih Studio melalui sistem monokrom.
- Membuat hero lebih berorientasi pada tipografi dan pesan utama.
- Menyusun lima layanan ke dalam tiga kelompok visual tanpa menghilangkan layanan.
- Menjaga konten, alur, katalog, portofolio, modal, dan fungsi admin yang sudah tersedia.
- Menjaga proyek tetap menggunakan stack dan dependensi yang sudah ada.

## 2. Arah desain dan identitas

### Arah visual

- Nama arah desain: **Monolithic Digital Studio**.
- Tema: dark monochrome permanen.
- Karakter: minimal, editorial, tegas, modern, rapi, dan typography-led.
- Animasi: balanced motion; gerakan mendukung pemahaman konten, bukan menjadi pusat perhatian.
- Hero: headline dan CTA menjadi fokus utama. Visual pendamping tidak boleh mengalahkan headline.
- Logo: gunakan aset logo/V resmi yang sudah tersedia di proyek. Jangan menggambar ulang, mengubah proporsi, atau mengganti simbol resminya.

### Tagline resmi

> Dipimpin manusia. Didukung AI. Dibangun untuk masa depan.

Teks tagline harus dipertahankan persis seperti di atas.

### Headline hero

> Pengalaman digital yang dirancang dengan tujuan.

### Deskripsi hero

> Kami membantu bisnis membangun kehadiran digital melalui website, identitas visual, dan solusi kreatif yang dirancang dengan teknologi.

Jangan mengganti pesan inti ini tanpa persetujuan pemilik proyek.

## 3. Design system

### 3.1 Palet warna

Gunakan nilai warna berikut secara konsisten.

| Token | Nilai | Penggunaan |
|---|---|---|
| Canvas | `#0B0B0B` | Latar utama halaman |
| Surface | `#151515` | Permukaan section/kartu |
| Elevated | `#222222` | Permukaan bertingkat |
| Ink | `#FFFFFF` | Teks utama |
| Ink-secondary | `#B8B8B8` | Teks sekunder |
| Ink-subtle | `#949494` | Teks pendukung |
| Ink-muted | `#777777` | Teks muted yang penggunaannya terbatas |
| Hairline | `#292929` | Garis pembatas dan border |
| Main button hover | `#E5E5E5` | Hover tombol utama saja |

Aturan:
- Palet harus tetap monokrom: hitam, putih, dan abu-abu.
- Jangan menambahkan warna aksen baru.
- `#E5E5E5` hanya digunakan untuk hover tombol utama.
- Jangan menggunakan warna merah untuk status/error admin; gunakan token monokrom yang sesuai.
- Periksa kontras teks terhadap latar. Target aksesibilitas teks normal minimal 4.5:1.

### 3.2 Tipografi

- Heading: **Space Grotesk**.
- Body/UI: **Inter**.
- Utamakan hierarki ukuran, berat, lebar baris, dan spasi daripada dekorasi.
- Jangan menambahkan font baru atau dependensi font tanpa alasan dan persetujuan.

### 3.3 Layout dan bentuk

- Container utama: `max-w-[1200px] px-5 sm:px-8`.
- Spasi bawah section: `py-20 sm:py-24 lg:py-28`.
- Section dipisahkan dengan hairline/border halus.
- Radius yang diizinkan: `rounded-md` dan `rounded-lg`.
- Jangan menggunakan radius ekstrem/pill untuk kartu atau panel.
- Tidak menggunakan shadow.
- Jaga komposisi lapang, grid rapi, dan alignment konsisten.

### 3.4 Tombol utama

- Latar putih.
- Teks hitam.
- Tinggi minimum 48px.
- Radius `rounded-md`.
- Hover menggunakan `#E5E5E5`.
- Pastikan state focus keyboard terlihat jelas.

## 4. Struktur konten website

Bagian-bagian berikut harus tetap tersedia:

1. Hero
2. About
3. Services
4. Product Catalog
5. Portfolio
6. Process
7. Why DaniPih
8. FAQ
9. Contact
10. Footer

Jangan menghapus atau menggabungkan section tanpa persetujuan. Perubahan urutan hanya boleh dilakukan jika diminta dan tidak merusak alur informasi.

## 5. Layanan

Lima layanan asli harus tetap ada dan menggunakan nama berikut:

1. Pengembangan Website
2. Desain UI/UX
3. Branding & Desain Grafis
4. AI & Rekayasa Prompt
5. Produk Digital

Layanan dikelompokkan menjadi tiga bidang visual:

### A. Digital Experience
- Pengembangan Website
- Desain UI/UX

### B. Brand & Visual Design
- Branding & Desain Grafis

### C. AI & Digital Solutions
- AI & Rekayasa Prompt
- Produk Digital

Pengelompokan ini adalah pengaturan presentasi visual, bukan pengurangan jumlah layanan. Detail modal layanan dan jalur menuju Contact harus dipertahankan.

## 6. Portofolio dan kejujuran konten

- Pertahankan filter dan klasifikasi portofolio yang telah ada.
- Pertahankan label yang menjelaskan status karya, termasuk:
  - Eksperimen Internal
  - Konsep Demo
  - Konsep Desain Belum Dibangun
- Jangan menyajikan eksperimen atau konsep sebagai proyek klien yang sudah diluncurkan.
- Jangan membuat nama klien, testimoni, statistik, penghargaan, atau hasil bisnis yang tidak memiliki sumber.
- Jangan menggunakan foto stok manusia atau mockup dengan teks palsu.
- Jika informasi suatu karya tidak tersedia di source, jangan mengarangnya.

## 7. Proses kerja

Bagian Process yang memiliki tujuh tahap harus tetap dipertahankan. Jangan menggantinya dengan proses generik empat tahap hanya demi menyederhanakan layout. Perubahan visual boleh dilakukan selama urutan, isi, dan makna tujuh tahap tetap terjaga.

## 8. Prinsip Why DaniPih

Narasi diferensiasi yang menjadi dasar bagian ini:

- Human-led decisions: keputusan dan arah kreatif dipimpin manusia.
- AI-assisted workflow: AI digunakan sebagai pendukung proses kerja.
- Purpose-driven design: solusi dirancang dengan tujuan yang jelas.

Jangan membuat klaim otomatisasi atau kemampuan AI yang tidak benar-benar tersedia.

## 9. Kontak dan batasan backend

Website ini menggunakan pendekatan frontend-only untuk brief/contact flow. Formulir ringkasan proyek membantu pengguna menyusun pesan, lalu pengguna memilih tindakan eksternal seperti WhatsApp atau email.

Ketentuan:
- Jangan menambahkan backend, database, sistem pembayaran, atau pengiriman formulir server-side.
- Jangan mengklaim pesan terkirim otomatis.
- Pertahankan alur salin teks, email, dan WhatsApp sesuai implementasi yang ada.
- Nomor WhatsApp cadangan yang telah dipertahankan pada konfigurasi proyek adalah `6285177163805` (+62 851-7716-3805).
- Jangan menggantinya dengan nomor pribadi utama.
- Email kontak yang sebelumnya ditetapkan pemilik proyek: `daniproject110@gmail.com`. Sebelum mengubah konfigurasi, periksa nilai aktual di source dan jangan menimpa konfigurasi yang sudah benar.

## 10. Animasi dan interaksi

Prinsip motion:
- Animasi masuk menggunakan opacity dan pergeseran vertikal sekitar 20–28px.
- Durasi acuan: 0.46–0.48 detik.
- Easing acuan: `[0.16, 1, 0.3, 1]`.
- Stagger acuan: 0.06 detik.
- Gerakan seimbang dan tidak berlebihan.
- Hormati `prefers-reduced-motion`.
- Jangan menambahkan animasi dekoratif yang mengganggu keterbacaan atau interaksi.

Interaksi yang harus tetap diuji:
- Navigasi.
- Modal/detail layanan.
- Filter dan modal portofolio.
- Katalog produk.
- Formulir ringkasan proyek.
- Tombol salin.
- Tautan email dan WhatsApp.
- Akses panel admin dan fitur yang sudah tersedia.

## 11. Aksesibilitas dan responsivitas

Target pemeriksaan:
- Lebar viewport 375px, 768px, 1024px, dan 1440px.
- Tidak ada horizontal overflow.
- Target sentuh minimal 44px.
- Focus state keyboard terlihat.
- Kontras teks normal minimal 4.5:1.
- Elemen dekoratif diberi `aria-hidden` jika sesuai.
- Form control memiliki label yang jelas.
- Animasi menghormati reduced motion.
- Layout tidak bergantung pada hover saja untuk menyampaikan informasi penting.

## 12. Teknologi dan batas perubahan

Stack proyek yang dipertahankan:
- React
- TypeScript
- Vite
- Tailwind CSS v4
- GSAP
- Motion
- Lenis
- lucide-react

Aturan engineering:
- Jangan mengganti framework atau membangun ulang proyek.
- Jangan menambahkan dependency baru.
- Jangan mengubah konfigurasi package/build tanpa alasan teknis yang terverifikasi.
- Konten layanan dan kontak dikelola melalui data/config yang sudah ada, bukan ditanam berulang kali dalam komponen.
- Pertahankan fitur katalog, modal, dan admin.
- Periksa implementasi aktual sebelum mengubah file.

## 13. Ringkasan perubahan yang sudah diterapkan

Berdasarkan laporan implementasi:

- Tema gelap monokrom dibuat permanen.
- Toggle tema di situs publik dan panel admin dihapus.
- Token warna, tipografi, radius, border, dan utility visual diselaraskan.
- Utility shadow pada komponen dihapus.
- Hero didesain ulang menjadi typography-led menggunakan aset logo resmi.
- Lima layanan dikelompokkan ke tiga kelompok visual.
- Bagian About, katalog produk, portofolio, tujuh tahap proses, Why DaniPih, FAQ, Contact, Footer, dan modal dipertahankan.
- Filter dan label klasifikasi portofolio dipertahankan.
- Nomor WhatsApp cadangan pada `src/data/contact.ts` dipertahankan.
- Panduan engineering dan design guidelines diperbarui.
- Dependensi dan konfigurasi proyek tidak ditambah atau diganti.

### File yang dilaporkan berubah

- `index.html`
- `src/App.tsx`
- `src/index.css`
- `src/hooks/useTheme.ts`
- `src/components/Navbar.tsx`
- `src/components/BrandLogo.tsx`
- `src/components/Reveal.tsx`
- `src/components/MotionCard.tsx`
- `src/components/SplitHeading.tsx`
- `src/components/ServiceDiagram.tsx`
- `src/admin/AdminLoginView.tsx`
- `src/admin/AdminDashboardPage.tsx`
- `src/admin/components/AdminSystemViews.tsx`
- `src/sections/HeroSection.tsx`
- `src/sections/ServicesSection.tsx`
- `src/sections/AboutSection.tsx`
- `src/sections/PortfolioSection.tsx`
- `src/sections/ProcessSection.tsx`
- `src/sections/ContactSection.tsx`
- `src/sections/ProductCatalogSection.tsx`
- `src/components/PortfolioModal.tsx`
- `src/data/siteContent.ts`
- `src/data/services.ts`
- `AGENTS.md`
- `documentation/design-guidelines.md`
- `documentation/01-DANIPIH-STUDIO-UI-UX.md`

Catatan: daftar ini mengikuti laporan implementasi. Jika source project berubah setelah laporan dibuat, lakukan audit ulang sebelum menganggap daftar ini sebagai kondisi terbaru.

## 14. Status verifikasi

### Yang sudah diverifikasi di lingkungan implementasi

- Transpilasi sintaks TypeScript/TSX terhadap 55 file selesai tanpa diagnostic sintaks.

### Yang belum berhasil diverifikasi

- `npm run lint` belum selesai karena dependensi proyek belum terpasang dan `vite/client` tidak ditemukan.
- Instalasi dependensi melalui npm mencapai batas waktu lingkungan.
- Unit test Node langsung tidak berjalan karena import TypeScript project membutuhkan runner/loader yang sesuai (`tsx`).
- Build produksi belum dapat diverifikasi.
- Pemeriksaan visual browser pada seluruh ukuran viewport belum dapat diklaim selesai.

**Kesimpulan:** implementasi perubahan source telah dilakukan, tetapi proyek belum boleh dinyatakan lolos lint, unit test, build produksi, atau QA visual sampai pemeriksaan tersebut benar-benar dijalankan.

## 15. Checklist sebelum rilis/merge

- [ ] Jalankan `npm install`.
- [ ] Jalankan `npm run lint`.
- [ ] Jalankan `npm run build`.
- [ ] Jalankan unit test dengan runner yang benar-benar dikonfigurasi di project.
- [ ] Jalankan `npm run dev` dan periksa browser.
- [ ] Periksa viewport 375px, 768px, 1024px, 1440px.
- [ ] Pastikan tidak ada horizontal overflow.
- [ ] Pastikan tidak ada light mode atau theme toggle.
- [ ] Periksa kontras teks dan keterbacaan placeholder/label kecil.
- [ ] Uji keyboard focus dan target sentuh.
- [ ] Uji reduced motion.
- [ ] Uji seluruh modal dan filter portofolio.
- [ ] Pastikan label status karya tetap akurat.
- [ ] Uji brief builder, copy, email, dan WhatsApp cadangan.
- [ ] Uji katalog produk.
- [ ] Uji akses dan fitur admin yang sudah ada.

---

## 16. Aturan perubahan di masa mendatang

Setiap pekerjaan lanjutan harus:
1. Membaca source project dan dokumen ini terlebih dahulu.
2. Membedakan fakta implementasi, asumsi, dan pekerjaan yang belum selesai.
3. Mempertahankan keputusan desain yang sudah disepakati.
4. Tidak menghapus fitur yang ada tanpa alasan dan persetujuan.
5. Tidak menambahkan klaim, konten, atau fitur palsu.
6. Melaporkan file yang diubah dan alasan perubahan.
7. Menjalankan pemeriksaan yang tersedia dan menyebutkan hasilnya secara jujur.
