# Kebijakan & Kontrol Keamanan — DaniPih Studio

## 1. Prinsip Keamanan Inti

- **Default-Deny Database Rules**: Semua jalur dokumen di luar koleksi yang secara eksplisit diizinkan ditolak secara default pada `/firestore.rules`.
- **Publik Hanya Membaca Data Terpublikasi**: Aturan `allow get` dan `allow list` pada koleksi `products` mensyaratkan `resource.data.status == 'published'` untuk pengunjung tanpa autentikasi admin. Draft dan produk terarsip tidak dapat diakses oleh klien publik.
- **Tidak Ada Pendaftaran Publik**: Panel admin tidak menyediakan tombol sign-up. Autentikasi menggunakan Google Sign-In melalui Firebase Auth, lalu diverifikasi terhadap email admin terverifikasi (`email_verified == true`) dan koleksi `admins/{uid}` yang berstatus `active == true`.

## 2. Validasi Input & Pencegahan XSS

- Seluruh deskripsi produk dirender menggunakan teks React standar (tanpa `dangerouslySetInnerHTML`).
- Seluruh URL media dan tautan eksternal (`logoUrl`, `coverUrl`, `galleryUrls`, `videoUrl`, `websiteUrl`, `demoUrl`, `documentationUrl`, `downloadUrl`) divalidasi di sisi klien (`src/utils/productValidation.ts`) **dan** di sisi aturan Firestore (`firestore.rules`) untuk hanya mengizinkan `https://` atau jalur aset lokal yang aman, menolak `javascript:`, `data:`, dan `vbscript:`.
- Embed video dibatasi secara ketat hanya untuk YouTube (`youtube-nocookie.com`), Vimeo (`player.vimeo.com`), dan berkas langsung HTTPS `.mp4` / `.webm`.

## 3. Keamanan Unggahan Media

- Ekstensi file dibatasi pada `png`, `jpg`, `jpeg`, `webp` (maks. 5 MB) dan `mp4`, `webm` (maks. 25 MB).
- File `svg`, `html`, `js`, `sh`, `exe` ditolak secara eksplisit.
- Sebelum diunggah ke Firebase Storage, header biner file (16 byte pertama) diperiksa menggunakan validasi *magic bytes* (`verifyFileMagicBytes`) untuk mencegah pemalsuan ekstensi/MIME.
- Nama file selalu digenerate ulang dengan ID acak aman (tidak menggunakan nama file mentah dari perangkat pengguna).

## 4. Keamanan Header & Privasi

- `vercel.json` menerapkan header `X-Content-Type-Options: nosniff` dan `Referrer-Policy: strict-origin-when-cross-origin`.
- Nomor telepon WhatsApp dan alamat email studio tidak dicetak sebagai teks terbuka pada kartu kontak maupun footer publik.
- Setiap mutasi admin dicatat ke koleksi `auditLogs` yang tidak dapat diubah atau dihapus (`allow update, delete: if false`).
