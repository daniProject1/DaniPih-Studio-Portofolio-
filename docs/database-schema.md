# Skema Database — DaniPih Studio (Cloud Firestore)

Skema dokumen didefinisikan secara resmi pada `/firebase-blueprint.json` dan divalidasi langsung di sisi database oleh `/firestore.rules`.

## 1. Entity Relationship Diagram (Text ERD)

```
productCategories (1) ──────────< (N) products
  - id (docId)                          - id (docId)
  - name (2..60)                        - name (2..100)
  - slug (lowercase-hyphen)             - slug (lowercase-hyphen)
  - description (<=240)                 - categoryId (FK -> productCategories/{id})
  - displayOrder (0..999)               - categoryName (2..60)
  - createdAt, updatedAt, createdBy     - shortDescription (10..260)
                                        - fullDescription (20..4000)
admins (RBAC Registry)                  - logoUrl, coverUrl, videoUrl (safe URL)
  - uid (docId == auth.uid)             - galleryUrls (list <= 8 safe URLs)
  - email, displayName                  - websiteUrl, demoUrl, documentationUrl, downloadUrl
  - role (super_admin|admin|editor)     - status ("draft" | "published" | "archived")
  - active (bool)                       - featured (bool), displayOrder (0..9999)
  - createdAt, updatedAt                - publishedAt, createdAt, updatedAt
                                        - createdBy, updatedBy
auditLogs (Append-Only)
  - id (docId)
  - action (product_created, product_published, ...)
  - entityType ("product" | "category" | "media" | "system")
  - entityId, entityName
  - actorUid (== auth.uid), actorEmail
  - summary (<=300), createdAt (serverTimestamp)
```

## 2. Koleksi & Aturan Integritas

1. **`productCategories/{categoryId}`**
   - Publik hanya memiliki akses baca (`get`, `list` dibatasi `limit <= 50`).
   - Hanya admin terverifikasi yang dapat membuat, mengubah, atau menghapus kategori.
2. **`products/{productId}`**
   - Publik hanya dapat membaca dokumen dengan `status == "published"` (`list` dibatasi `limit <= 50`).
   - Saat membuat atau memperbarui produk, `categoryId` diverifikasi keberadaannya pada koleksi `productCategories` (`existsAfter`).
   - Field `createdAt` dan `createdBy` bersifat immutable setelah dokumen dibuat.
3. **`admins/{uid}`**
   - Isolasi PII ketat: hanya `super_admin` atau pemilik dokumen (`auth.uid == uid`) yang dapat membaca profilnya; tidak pernah bisa dibaca publik.
   - Hanya `super_admin` yang dapat membuat, mengubah peran, atau menonaktifkan akun admin.
4. **`auditLogs/{logId}`**
   - Bersifat **append-only**: hanya admin terverifikasi yang dapat membuat dan membaca log; operasi `update` dan `delete` ditolak permanen di `firestore.rules`.
