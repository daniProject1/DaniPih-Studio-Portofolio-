# DaniPih Studio — Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Public Read Isolation**: Anonymous or unauthenticated visitors may ONLY read `products` where `resource.data.status == 'published'` and public `productCategories`. Drafts, archived products, `admins`, and `auditLogs` MUST always return `PERMISSION_DENIED` to non-admins.
2. **Admin-Only Mutations**: Every `create`, `update`, and `delete` operation on `products` and `productCategories` requires verified admin identity (`request.auth != null && request.auth.token.email_verified == true` AND either bootstrapped founder email or active document in `/admins/{uid}`).
3. **Referential Integrity**: A `product` cannot be created unless its `categoryId` references an existing document in `/productCategories/{categoryId}`.
4. **Temporal & Identity Immutability**: `createdAt` and `createdBy` must equal `request.time` and `request.auth.uid` on creation and can never be modified on subsequent updates; `updatedAt` must always equal `request.time`.
5. **Append-Only Audit Trail**: `auditLogs` can only be read and created by verified admins and can never be updated or deleted from the client SDK.
6. **Zero Privilege Escalation**: Non-bootstrapped users cannot create or elevate their own record in `/admins/{uid}`.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Attack Class | Target Path | Adversarial Payload / Action | Expected Result |
| --- | --- | --- | --- | --- |
| 1 | Anonymous Draft Scraping | `LIST /products` (no status filter) | Unauthenticated `getDocs(collection(db, 'products'))` | `PERMISSION_DENIED` |
| 2 | Direct Draft IDOR | `GET /products/draft-01` | Unauthenticated `getDoc` on a product with `status: 'draft'` | `PERMISSION_DENIED` |
| 3 | Archived Product Leak | `GET /products/archived-01` | Unauthenticated `getDoc` on a product with `status: 'archived'` | `PERMISSION_DENIED` |
| 4 | Unverified Email Admin Spoof | `CREATE /products/p1` | Authenticated user matching founder email with `email_verified: false` | `PERMISSION_DENIED` |
| 5 | Self-Assigned Admin Escalation | `CREATE /admins/{uid}` | Non-bootstrapped user sets `{ role: 'super_admin', active: true }` | `PERMISSION_DENIED` |
| 6 | Shadow Field Injection | `CREATE /products/p2` | Valid admin adds extra field `{ isFeaturedOverride: true }` | `PERMISSION_DENIED` |
| 7 | Orphaned Category Reference | `CREATE /products/p3` | Admin creates product with `categoryId: 'nonexistent-cat'` | `PERMISSION_DENIED` |
| 8 | Path ID Poisoning | `CREATE /products/..%2Fevil` or 200-char ID | Invalid characters or `id.size() > 128` | `PERMISSION_DENIED` |
| 9 | Client Timestamp Spoofing | `CREATE /products/p4` | Admin sends client-backdated `createdAt` (`!= request.time`) | `PERMISSION_DENIED` |
| 10 | Immutable Field Tampering | `UPDATE /products/p1` | Admin attempts to overwrite `createdBy` or `createdAt` | `PERMISSION_DENIED` |
| 11 | Value & Array Poisoning | `UPDATE /products/p1` | Admin sets `galleryUrls` with > 8 items or non-string item, or `javascript:alert(1)` URL | `PERMISSION_DENIED` |
| 12 | Audit Log Tampering / PII Read | `UPDATE /auditLogs/log1` & `GET /admins/otherUid` | Attempt to edit/delete audit log or read another admin profile | `PERMISSION_DENIED` |
