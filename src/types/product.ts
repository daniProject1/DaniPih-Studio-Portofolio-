export type ProductStatus = 'draft' | 'published' | 'archived';

export type AdminRole = 'super_admin' | 'admin' | 'editor';

export type AuditAction =
  | 'product_created'
  | 'product_updated'
  | 'product_published'
  | 'product_unpublished'
  | 'product_archived'
  | 'product_restored'
  | 'product_deleted'
  | 'category_created'
  | 'category_updated'
  | 'category_deleted'
  | 'media_uploaded'
  | 'media_deleted'
  | 'catalog_seeded';

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  displayOrder: number;
  createdAt?: Date | null;
  updatedAt?: Date | null;
  createdBy: string;
}

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  logoUrl: string;
  coverUrl: string;
  galleryUrls: string[];
  videoUrl: string;
  websiteUrl: string;
  demoUrl: string;
  documentationUrl: string;
  downloadUrl: string;
  status: ProductStatus;
  featured: boolean;
  displayOrder: number;
  publishedAt?: Date | null;
  createdAt?: Date | null;
  updatedAt?: Date | null;
  createdBy: string;
  updatedBy: string;
}

export interface ProductFormInput {
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  logoUrl: string;
  coverUrl: string;
  galleryUrls: string[];
  videoUrl: string;
  websiteUrl: string;
  demoUrl: string;
  documentationUrl: string;
  downloadUrl: string;
  status: ProductStatus;
  featured: boolean;
  displayOrder: number;
}

export interface ProductCategoryInput {
  name: string;
  slug: string;
  description: string;
  displayOrder: number;
}

export interface AuditLogEntry {
  id: string;
  action: AuditAction;
  entityType: 'product' | 'category' | 'media' | 'system';
  entityId: string;
  entityName: string;
  actorUid: string;
  actorEmail: string;
  summary: string;
  createdAt?: Date | null;
}

export interface AdminProfile {
  uid: string;
  email: string;
  displayName: string;
  role: AdminRole;
  active: boolean;
}

export type AnalyticsEventType = 'page_view' | 'product_view';

export interface AnalyticsEvent {
  id: string;
  type: AnalyticsEventType;
  dateKey: string; // YYYY-MM-DD
  path: string;
  productId: string;
  productName: string;
  sessionHash: string;
  createdAt?: Date | null;
}

export type AnalyticsRangePreset = '7d' | '30d' | '90d' | 'custom';

export type MediaFolder =
  | 'product-logos'
  | 'product-covers'
  | 'product-gallery'
  | 'product-videos';

export interface MediaAssetItem {
  id: string;
  fileName: string;
  folder: MediaFolder;
  kind: 'image' | 'video';
  mimeType: string;
  sizeBytes: number;
  url: string;
  uploadedBy: string;
  uploadedByEmail: string;
  createdAt?: Date | null;
  isBuiltIn?: boolean;
}
