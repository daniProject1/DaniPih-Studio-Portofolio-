import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import type { User } from 'firebase/auth';
import { BOOTSTRAPPED_ADMIN_EMAILS, db, storage } from './firebase';
import { handleFirestoreError, OperationType } from './firestoreError';
import { STARTER_CATEGORIES, STARTER_PRODUCTS } from '../data/catalogSeed';
import {
  validateCategoryInput,
  validateMediaUploadMetadata,
  validateProductInput,
  verifyFileMagicBytes,
} from '../utils/productValidation';
import type {
  AdminRole,
  AuditAction,
  AuditLogEntry,
  MediaAssetItem,
  MediaFolder,
  ProductCategory,
  ProductCategoryInput,
  ProductFormInput,
  ProductItem,
  ProductStatus,
} from '../types/product';

function toDateOrNull(value: unknown): Date | null {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  if (value instanceof Date) {
    return value;
  }
  return null;
}

function generateSafeId(prefix: string): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}-${Date.now().toString(36)}-${randomPart}`;
}

function mapCategoryDoc(id: string, data: Record<string, unknown>): ProductCategory {
  return {
    id,
    name: String(data.name ?? ''),
    slug: String(data.slug ?? ''),
    description: String(data.description ?? ''),
    displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : 0,
    createdAt: toDateOrNull(data.createdAt),
    updatedAt: toDateOrNull(data.updatedAt),
    createdBy: String(data.createdBy ?? ''),
  };
}

function mapProductDoc(id: string, data: Record<string, unknown>): ProductItem {
  const rawGallery = Array.isArray(data.galleryUrls) ? data.galleryUrls : [];
  return {
    id,
    name: String(data.name ?? ''),
    slug: String(data.slug ?? ''),
    categoryId: String(data.categoryId ?? ''),
    categoryName: String(data.categoryName ?? ''),
    shortDescription: String(data.shortDescription ?? ''),
    fullDescription: String(data.fullDescription ?? ''),
    logoUrl: String(data.logoUrl ?? ''),
    coverUrl: String(data.coverUrl ?? ''),
    galleryUrls: rawGallery.filter((item): item is string => typeof item === 'string'),
    videoUrl: String(data.videoUrl ?? ''),
    websiteUrl: String(data.websiteUrl ?? ''),
    demoUrl: String(data.demoUrl ?? ''),
    documentationUrl: String(data.documentationUrl ?? ''),
    downloadUrl: String(data.downloadUrl ?? ''),
    status: (data.status as ProductStatus) ?? 'draft',
    featured: Boolean(data.featured),
    displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : 0,
    publishedAt: toDateOrNull(data.publishedAt),
    createdAt: toDateOrNull(data.createdAt),
    updatedAt: toDateOrNull(data.updatedAt),
    createdBy: String(data.createdBy ?? ''),
    updatedBy: String(data.updatedBy ?? ''),
  };
}

// ---------------------------------------------------------------------------
// Public Catalog Reads (Strict Published-Only Scope)
// ---------------------------------------------------------------------------

export async function fetchPublicCategories(): Promise<ProductCategory[]> {
  const path = 'productCategories';
  try {
    const q = query(
      collection(db, path),
      where('displayOrder', '>=', 0),
      orderBy('displayOrder', 'asc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) =>
      mapCategoryDoc(docSnap.id, docSnap.data() as Record<string, unknown>)
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedProducts(): Promise<ProductItem[]> {
  const path = 'products';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) =>
      mapProductDoc(docSnap.id, docSnap.data() as Record<string, unknown>)
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ---------------------------------------------------------------------------
// Admin Verification & Reads
// ---------------------------------------------------------------------------

export async function verifyAdminAccess(
  user: User
): Promise<{ authorized: boolean; role: AdminRole | null }> {
  if (!user.emailVerified) {
    return { authorized: false, role: null };
  }

  const normalizedEmail = (user.email ?? '').toLowerCase();
  if (BOOTSTRAPPED_ADMIN_EMAILS.has(normalizedEmail)) {
    return { authorized: true, role: 'super_admin' };
  }

  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    if (!snap.exists()) {
      return { authorized: false, role: null };
    }
    const data = snap.data() as Record<string, unknown>;
    const active = Boolean(data.active);
    const role = data.role as AdminRole | undefined;
    if (active && (role === 'super_admin' || role === 'admin' || role === 'editor')) {
      return { authorized: true, role };
    }
    return { authorized: false, role: null };
  } catch {
    return { authorized: false, role: null };
  }
}

export async function fetchAllProductsAdmin(): Promise<ProductItem[]> {
  const path = 'products';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) =>
        mapProductDoc(docSnap.id, docSnap.data() as Record<string, unknown>)
      )
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAuditLogsAdmin(): Promise<AuditLogEntry[]> {
  const path = 'auditLogs';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const data = docSnap.data() as Record<string, unknown>;
      return {
        id: docSnap.id,
        action: data.action as AuditAction,
        entityType: data.entityType as AuditLogEntry['entityType'],
        entityId: String(data.entityId ?? ''),
        entityName: String(data.entityName ?? ''),
        actorUid: String(data.actorUid ?? ''),
        actorEmail: String(data.actorEmail ?? ''),
        summary: String(data.summary ?? ''),
        createdAt: toDateOrNull(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ---------------------------------------------------------------------------
// Append-Only Audit Log Helper
// ---------------------------------------------------------------------------

async function recordAuditLog(
  user: User,
  entry: {
    action: AuditAction;
    entityType: AuditLogEntry['entityType'];
    entityId: string;
    entityName: string;
    summary: string;
  }
): Promise<void> {
  const logId = generateSafeId('log');
  const path = `auditLogs/${logId}`;
  try {
    await setDoc(doc(db, 'auditLogs', logId), {
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId.slice(0, 128),
      entityName: entry.entityName.slice(0, 120),
      actorUid: user.uid,
      actorEmail: (user.email ?? 'admin@danipih.studio').slice(0, 160),
      summary: entry.summary.slice(0, 300),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ---------------------------------------------------------------------------
// Admin Category CRUD
// ---------------------------------------------------------------------------

export async function createCategoryAdmin(
  user: User,
  input: ProductCategoryInput
): Promise<string> {
  const errors = validateCategoryInput(input);
  if (Object.keys(errors).length > 0) {
    throw new Error(Object.values(errors)[0]);
  }

  const categoryId = generateSafeId('cat');
  const path = `productCategories/${categoryId}`;
  try {
    await setDoc(doc(db, 'productCategories', categoryId), {
      name: input.name.trim(),
      slug: input.slug.trim(),
      description: input.description.trim(),
      displayOrder: Number(input.displayOrder),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdBy: user.uid,
    });
    await recordAuditLog(user, {
      action: 'category_created',
      entityType: 'category',
      entityId: categoryId,
      entityName: input.name.trim(),
      summary: `Kategori "${input.name.trim()}" ditambahkan.`,
    });
    return categoryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCategoryAdmin(
  user: User,
  categoryId: string,
  input: ProductCategoryInput
): Promise<void> {
  const errors = validateCategoryInput(input);
  if (Object.keys(errors).length > 0) {
    throw new Error(Object.values(errors)[0]);
  }

  const path = `productCategories/${categoryId}`;
  try {
    await updateDoc(doc(db, 'productCategories', categoryId), {
      name: input.name.trim(),
      slug: input.slug.trim(),
      description: input.description.trim(),
      displayOrder: Number(input.displayOrder),
      updatedAt: serverTimestamp(),
    });
    await recordAuditLog(user, {
      action: 'category_updated',
      entityType: 'category',
      entityId: categoryId,
      entityName: input.name.trim(),
      summary: `Kategori "${input.name.trim()}" diperbarui.`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCategoryAdmin(
  user: User,
  category: ProductCategory
): Promise<void> {
  const path = `productCategories/${category.id}`;
  try {
    await deleteDoc(doc(db, 'productCategories', category.id));
    await recordAuditLog(user, {
      action: 'category_deleted',
      entityType: 'category',
      entityId: category.id,
      entityName: category.name,
      summary: `Kategori "${category.name}" dihapus.`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// Admin Product CRUD
// ---------------------------------------------------------------------------

export async function createProductAdmin(
  user: User,
  input: ProductFormInput
): Promise<string> {
  const errors = validateProductInput(input);
  if (Object.keys(errors).length > 0) {
    throw new Error(Object.values(errors)[0]);
  }

  const productId = generateSafeId('prod');
  const path = `products/${productId}`;
  const cleanedGallery = input.galleryUrls
    .map((u) => u.trim())
    .filter(Boolean)
    .slice(0, 8);

  try {
    await setDoc(doc(db, 'products', productId), {
      name: input.name.trim(),
      slug: input.slug.trim(),
      categoryId: input.categoryId.trim(),
      categoryName: input.categoryName.trim(),
      shortDescription: input.shortDescription.trim(),
      fullDescription: input.fullDescription.trim(),
      logoUrl: input.logoUrl.trim(),
      coverUrl: input.coverUrl.trim(),
      galleryUrls: cleanedGallery,
      videoUrl: input.videoUrl.trim(),
      websiteUrl: input.websiteUrl.trim(),
      demoUrl: input.demoUrl.trim(),
      documentationUrl: input.documentationUrl.trim(),
      downloadUrl: input.downloadUrl.trim(),
      status: input.status,
      featured: Boolean(input.featured),
      displayOrder: Number(input.displayOrder),
      publishedAt: input.status === 'published' ? serverTimestamp() : null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdBy: user.uid,
      updatedBy: user.uid,
    });

    await recordAuditLog(user, {
      action: input.status === 'published' ? 'product_published' : 'product_created',
      entityType: 'product',
      entityId: productId,
      entityName: input.name.trim(),
      summary: `Produk "${input.name.trim()}" dibuat dengan status ${input.status}.`,
    });

    return productId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateProductAdmin(
  user: User,
  existingProduct: ProductItem,
  input: ProductFormInput
): Promise<void> {
  const errors = validateProductInput(input);
  if (Object.keys(errors).length > 0) {
    throw new Error(Object.values(errors)[0]);
  }

  const path = `products/${existingProduct.id}`;
  const cleanedGallery = input.galleryUrls
    .map((u) => u.trim())
    .filter(Boolean)
    .slice(0, 8);

  const nextPublishedAt =
    input.status === 'published'
      ? existingProduct.publishedAt
        ? Timestamp.fromDate(existingProduct.publishedAt)
        : serverTimestamp()
      : existingProduct.publishedAt
        ? Timestamp.fromDate(existingProduct.publishedAt)
        : null;

  try {
    await updateDoc(doc(db, 'products', existingProduct.id), {
      name: input.name.trim(),
      slug: input.slug.trim(),
      categoryId: input.categoryId.trim(),
      categoryName: input.categoryName.trim(),
      shortDescription: input.shortDescription.trim(),
      fullDescription: input.fullDescription.trim(),
      logoUrl: input.logoUrl.trim(),
      coverUrl: input.coverUrl.trim(),
      galleryUrls: cleanedGallery,
      videoUrl: input.videoUrl.trim(),
      websiteUrl: input.websiteUrl.trim(),
      demoUrl: input.demoUrl.trim(),
      documentationUrl: input.documentationUrl.trim(),
      downloadUrl: input.downloadUrl.trim(),
      status: input.status,
      featured: Boolean(input.featured),
      displayOrder: Number(input.displayOrder),
      publishedAt: nextPublishedAt,
      updatedAt: serverTimestamp(),
      updatedBy: user.uid,
    });

    await recordAuditLog(user, {
      action: 'product_updated',
      entityType: 'product',
      entityId: existingProduct.id,
      entityName: input.name.trim(),
      summary: `Produk "${input.name.trim()}" diperbarui (status: ${input.status}).`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function quickUpdateProductStateAdmin(
  user: User,
  product: ProductItem,
  patch: {
    status?: ProductStatus;
    featured?: boolean;
    displayOrder?: number;
  }
): Promise<void> {
  const path = `products/${product.id}`;
  const nextStatus = patch.status ?? product.status;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
    updatedBy: user.uid,
  };

  if (patch.status !== undefined) {
    payload.status = patch.status;
    if (patch.status === 'published' && !product.publishedAt) {
      payload.publishedAt = serverTimestamp();
    }
  }
  if (patch.featured !== undefined) {
    payload.featured = patch.featured;
  }
  if (patch.displayOrder !== undefined) {
    payload.displayOrder = Math.max(0, Math.min(9999, Number(patch.displayOrder)));
  }

  try {
    await updateDoc(doc(db, 'products', product.id), payload);

    let action: AuditAction = 'product_updated';
    if (patch.status === 'published' && product.status !== 'published') {
      action = 'product_published';
    } else if (patch.status === 'draft' && product.status === 'published') {
      action = 'product_unpublished';
    } else if (patch.status === 'archived') {
      action = 'product_archived';
    } else if (product.status === 'archived' && patch.status === 'draft') {
      action = 'product_restored';
    }

    await recordAuditLog(user, {
      action,
      entityType: 'product',
      entityId: product.id,
      entityName: product.name,
      summary: `Status/pengaturan produk "${product.name}" diubah (status: ${nextStatus}).`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteProductAdmin(
  user: User,
  product: ProductItem
): Promise<void> {
  const path = `products/${product.id}`;
  try {
    await deleteDoc(doc(db, 'products', product.id));
    await recordAuditLog(user, {
      action: 'product_deleted',
      entityType: 'product',
      entityId: product.id,
      entityName: product.name,
      summary: `Produk "${product.name}" dihapus permanen.`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// Validated Media Upload (Firebase Storage with Magic-Byte Verification)
// ---------------------------------------------------------------------------

export async function uploadProductMediaAdmin(
  user: User,
  file: File,
  folder: MediaFolder,
  kind: 'image' | 'video'
): Promise<string> {
  const metaCheck = validateMediaUploadMetadata(
    file.name,
    file.type,
    file.size,
    kind
  );
  if (!metaCheck.valid || !metaCheck.extension) {
    throw new Error(metaCheck.error ?? 'File tidak valid.');
  }

  const headerSlice = await file.slice(0, 16).arrayBuffer();
  const magicOk = verifyFileMagicBytes(
    new Uint8Array(headerSlice),
    metaCheck.extension
  );
  if (!magicOk) {
    throw new Error(
      'Isi biner file tidak cocok dengan ekstensinya. Unggahan dibatalkan demi keamanan.'
    );
  }

  const safeFilename = `${generateSafeId('media')}.${metaCheck.extension}`;
  const storageRef = ref(storage, `${folder}/${safeFilename}`);
  const resolvedMime =
    file.type || (kind === 'image' ? `image/${metaCheck.extension}` : `video/${metaCheck.extension}`);

  try {
    await uploadBytes(storageRef, file, {
      contentType: resolvedMime,
      customMetadata: {
        uploadedBy: user.uid,
      },
    });
    const url = await getDownloadURL(storageRef);

    const assetId = generateSafeId('asset');
    await setDoc(doc(db, 'mediaAssets', assetId), {
      fileName: safeFilename.slice(0, 160),
      folder,
      kind,
      mimeType: resolvedMime.slice(0, 80),
      sizeBytes: file.size,
      url,
      uploadedBy: user.uid,
      uploadedByEmail: (user.email ?? 'admin@danipih.studio').slice(0, 160),
      createdAt: serverTimestamp(),
    });

    await recordAuditLog(user, {
      action: 'media_uploaded',
      entityType: 'media',
      entityId: assetId,
      entityName: `${folder}/${safeFilename}`.slice(0, 120),
      summary: `Media ${kind} "${safeFilename}" berhasil diunggah ke ${folder}.`,
    });

    return url;
  } catch {
    throw new Error(
      'Gagal mengunggah ke Firebase Storage. Pastikan Firebase Storage aktif di console, atau gunakan URL HTTPS / aset studio yang tersedia.'
    );
  }
}

export async function fetchMediaAssetsAdmin(): Promise<MediaAssetItem[]> {
  const path = 'mediaAssets';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const data = docSnap.data() as Record<string, unknown>;
      return {
        id: docSnap.id,
        fileName: String(data.fileName ?? ''),
        folder: (data.folder as MediaFolder) ?? 'product-gallery',
        kind: data.kind === 'video' ? 'video' : 'image',
        mimeType: String(data.mimeType ?? 'image/png'),
        sizeBytes: typeof data.sizeBytes === 'number' ? data.sizeBytes : 0,
        url: String(data.url ?? ''),
        uploadedBy: String(data.uploadedBy ?? ''),
        uploadedByEmail: String(data.uploadedByEmail ?? ''),
        createdAt: toDateOrNull(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteMediaAssetAdmin(
  user: User,
  asset: MediaAssetItem
): Promise<void> {
  const path = `mediaAssets/${asset.id}`;
  try {
    await deleteDoc(doc(db, 'mediaAssets', asset.id));
    await recordAuditLog(user, {
      action: 'media_deleted',
      entityType: 'media',
      entityId: asset.id,
      entityName: asset.fileName.slice(0, 120),
      summary: `Aset media "${asset.fileName}" dihapus dari Media Library.`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// Explicit 1-Click Admin Seeding (Never auto-runs on mount)
// ---------------------------------------------------------------------------

export async function seedStarterCatalogAdmin(user: User): Promise<void> {
  const batch = writeBatch(db);

  for (const cat of STARTER_CATEGORIES) {
    batch.set(doc(db, 'productCategories', cat.id), {
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      displayOrder: cat.displayOrder,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdBy: user.uid,
    });
  }

  for (const prod of STARTER_PRODUCTS) {
    batch.set(doc(db, 'products', prod.id), {
      name: prod.name,
      slug: prod.slug,
      categoryId: prod.categoryId,
      categoryName: prod.categoryName,
      shortDescription: prod.shortDescription,
      fullDescription: prod.fullDescription,
      logoUrl: prod.logoUrl,
      coverUrl: prod.coverUrl,
      galleryUrls: prod.galleryUrls,
      videoUrl: prod.videoUrl,
      websiteUrl: prod.websiteUrl,
      demoUrl: prod.demoUrl,
      documentationUrl: prod.documentationUrl,
      downloadUrl: prod.downloadUrl,
      status: prod.status,
      featured: prod.featured,
      displayOrder: prod.displayOrder,
      publishedAt: prod.status === 'published' ? serverTimestamp() : null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdBy: user.uid,
      updatedBy: user.uid,
    });
  }

  const logId = generateSafeId('log');
  batch.set(doc(db, 'auditLogs', logId), {
    action: 'catalog_seeded',
    entityType: 'system',
    entityId: 'starter-catalog',
    entityName: 'Katalog Awal DaniPih Studio',
    actorUid: user.uid,
    actorEmail: (user.email ?? 'admin@danipih.studio').slice(0, 160),
    summary: '3 kategori dan 3 produk awal DaniPih Studio dimuat ke Firestore.',
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'products/seed');
  }
}
