# Panduan Deployment — GitHub & Vercel

## 1. Prasyarat Sebelum Deploy

1. Pastikan seluruh pengujian dan build lokal berjalan tanpa error:
   - `npm run lint`
   - `npm run build`
   - `npx tsx --test src/utils/portfolioFilter.test.ts src/utils/contactFormatter.test.ts src/utils/productValidation.test.ts`
2. Pastikan aturan Firestore telah lolos linting dan ter-deploy:
   - `npx eslint firestore.rules`
3. Tinjau kembali file `/firestore.rules` dan daftar domain resmi di Firebase Authentication -> **Settings -> Authorized domains** (tambahkan domain produksi Vercel Anda agar Google Sign-In berfungsi di domain produksi).

## 2. Konfigurasi Vercel

File `/vercel.json` sudah dikonfigurasi dengan:
- `framework`: `vite`
- `buildCommand`: `npm run build`
- `outputDirectory`: `dist`
- SPA Rewrite `/(.*)` -> `/index.html` agar rute `/admin`, `/admin/login`, dan `/admin/products` tidak mengembalikan 404 saat halaman di-refresh langsung.
- Header keamanan (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

## 3. Checklist Pasca-Deploy

- [ ] Buka halaman utama `/` dalam mode gelap (default) dan uji toggle ke mode terang.
- [ ] Pastikan seksi `#products` memuat produk berstatus `published` tanpa error konsol.
- [ ] Buka `/admin` dari jendela penyamaran (incognito) dan pastikan pengunjung anonim terhenti di layar login privat.
- [ ] Masuk sebagai administrator, uji tambah/edit draft, pratinjau, publish, dan pastikan produk segera tampil di `/`.
- [ ] Uji responsivitas pada lebar layar `375px`, `768px`, dan `1440px`.
