# Panduan Admin — Manajemen Katalog Produk DaniPih Studio

## 1. Mengakses Panel Admin

1. Buka rute privat `/admin` atau `/admin/login` di browser.
2. Klik **Masuk dengan Akun Google Admin** menggunakan akun administrator terdaftar (`email_verified`).
3. Jika akun Anda belum terdaftar sebagai admin, sistem akan menolak akses secara otomatis dan menampilkan tombol **Keluar & Ganti Akun**.

## 2. Memuat Data Awal (Opsional)

Jika katalog Firestore masih kosong, Anda akan melihat tombol **Muat Data Awal Studio** pada tab **Produk**. Mengklik tombol ini akan mengisi 3 kategori awal dan 3 produk studio DaniPih secara otomatis dalam satu transaksi batch beserta catatan log audit.

## 3. Menambah & Mengedit Produk

1. Buka tab **Produk** dan klik **Tambah Produk** (rute `/admin/products/new`).
2. Isi Nama Produk (Slug URL akan dibuat otomatis dan tetap dapat disesuaikan).
3. Pilih Kategori, Status (`draft`, `published`, `archived`), Urutan Tampil, serta opsi **Unggulan**.
4. Isi Ringkasan Singkat dan Deskripsi Lengkap.
5. Tambahkan Logo, Gambar Sampul, Galeri (maks. 8 gambar), dan URL Video (YouTube, Vimeo, atau MP4/WebM):
   - Anda dapat memilih preset aset resmi studio, menempelkan URL `https://`, atau mengunggah berkas gambar/video tervalidasi.
6. Klik **Pratinjau Sebelum Publikasi** untuk memeriksa tampilan persis seperti yang dilihat pengunjung sebelum menyimpan atau memublikasikan.

## 4. Aksi Cepat pada Daftar Produk

- **Ikon Bintang**: Menandai atau melepas status *Unggulan*.
- **Ikon Mata**: Membuka pratinjau produk.
- **Publish / Ikon Mata Dicoret**: Memublikasikan draft atau menarik produk kembali ke draft.
- **Arsip / Pulihkan**: Mengarsipkan produk agar tersembunyi dari publik tanpa menghapus riwayatnya.
- **Panah Atas / Bawah**: Mengatur urutan tampil (`displayOrder`).
- **Hapus**: Menghapus produk permanen setelah konfirmasi modal.

## 5. Mengelola Kategori & Memeriksa Log Audit

- Gunakan tab **Kategori** untuk menambah, mengubah, atau menghapus kategori produk.
- Gunakan tab **Log Audit** untuk memantau seluruh aktivitas penambahan, perubahan, publikasi, arsip, unggah media, dan penghapusan secara kronologis.
