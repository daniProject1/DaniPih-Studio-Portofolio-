# DaniPih Studio — Website Resmi Profil Perusahaan

**Dipimpin manusia. Didukung AI. Dibangun untuk masa depan.**

Website profil perusahaan satu halaman bergaya **Dark Premium / Modern Corporate** berbahasa Indonesia yang dibangun 100% frontend menggunakan React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Motion, Lenis Smooth Scroll, dan Vite.

## Fitur Utama

- **Murni Frontend & Siap Deploy Statis**: Tanpa backend, tanpa database, tanpa login/transaksi, dan tanpa memerlukan environment variable rahasia saat deploy di Vercel.
- **Animasi Modern & Ramah Aksesibilitas**:
  - **GSAP + ScrollTrigger** (`SplitHeading`): Judul utama dan setiap judul bagian muncul per kata saat di-scroll.
  - **Motion** (`MotionCard`, `Reveal`, Modal): Animasi masuk kartu dan efek hover halus.
  - **Lenis Smooth Scroll** (`useLenisSmoothScroll`): Guliran halaman lembut yang tersinkronisasi dengan `gsap.ticker` dan `ScrollTrigger`, otomatis berhenti saat modal terbuka dan menghormati `prefers-reduced-motion`.
- **Kontak Langsung Resmi**:
  - WhatsApp: `+62 831-3365-0323` (`https://wa.me/6283133650323`)
  - Email: `daniproject110@gmail.com`
  - Terpusat di `src/data/contact.ts`.

## Panduan Hosting di GitHub & Vercel

### 1. Upload Proyek ke GitHub

Unduh/ekspor proyek ini ke komputer Anda (atau gunakan tombol **Push to GitHub** di AI Studio), lalu jalankan di folder proyek bila lewat terminal:

```bash
git init
git add .
git commit -m "Initial commit: DaniPih Studio website"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/danipih-studio.git
git push -u origin main
```

### 2. Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com) lalu masuk menggunakan akun GitHub Anda.
2. Klik **Add New... → Project**, lalu pilih repositori `danipih-studio`.
3. Vercel akan otomatis membaca `vercel.json` dengan pengaturan:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Tidak perlu menambahkan Environment Variables apa pun karena proyek ini 100% frontend statis.
5. Klik **Deploy**. Setelah selesai, setiap `git push` ke branch `main` akan otomatis memperbarui website Anda di Vercel.

## Perintah Pengembangan Lokal

```bash
npm install
npm run dev
npm run lint
npm run build
npx --yes tsx --test src/utils/portfolioFilter.test.ts src/utils/contactFormatter.test.ts
```
