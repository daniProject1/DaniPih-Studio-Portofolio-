# Arsitektur Sistem — DaniPih Studio

## 1. Gambaran Umum

Website DaniPih Studio menggunakan arsitektur **Single Page Application (SPA)** berbasis React 19 + Vite dengan integrasi langsung ke layanan **Firebase (Authentication, Cloud Firestore, dan Storage)** yang diamankan melalui aturan keamanan deklaratif (`firestore.rules`).

```
Browser Pengunjung / Admin
├── Halaman Publik (/)
│   ├── Hero, About, Services, Portfolio, Interactive Process Journey, Why, Contact, Footer
│   ├── Katalog Produk Publik (#products) ──► Firestore Query (status == "published")
│   └── Theme Engine (Dark default + Light Mode via CSS Custom Properties + localStorage)
│
└── Panel Admin Privat (/admin, /admin/login, /admin/products*)
    ├── AdminAuthProvider (Firebase Auth Google Sign-In + verifikasi peran admin)
    ├── Manajemen Produk (CRUD, Publish/Unpublish, Archive/Restore, Order, Featured, Preview)
    ├── Manajemen Kategori (CRUD)
    ├── Unggah Media Tervalidasi (cek ekstensi, MIME, ukuran, & magic-bytes ──► Firebase Storage)
    └── Penampil Log Audit (append-only)
```

## 2. Pemisahan Halaman Publik dan Admin

- **Routing SPA**: Dikelola ringan menggunakan History API di `src/App.tsx` dengan fallback rewrite pada `vercel.json` (`/(.*)` -> `/index.html`).
- **Isolasi Smooth Scroll**: Lenis smooth scroll hanya diinisialisasi di `PublicSiteView` dan otomatis dimatikan saat berada di rute `/admin*` agar interaksi tabel dan formulir dashboard tetap responsif.
- **Isolasi Data**: Tidak ada query koleksi admin (`products` draft/archived, `admins`, `auditLogs`) yang dijalankan sebelum `authReady === true` dan `isAuthorizedAdmin === true`.

## 3. Keputusan Desain & Trade-off

- **Firebase Firestore + Auth**: Dipilih sebagai penyimpanan persisten serverless agar katalog produk dan panel admin dapat berjalan real-time dengan penegakan aturan keamanan tingkat dokumen (`firestore.rules`) tanpa kebutuhan server backend kustom tambahan.
- **Dual-Theme Anti-Flash**: Inline script sinkron pada `<head>` di `index.html` menerapkan kelas `.dark` sebelum React melakukan mount sehingga pengguna tidak melihat kedipan tema saat memuat halaman.
- **Interactive Process Journey**: Menggunakan GSAP `ScrollTrigger` yang secara otomatis merendahkan animasi ke tampilan statis apabila `prefers-reduced-motion: reduce` aktif.
