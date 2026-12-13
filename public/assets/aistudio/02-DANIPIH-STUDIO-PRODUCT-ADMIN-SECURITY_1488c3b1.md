# DANIPIH STUDIO --- PRODUCT CATALOG, ADMIN DASHBOARD & SECURITY

## MASTER PROMPT --- FILE 02

### 1. PERAN DAN MISI

Bertindaklah sebagai Senior Full-Stack Architect, Backend Engineer,
Supabase/PostgreSQL Specialist, Application Security Engineer, Cloud
Infrastructure/DevOps Engineer, dan QA Engineer.

Kembangkan website DaniPih Studio yang sudah ada dengan katalog produk
publik dan Admin Dashboard untuk mengelola produk serta media.

### 2. TUJUAN FITUR

Admin dapat membuat, mengedit, menghapus, mengarsipkan, dan
mempublikasikan produk; mengunggah logo, foto, galeri, video;
menambahkan deskripsi dan tautan; mengatur kategori, status, urutan,
serta featured product.

Pengunjung dapat melihat katalog produk published, membuka detail,
melihat media/deskripsi, dan mengikuti tautan yang diizinkan tanpa
login.

Untuk tahap awal jangan menambahkan payment gateway, checkout, cart,
atau akun pengunjung kecuali diminta secara terpisah.

### 3. ATURAN: JAGA PROJECT

Sebelum implementasi: - Audit repository dan baca `AGENTS.md`. - Periksa
routing, komponen, data, konfigurasi build, aset, dan dependensi. -
Petakan portfolio dan fitur yang ada. - Rancang penambahan katalog tanpa
merusak website. - Buat rencana migrasi dan daftar file terdampak.

Dilarang membuat ulang website, menghapus fitur lama, mengganti stack
tanpa alasan, memakai dua backend untuk fungsi sama, menaruh secret di
frontend, membuat autentikasi admin palsu, mengandalkan route guard
frontend sebagai keamanan, menjanjikan perlindungan DDoS absolut, atau
melakukan deployment/migrasi production tanpa persetujuan.

### 4. ARSITEKTUR YANG DIREKOMENDASIKAN

Pilihan awal: - Frontend: pertahankan stack DaniPih Studio. - Hosting:
pertahankan Vercel bila memang digunakan. - Backend: Supabase. -
Database: PostgreSQL. - Authentication: Supabase Auth. - Storage:
Supabase Storage. - Authorization: PostgreSQL Row Level Security
(RLS). - Edge protection: evaluasi Cloudflare untuk DNS proxy, WAF, bot
protection, dan rate limiting setelah kompatibilitas diverifikasi.

Jangan memakai Firebase dan Supabase bersamaan untuk fungsi sama.
Firebase hanya alternatif jika audit menunjukkan alasan teknis lebih
kuat; jelaskan trade-off sebelum mengganti pilihan.

Verifikasi dokumentasi, ketersediaan fitur, free tier, kuota, bandwidth,
storage, batas upload, dan biaya terkini. Jangan mengaktifkan layanan
berbayar tanpa persetujuan.

### 5. KATALOG PRODUK PUBLIK

Tampilkan: - Logo dan cover. - Nama dan kategori. - Ringkasan serta
deskripsi lengkap. - Galeri gambar. - Video atau embed dari penyedia
yang diizinkan. - Link website/demo/download/dokumentasi. - Tanggal
publikasi jika relevan.

Fitur: - Product cards yang menyatu dengan desain brand. - Halaman atau
modal detail sesuai pola routing project. - Filter/search/sorting hanya
jika berguna. - Featured products jika dibutuhkan. - Loading, empty,
error, dan not-found states. - Responsive layout. - Hanya data
`published` yang boleh dibaca publik. Draft, archived, dan metadata
admin tidak boleh terekspos.

### 6. ADMIN DASHBOARD

Rute yang dapat dipertimbangkan setelah audit: - `/admin` -
`/admin/login` - `/admin/products` - `/admin/products/new` -
`/admin/products/edit/:id`

Sesuaikan dengan konvensi routing aktual.

Fitur dashboard: 1. Overview jumlah produk per status. 2. Daftar produk.
3. Create/edit/delete. 4. Preview sebelum publish. 5. Publish/unpublish.
6. Archive/restore. 7. Kelola kategori. 8. Atur urutan dan featured. 9.
Upload dan kelola media. 10. Status operasi dan error yang jelas.

Field produk: - Name dan unique slug. - Category. - Short/full
description. - Logo, cover, gallery. - Video URL atau media video. -
Website/demo/documentation/download links. - Status `draft`,
`published`, `archived`. - Featured flag dan display order. -
Created/updated/published timestamps.

Validasi dilakukan di frontend dan backend.

### 7. MEDIA UPLOAD DAN STORAGE

Bucket yang dapat dipertimbangkan: - `product-logos` -
`product-covers` - `product-gallery` - `product-videos`

Tentukan public/private bucket berdasarkan kebutuhan. Media publik yang
telah dipublikasikan dapat disajikan publik; media draft/privat harus
dibatasi atau menggunakan signed URL.

Aturan: - Hanya admin berwenang yang boleh upload, replace, atau
delete. - Validasi ukuran, MIME, ekstensi, dan isi file; jangan percaya
Content-Type browser saja. - Batasi ukuran upload. - Tolak executable
dan format yang tidak diperlukan. - Sanitasi atau tolak SVG berisiko. -
Gunakan path/nama file aman; cegah path traversal dan overwrite tak
disengaja. - Tangani kegagalan upload dan orphaned files. -
Pertimbangkan thumbnail dan kompresi. - Evaluasi layanan video khusus
untuk file besar. - Jangan kirim service-role key atau secret ke
browser. Operasi privileged harus berjalan di lingkungan server aman.

### 8. DATABASE DESIGN

Rancang schema PostgreSQL yang konsisten dan dapat dikembangkan. Tabel
awal: - `products` - `product_categories` - `product_media` -
`admin_profiles` - `audit_logs`

Tentukan schema final setelah audit.

Prinsip: - Primary key, foreign key, unique constraint slug. - Index
untuk query publik. - Timestamp `created_at` dan `updated_at`. - Status
tervalidasi. - Relasi media ke produk dan urutan media jelas. -
Perhatikan referensi file ketika data dihapus. - Migration files dapat
dilacak dan diterapkan dengan aman. - Jangan mengubah schema production
tanpa backup dan persetujuan.

Sertakan ERD/diagram relasi dan alasan keputusan schema.

### 9. AUTHENTICATION DAN ROLE

Tahap awal menggunakan akses admin privat. Tidak boleh ada pendaftaran
admin publik.

-   Gunakan Supabase Auth atau mekanisme aman yang dipilih.
-   Provision akun admin melalui proses aman.
-   Terapkan MFA bila tersedia dan sesuai.
-   Session handling dan logout harus benar.
-   Route guard frontend hanya untuk UX; otorisasi wajib diperiksa di
    database/backend.
-   Semua operasi tulis ditolak bagi pemanggil tanpa izin.
-   Jangan simpan password plaintext atau hardcode kredensial.
-   Jangan menerima role dari input bebas client.

Rancang agar dapat diperluas ke beberapa role, tetapi jangan membangun
kompleksitas yang belum dibutuhkan. Jika nanti multi-admin diperlukan,
definisikan Super Admin, Admin, dan Editor beserta permission eksplisit.

### 10. RLS DAN STORAGE POLICIES

RLS wajib aktif pada seluruh tabel yang terekspos melalui API.

Prinsip: - Default deny. - Pengunjung anonim hanya dapat membaca data
aman berstatus `published`. - Pengunjung anonim tidak dapat membuat,
mengedit, menghapus, atau mengubah status. - Admin terverifikasi dapat
beroperasi sesuai role. - `admin_profiles` dan `audit_logs` dibatasi. -
Storage policies membatasi upload/update/delete kepada admin
berwenang. - Jangan mengandalkan tombol tersembunyi di frontend. - Uji
sebagai anonim, admin, dan akun tanpa izin. - Uji akses langsung melalui
REST API dan Storage API.

Dokumentasikan setiap policy dan alasannya.

### 11. SECURITY HARDENING

Lakukan threat modeling untuk: - Broken access control dan IDOR. - SQL
injection dan XSS. - CSRF bila relevan. - Open redirect dan path
traversal. - Malicious upload. - Secret leakage. - Session hijacking. -
Brute force dan credential stuffing. - API abuse dan excessive resource
consumption. - Dependency vulnerabilities. - Kebocoran draft/data admin.

Mitigasi: - Server-side validation. - Parameterized queries atau SDK
aman. - Output encoding dan sanitasi. - Content Security Policy sesuai
kebutuhan. - Secure headers dan HTTPS. - Cookie/session flags sesuai
pola autentikasi. - Rate limit endpoint sensitif. - MFA admin jika
tersedia. - Audit log operasi penting. - Dependency scanning dan update
terkontrol. - Secret management via environment/secret manager. - Jangan
log password, token, atau secret.

Jangan menyatakan sistem bebas kerentanan. Dokumentasikan risiko tersisa
dan metode pengujian.

### 12. DDOS MITIGATION DAN ABUSE PROTECTION

Tujuannya mengurangi risiko dan dampak, bukan menjanjikan perlindungan
absolut.

**Edge/network** - Evaluasi Cloudflare sebagai DNS/reverse proxy. -
Aktifkan proteksi DDoS sesuai paket. - Pertimbangkan WAF managed rules,
rate limiting, dan bot protection. - Cegah akses langsung ke origin yang
melewati edge protection. - Konfigurasikan DNS, proxy, TLS, dan origin
dengan benar. - Verifikasi kompatibilitas Cloudflare dengan Vercel
sebelum mengubah DNS/proxy.

**Application** - Rate limit login, search, dan endpoint sensitif. -
Batasi ukuran request dan upload. - Terapkan pagination dan query
limits. - Batasi endpoint mahal. - Cache data katalog publik yang
sesuai. - Terapkan timeout dan error handling.

**Database/storage** - Batasi akses dengan RLS. - Batasi ukuran/jenis
file. - Cegah upload anonim. - Hindari query tanpa batas. - Pantau
database, storage, bandwidth, dan egress. - Gunakan spend limit/alert
jika tersedia.

**Monitoring/incident response** - Pantau lonjakan request, error rate,
login gagal, dan resource usage. - Dokumentasikan respons insiden dan
prosedur pemulihan. - Siapkan cara menonaktifkan endpoint/fitur yang
disalahgunakan. - Simpan log yang berguna tanpa data rahasia.

Dilarang melakukan load test atau simulasi serangan pada production.
Pengujian hanya pada lingkungan yang diizinkan dan terkontrol.

### 13. PRIVACY DAN DATA MANAGEMENT

-   Kumpulkan data seminimal mungkin.
-   Jangan meminta data pribadi pengunjung yang tidak diperlukan.
-   Hindari tracking invasif tanpa kebutuhan dan persetujuan.
-   Dokumentasikan data yang disimpan dan tujuannya.
-   Tentukan backup, retensi, dan penghapusan.
-   Pastikan penghapusan produk menangani file media.
-   Jangan ekspos metadata internal pada response publik.

### 14. IMPLEMENTATION PHASES

**Fase 0 --- Audit & Architecture:** audit repository, petakan
katalog/admin, diagram arsitektur, threat model, verifikasi backend dan
biaya.

**Fase 1 --- Database & Backend:** schema, migrations, environment
variables, Supabase setup, RLS, policies, storage buckets.

**Fase 2 --- Authentication:** login admin, provisioning, session,
proteksi backend, uji anonim/admin.

**Fase 3 --- Admin Product Management:** dashboard, CRUD,
draft/publish/archive, validasi, media upload, preview.

**Fase 4 --- Public Catalog:** product cards, detail, integrasi data
published, loading/empty/error/not-found.

**Fase 5 --- Security Hardening:** review RLS/storage, uji otorisasi,
rate limits, edge protection sesuai persetujuan, secret/dependency
review.

**Fase 6 --- QA & Deployment Readiness:** uji alur admin/publik, upload,
akses, responsive, performa, rollback dan dokumentasi. Jangan deploy
sebelum persetujuan.

### 15. TESTING DAN ACCEPTANCE CRITERIA

**Public** - Pengunjung dapat melihat produk published. - Draft/archived
tidak terlihat. - Pengunjung tidak dapat mengubah data. - Detail dan
media tampil benar. - Loading/empty/error state bekerja.

**Admin** - Anonim tidak dapat masuk dashboard. - Admin dapat
login/logout. - Admin dapat CRUD, preview, publish, archive sesuai
izin. - Upload tervalidasi. - Error ditampilkan secara aman dan jelas.

**Security** - RLS dan storage policies aktif serta telah diuji. - Tidak
ada service-role key/secret di bundle frontend. - Endpoint sensitif
memiliki perlindungan sesuai kebutuhan. - Akses langsung API tidak dapat
melewati otorisasi. - Data draft/admin tidak terekspos. - Risiko tersisa
didokumentasikan.

**Quality** - Build/lint berhasil sesuai script project. - Tidak ada
regresi pada fitur lama. - Tidak ada error kritis. - Dokumentasi dan
migration tersedia.

### 16. DOKUMENTASI WAJIB

Perbarui/buat dokumen (sesuaikan konvensi repository): - `AGENTS.md` -
`docs/architecture.md` - `docs/database-schema.md` -
`docs/security.md` - `docs/admin-guide.md` - `docs/deployment.md` -
`docs/incident-response.md`

Dokumentasikan arsitektur, alur data, nama environment variables (tanpa
nilainya), schema, RLS/storage policies, provisioning admin, pengelolaan
produk, batas upload, edge protection, biaya/kuota terverifikasi,
backup, rollback, dan incident response.

### 17. PERSETUJUAN DAN PELAPORAN

Sebelum perubahan besar, jelaskan rencana, file terdampak, risiko
migrasi, layanan eksternal, dan potensi biaya. Minta persetujuan untuk
perubahan production, DNS, billing, atau deployment.

Setelah setiap fase laporkan fitur selesai, file berubah,
migration/policy, hasil test, risiko tersisa, dan langkah berikutnya.
Jangan mengarang hasil test.

Jangan push, merge, deploy, mengubah DNS, atau mengaktifkan layanan
berbayar tanpa persetujuan eksplisit.

**Mulai dari Fase 0 --- Audit dan Architecture. Jangan membuat database
atau mengubah production sebelum audit, rencana, dan persetujuan
selesai.**
