# DANIPIH STUDIO --- UI/UX VISUAL ENHANCEMENT & INTERACTIVE EXPERIENCE

## MASTER PROMPT --- FILE 01

### 1. PERAN DAN MISI

Bertindaklah sebagai Senior UI/UX Designer, Creative Director, Senior
Frontend Engineer, Motion Designer, Design System Architect, serta
Accessibility & Performance Specialist.

Tingkatkan website DaniPih Studio berdasarkan repository yang sudah ada.
Hasil harus premium, khas, modern, interaktif, profesional, responsif,
dan konsisten dengan identitas brand.

### 2. TUJUAN

1.  Tingkatkan kualitas visual tanpa menghilangkan identitas website.
2.  Hilangkan kesan monoton dan template generik.
3.  Buat scroll dan perpindahan section terasa hidup dan terarah.
4.  Kurangi dominasi teks dengan memperkuat visual, diagram, mockup, dan
    preview karya.
5.  Tingkatkan kemudahan menemukan layanan dan portofolio.
6.  Sediakan Dark Mode dan Light Mode yang dapat ditoggle.
7.  Jaga performa, aksesibilitas, dan responsivitas.

### 3. ATURAN WAJIB: JANGAN MERUSAK PROJECT

Sebelum mengubah kode: - Audit struktur project dan baca `AGENTS.md`
serta dokumentasi. - Periksa `package.json`, konfigurasi build, routing,
komponen, data, stylesheet, dan aset. - Identifikasi fitur yang sudah
berjalan, dependensi, dan risiko perubahan. - Buat ringkasan baseline
serta rencana perubahan. - Pertahankan framework, library, dan pola
arsitektur aktual kecuali ada alasan kuat dan persetujuan.

Dilarang: - Memulai ulang project dari nol. - Mengganti stack tanpa
alasan dan persetujuan. - Menghapus fitur, konten, section, modal, atau
komponen yang masih digunakan. - Mengubah urutan/struktur utama section
tanpa persetujuan. - Mengganti aset brand dengan placeholder tanpa
penjelasan. - Mengklaim mockup fiktif sebagai karya klien. - Menambahkan
dependensi untuk efek dekoratif sederhana. - Push, merge, atau deploy
tanpa persetujuan.

Jika prompt bertentangan dengan repository, prioritaskan menjaga fitur
yang berjalan dan dokumentasikan konflik sebelum mengambil keputusan.

### 4. KONTEKS TEKNOLOGI UNTUK DIVERIFIKASI

Konteks yang pernah diidentifikasi: - React 19, TypeScript, Vite 8,
Tailwind CSS v4. - GSAP, ScrollTrigger, Motion, Lenis, lucide-react. -
Komponen: `MotionCard`, `Reveal`, `SplitHeading`, `BrandLogo`,
`ResilientImage`, `ServiceDiagram`, `ServiceModal`, `PortfolioModal`,
`useLenisSmoothScroll`. - Lima layanan: Pengembangan Website; Desain
UI/UX; Branding & Desain Grafis; AI & Rekayasa Prompt; Produk Digital. -
Data tujuh tahap proses pernah diidentifikasi di `src/data/process.ts`.

Semua nama teknologi, file, dan komponen di atas adalah petunjuk audit.
Verifikasi pada repository aktual. Pertahankan seluruh tujuh tahap
proses dari data asli. Jangan menghapus plugin
`copy-unbundled-src-assets` di `vite.config.ts` jika masih diperlukan
untuk jalur aset atau build.

### 5. ART DIRECTION

Konsep: **DaniPih Studio --- Interactive Monochrome Digital
Experience**.

Karakter: premium, editorial, modern corporate, minimal tetapi tidak
kosong, monokrom, visual-first, whitespace terencana, tipografi kuat,
dan interaksi bermakna.

Hindari: - Layout SaaS generik dan kartu seragam berulang. - Gradient,
glow, dan ornamen berlebihan. - Animasi yang mengganggu pembacaan. -
Teks panjang yang dapat disampaikan lebih efektif lewat visual. - Elemen
dekoratif tanpa fungsi.

Setiap section perlu ritme visual berbeda tetapi tetap berada dalam satu
design system.

### 6. PENINGKATAN PER SECTION

Pertahankan section dan urutan utama yang ada. Tingkatkan presentasi
berikut:

**Hero** - Headline kuat dengan hierarki jelas. - Komposisi visual yang
mencerminkan identitas brand. - Entrance animation halus. - Primary dan
secondary CTA jelas. - Jangan memenuhi hero dengan teks.

**About** - Pendekatan editorial. - Pecah teks panjang menjadi informasi
ringkas. - Gunakan tipografi, grid, visual, atau elemen brand. - Reveal
tidak boleh menghambat pembacaan.

**Services** - Pertahankan lima layanan. - Jangan membuat semua kartu
identik. - Gunakan variasi layout, visual preview, diagram, atau
interaksi relevan. - Pertahankan modal/detail layanan jika sudah ada.

**Portfolio** - Jadikan karya visual sebagai fokus. - Gunakan komposisi
gambar yang bervariasi secara terencana. - Tampilkan informasi proyek
secukupnya. - Optimalkan rasio dan loading gambar. - Jangan membuat
proyek fiktif seolah hasil klien.

**Process --- Interactive Process Journey** - Pertahankan tujuh tahap
dari data asli. - Tampilkan progres mengikuti posisi scroll. - Tahap
aktif memiliki penekanan visual. - Gunakan garis progres atau indikator
perjalanan. - Detail tahap tampil bertahap. - Gunakan visual pendukung
yang relevan. - Hindari animasi yang memaksa pengguna menunggu. -
Desktop dapat memakai komposisi horizontal/editorial bila sesuai. -
Mobile memakai susunan vertikal yang mudah diikuti. - Informasi tetap
dapat diakses ketika JavaScript atau motion tidak tersedia.

**Why / Value Proposition** - Gunakan diagram, visual comparison, atau
komposisi editorial bila sesuai. - Hindari paragraf pemasaran yang
mengulang. - Jangan membuat klaim statistik tanpa data.

**Contact dan Footer** - CTA jelas, tautan kontak tetap bekerja. -
Pertahankan tautan penting. - Hindari elemen yang tidak relevan atau
footer terlalu padat.

### 7. SCROLL DAN MOTION

-   Motion harus membantu orientasi, hierarki, atau pemahaman.
-   Gunakan library yang sudah tersedia bila cocok.
-   Jangan biarkan beberapa library mengendalikan elemen yang sama.
-   Hindari scroll hijacking.
-   Anchor navigation harus tetap bekerja.
-   Gunakan durasi/easing konsisten.
-   Hormati `prefers-reduced-motion`.
-   Sederhanakan efek pada perangkat berkemampuan rendah.
-   Hindari layout shift dan bersihkan listener/observer/animasi saat
    komponen dilepas.

### 8. DESIGN SYSTEM: DARK DAN LIGHT MODE

Dark Mode adalah default. Light Mode merupakan alternatif monokrom yang
dirancang dengan baik, bukan sekadar invert warna.

Token awal (sesuaikan setelah audit):

**Dark** - Canvas `#0B0B0B` - Surface `#151515` - Elevated `#222222` -
Primary text `#FFFFFF` - Secondary text `#B8B8B8` - Subtle text
`#949494` - Muted text `#777777` - Border `#292929`

**Light** - Canvas `#FFFFFF` - Surface `#F5F5F5` - Elevated `#EBEBEB` -
Primary text `#0B0B0B` - Secondary text `#444444` - Subtle text
`#666666` - Muted text `#777777` - Border `#E5E5E5`

Ketentuan: 1. Buat token terpusat melalui CSS variables atau sistem
sesuai project. 2. Komponen menggunakan token, bukan warna hardcoded
tersebar. 3. Sediakan toggle yang jelas dan mudah dijangkau. 4. Simpan
preferensi dengan `localStorage`. 5. Hindari flash tema yang salah saat
halaman dimuat. 6. Hormati preferensi sistem jika belum ada pilihan
tersimpan. 7. Perbarui `color-scheme`. 8. Pastikan kontras, border,
input, modal, gambar, dan focus state baik di kedua tema. 9. Uji semua
section dalam kedua tema. 10. Perbarui `AGENTS.md` bila aturan lama
melarang Light Mode. Dokumentasikan Dark sebagai default dan Light
sebagai tema yang didukung.

### 9. RESPONSIVE DESIGN

Uji pada 375, 430, 768, 1024, dan 1440 px. - Mobile-first, tanpa
horizontal overflow tak disengaja. - Navigasi nyaman di ponsel. - Tombol
mudah disentuh. - Gambar tidak terdistorsi. - Modal dapat di-scroll pada
layar pendek. - Hover memiliki alternatif touch. - Motion tidak
menghambat mobile.

### 10. ACCESSIBILITY DAN PERFORMANCE

Periksa semantic HTML, label, keyboard navigation, focus-visible,
kontras, alt text, ARIA seperlunya, reduced motion, lazy loading, ukuran
aset, console error, runtime issue, dan kebocoran event
listener/animasi.

### 11. TAHAP PENGERJAAN

**Fase 0 --- Audit:** baca dokumentasi, petakan
section/komponen/aset/dependensi/fitur, catat masalah dan risiko.

**Fase 1 --- Design System:** definisikan token warna, tipografi,
spacing, radius, border, shadow, motion; implementasikan kedua tema;
perbarui dokumentasi.

**Fase 2 --- Visual Enhancement:** tingkatkan hero, about, services,
portfolio, process, value proposition, contact, footer. Prioritaskan
process, portfolio, services, hero.

**Fase 3 --- Motion & Interaction:** implementasikan interaksi dan
Process Journey; pastikan reduced motion.

**Fase 4 --- Responsive & Accessibility:** uji breakpoint, keyboard,
focus, modal, touch, dan overflow.

**Fase 5 --- QA:** jalankan lint/build/test yang tersedia, perbaiki
regresi, uji semua section dan tema, dokumentasikan pekerjaan tersisa.

### 12. ACCEPTANCE CRITERIA

Pekerjaan selesai hanya jika: - Struktur utama dan fitur lama tetap
berfungsi. - Visual konsisten, khas, dan tidak generik. - Ritme visual
setiap section meningkat. - Process Journey interaktif dan usable di
mobile. - Visual memiliki peran lebih kuat. - Dark dan Light Mode
bekerja di seluruh halaman. - Preferensi tema tersimpan dan tidak
terjadi flash tema yang salah. - Tidak ada overflow utama pada
breakpoint yang ditentukan. - Reduced motion didukung. - Build/lint
tidak memiliki error yang diperkenalkan perubahan. - Dokumentasi
diperbarui dan file yang berubah dijelaskan.

### 13. PELAPORAN DAN PERSETUJUAN

Sebelum perubahan besar, jelaskan rencana dan file terdampak. Setelah
setiap fase laporkan pekerjaan, file berubah, fitur dipertahankan, hasil
test, risiko, dan screenshot/preview jika tersedia.

Jangan mengarang hasil test. Jangan push, merge, atau deploy tanpa
persetujuan eksplisit.

**Mulai dari Fase 0. Jangan langsung mengubah seluruh project sebelum
audit selesai.**
