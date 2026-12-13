# Prosedur Tanggap Insiden — DaniPih Studio

## 1. Dugaan Kompromi Akun Admin

1. Segera cabut akses akun terkait melalui Firebase Console (**Authentication -> Users -> Disable/Delete user**) dan ubah field `active: false` pada dokumen `admins/{uid}` di Firestore.
2. Periksa koleksi `auditLogs` untuk mengidentifikasi seluruh perubahan produk, kategori, atau unggahan media yang dilakukan oleh `actorUid` terkait.
3. Kembalikan produk yang berubah tidak semestinya ke status `draft` atau `archived`, atau perbaiki datanya dari backup/riwayat Git.

## 2. Kebocoran Data Draft atau Error Aturan Keamanan

1. Periksa `/firestore.rules` dan pastikan `allow get` / `allow list` pada koleksi `products` tetap mensyaratkan `resource.data.status == 'published'` bagi publik.
2. Jalankan `npx eslint firestore.rules` dan lakukan deploy ulang aturan keamanan ke project Firebase.
3. Verifikasi dari browser incognito bahwa dokumen draft/archived tidak dapat dibaca.

## 3. Kegagalan Unggah Media atau Konten Media Tidak Pantas

1. Hapus objek media terkait dari bucket Firebase Storage (`product-logos/`, `product-covers/`, `product-gallery/`, `product-videos/`).
2. Perbarui URL media pada dokumen produk terkait atau tarik produk ke status `draft`.
3. Periksa aturan Storage dan pastikan pembatasan ukuran serta format file tetap aktif.

## 4. Pemulihan Aplikasi Frontend

- Jika rilis terbaru menimbulkan regresi visual atau fungsional, lakukan rollback langsung ke deployment stabil sebelumnya melalui dashboard Vercel (**Deployments -> Promote to Production**).
