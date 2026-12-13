# AGENTS.md — DaniPih Studio Website Engineering Guide

## Project Overview

DaniPih Studio adalah website profil perusahaan & katalog produk digital berbahasa Indonesia (`lang="id"`) dengan panel admin privat untuk mengelola katalog produk secara dinamis.

## Verified Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animasi & Scroll**: GSAP + ScrollTrigger (split-word headings & Interactive Process Journey), Motion (card & modal transitions), Lenis (smooth scroll pada halaman publik, dinonaktifkan di `/admin*`)
- **Ikon**: `lucide-react`
- **Database, Autentikasi & Media**: Firebase Authentication (Google Sign-In khusus admin), Cloud Firestore (katalog produk, kategori, profil admin, log audit), Firebase Storage (unggah media tervalidasi)
- **Hosting Target**: GitHub + Vercel (SPA fallback rewrite di `vercel.json`)

## Design System & Brand Rules

1. **Dark Mode Default + Light Mode Support**:
   - Mode default adalah Dark (`#0B0B0B` / `#151515` / `#222222`), dengan Light Mode monokrom (`#FFFFFF` / `#F5F5F5` / `#EBEBEB`).
   - Persistensi tema menggunakan `localStorage` kunci `danipih-theme`, disinkronkan oleh script anti-flash di `index.html` dan hook `src/hooks/useTheme.ts`.
   - Tailwind v4 menggunakan `@custom-variant dark (&:where(.dark, .dark *));` dan token semantik (`bg-canvas`, `bg-surface`, `bg-elevated`, `text-ink`, `text-ink-secondary`, `border-hairline`).
2. **Logo Resmi**:
   - Gunakan aset resmi pada `public/assets/aistudio/` melalui `src/components/BrandLogo.tsx` (`07-versi-gelap` untuk Dark Mode, `00-logo-utama` untuk Light Mode). Jangan menggambar ulang atau mengubah proporsi logo.
3. **Privasi Kontak & Footer**:
   - Jangan menampilkan nomor WhatsApp maupun alamat email secara teks polos pada kartu kontak maupun footer.
   - Kartu WhatsApp hanya menampilkan logo WhatsApp + nama `"DaniPih Studio"`. Kartu Email hanya menampilkan ikon email + label `"Kirim Email"`. Footer hanya menampilkan logo resmi + `"DaniPih Studio"`.

## Build & Asset Preservation

- Jangan menghapus plugin `copy-unbundled-src-assets` maupun `resolve.dedupe` di `vite.config.ts` karena aset visual pada `/src/assets/images/` dan `/assets/aistudio/` bergantung padanya saat build produksi.
- Gunakan `npm run build` dan `npm run lint` serta unit test (`npx tsx --test src/utils/*.test.ts`) sebelum rilis.

## Security Boundaries

- Publik hanya boleh membaca produk dengan `status == "published"` dan kategori produk. Draft, arsip, profil admin, dan log audit dilindungi oleh `firestore.rules`.
- Pendaftaran akun publik tidak disediakan; hanya akun administrator terverifikasi yang dapat masuk ke `/admin`.
- Setiap perubahan `firestore.rules` wajib lolos `npx eslint firestore.rules` dan di-deploy sebelum rilis produksi.
