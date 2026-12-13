import type {
  ProductCategoryInput,
  ProductFormInput,
  ProductItem,
} from '../types/product';

export const PRODUCT_CONSTRAINTS = {
  NAME_MIN: 2,
  NAME_MAX: 100,
  SLUG_MIN: 2,
  SLUG_MAX: 100,
  CATEGORY_NAME_MIN: 2,
  CATEGORY_NAME_MAX: 60,
  CATEGORY_DESC_MAX: 240,
  SHORT_DESC_MIN: 10,
  SHORT_DESC_MAX: 260,
  FULL_DESC_MIN: 20,
  FULL_DESC_MAX: 4000,
  URL_MAX: 2048,
  GALLERY_MAX: 8,
  DISPLAY_ORDER_MIN: 0,
  DISPLAY_ORDER_MAX: 9999,
  IMAGE_MAX_BYTES: 5 * 1024 * 1024, // 5 MB
  VIDEO_MAX_BYTES: 25 * 1024 * 1024, // 25 MB
} as const;

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const DOC_ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const SAFE_URL_PATTERN = /^(https:\/\/[^\s]+|\/assets\/[^\s]+|\/src\/assets\/[^\s]+)$/;

export const ALLOWED_IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'] as const;
export const ALLOWED_IMAGE_MIMES = ['image/png', 'image/jpeg', 'image/webp'] as const;
export const ALLOWED_VIDEO_EXTENSIONS = ['mp4', 'webm'] as const;
export const ALLOWED_VIDEO_MIMES = ['video/mp4', 'video/webm'] as const;

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, PRODUCT_CONSTRAINTS.SLUG_MAX);
}

export function isSafeOptionalUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.length > PRODUCT_CONSTRAINTS.URL_MAX) return false;
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:')
  ) {
    return false;
  }
  return SAFE_URL_PATTERN.test(trimmed);
}

export type ResolvedVideo =
  | { type: 'none' }
  | { type: 'youtube'; embedUrl: string }
  | { type: 'vimeo'; embedUrl: string }
  | { type: 'direct'; srcUrl: string }
  | { type: 'unsupported' };

export function resolveSafeVideoEmbed(rawUrl: string): ResolvedVideo {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { type: 'none' };
  if (!trimmed.startsWith('https://')) return { type: 'unsupported' };

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return {
          type: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
        };
      }
      return { type: 'unsupported' };
    }

    if (
      host === 'www.youtube.com' ||
      host === 'youtube.com' ||
      host === 'www.youtube-nocookie.com'
    ) {
      let id = parsed.searchParams.get('v') ?? '';
      if (!id && parsed.pathname.startsWith('/embed/')) {
        id = parsed.pathname.slice('/embed/'.length).split('/')[0];
      }
      if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return {
          type: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
        };
      }
      return { type: 'unsupported' };
    }

    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const segments = parsed.pathname.split('/').filter(Boolean);
      const id = segments[segments.length - 1] ?? '';
      if (/^\d{4,15}$/.test(id)) {
        return {
          type: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${id}`,
        };
      }
      return { type: 'unsupported' };
    }

    if (/\.(mp4|webm)(\?.*)?$/i.test(parsed.pathname) || host.includes('firebasestorage.googleapis.com')) {
      return { type: 'direct', srcUrl: trimmed };
    }

    return { type: 'unsupported' };
  } catch {
    return { type: 'unsupported' };
  }
}

export interface ProductValidationErrors {
  name?: string;
  slug?: string;
  categoryId?: string;
  shortDescription?: string;
  fullDescription?: string;
  logoUrl?: string;
  coverUrl?: string;
  galleryUrls?: string;
  videoUrl?: string;
  websiteUrl?: string;
  demoUrl?: string;
  documentationUrl?: string;
  downloadUrl?: string;
  displayOrder?: string;
}

export function validateProductInput(
  input: ProductFormInput
): ProductValidationErrors {
  const errors: ProductValidationErrors = {};
  const name = input.name.trim();
  const slug = input.slug.trim();
  const shortDesc = input.shortDescription.trim();
  const fullDesc = input.fullDescription.trim();

  if (
    name.length < PRODUCT_CONSTRAINTS.NAME_MIN ||
    name.length > PRODUCT_CONSTRAINTS.NAME_MAX
  ) {
    errors.name = `Nama produk harus antara ${PRODUCT_CONSTRAINTS.NAME_MIN}–${PRODUCT_CONSTRAINTS.NAME_MAX} karakter.`;
  }

  if (
    slug.length < PRODUCT_CONSTRAINTS.SLUG_MIN ||
    slug.length > PRODUCT_CONSTRAINTS.SLUG_MAX ||
    !SLUG_PATTERN.test(slug)
  ) {
    errors.slug =
      'Slug hanya boleh huruf kecil, angka, dan tanda hubung (contoh: ui-kit-monokrom).';
  }

  if (!input.categoryId.trim() || !DOC_ID_PATTERN.test(input.categoryId.trim())) {
    errors.categoryId = 'Pilih kategori produk yang valid.';
  }

  if (
    shortDesc.length < PRODUCT_CONSTRAINTS.SHORT_DESC_MIN ||
    shortDesc.length > PRODUCT_CONSTRAINTS.SHORT_DESC_MAX
  ) {
    errors.shortDescription = `Ringkasan produk harus antara ${PRODUCT_CONSTRAINTS.SHORT_DESC_MIN}–${PRODUCT_CONSTRAINTS.SHORT_DESC_MAX} karakter.`;
  }

  if (
    fullDesc.length < PRODUCT_CONSTRAINTS.FULL_DESC_MIN ||
    fullDesc.length > PRODUCT_CONSTRAINTS.FULL_DESC_MAX
  ) {
    errors.fullDescription = `Deskripsi lengkap harus antara ${PRODUCT_CONSTRAINTS.FULL_DESC_MIN}–${PRODUCT_CONSTRAINTS.FULL_DESC_MAX} karakter.`;
  }

  const urlChecks: Array<[keyof ProductValidationErrors, string, string]> = [
    ['logoUrl', input.logoUrl, 'URL logo'],
    ['coverUrl', input.coverUrl, 'URL cover'],
    ['videoUrl', input.videoUrl, 'URL video'],
    ['websiteUrl', input.websiteUrl, 'Tautan website'],
    ['demoUrl', input.demoUrl, 'Tautan demo'],
    ['documentationUrl', input.documentationUrl, 'Tautan dokumentasi'],
    ['downloadUrl', input.downloadUrl, 'Tautan unduhan'],
  ];

  for (const [key, value, label] of urlChecks) {
    if (!isSafeOptionalUrl(value)) {
      errors[key] = `${label} harus berupa tautan https:// atau jalur aset lokal yang aman.`;
    }
  }

  if (input.videoUrl.trim() && !errors.videoUrl) {
    const resolved = resolveSafeVideoEmbed(input.videoUrl);
    if (resolved.type === 'unsupported') {
      errors.videoUrl =
        'Video hanya mendukung tautan YouTube, Vimeo, atau file HTTPS (.mp4 / .webm).';
    }
  }

  const cleanedGallery = input.galleryUrls.map((u) => u.trim()).filter(Boolean);
  if (cleanedGallery.length > PRODUCT_CONSTRAINTS.GALLERY_MAX) {
    errors.galleryUrls = `Galeri maksimal berisi ${PRODUCT_CONSTRAINTS.GALLERY_MAX} gambar.`;
  } else if (cleanedGallery.some((u) => !isSafeOptionalUrl(u))) {
    errors.galleryUrls =
      'Semua tautan galeri harus berupa URL https:// atau aset lokal yang valid.';
  }

  if (
    !Number.isFinite(input.displayOrder) ||
    input.displayOrder < PRODUCT_CONSTRAINTS.DISPLAY_ORDER_MIN ||
    input.displayOrder > PRODUCT_CONSTRAINTS.DISPLAY_ORDER_MAX
  ) {
    errors.displayOrder = `Urutan tampil harus angka ${PRODUCT_CONSTRAINTS.DISPLAY_ORDER_MIN}–${PRODUCT_CONSTRAINTS.DISPLAY_ORDER_MAX}.`;
  }

  return errors;
}

export interface CategoryValidationErrors {
  name?: string;
  slug?: string;
  description?: string;
  displayOrder?: string;
}

export function validateCategoryInput(
  input: ProductCategoryInput
): CategoryValidationErrors {
  const errors: CategoryValidationErrors = {};
  const name = input.name.trim();
  const slug = input.slug.trim();

  if (
    name.length < PRODUCT_CONSTRAINTS.CATEGORY_NAME_MIN ||
    name.length > PRODUCT_CONSTRAINTS.CATEGORY_NAME_MAX
  ) {
    errors.name = `Nama kategori harus ${PRODUCT_CONSTRAINTS.CATEGORY_NAME_MIN}–${PRODUCT_CONSTRAINTS.CATEGORY_NAME_MAX} karakter.`;
  }

  if (
    slug.length < 2 ||
    slug.length > 60 ||
    !SLUG_PATTERN.test(slug)
  ) {
    errors.slug = 'Slug kategori hanya boleh huruf kecil, angka, dan tanda hubung.';
  }

  if (input.description.trim().length > PRODUCT_CONSTRAINTS.CATEGORY_DESC_MAX) {
    errors.description = `Deskripsi kategori maksimal ${PRODUCT_CONSTRAINTS.CATEGORY_DESC_MAX} karakter.`;
  }

  if (
    !Number.isFinite(input.displayOrder) ||
    input.displayOrder < 0 ||
    input.displayOrder > 999
  ) {
    errors.displayOrder = 'Urutan kategori harus angka 0–999.';
  }

  return errors;
}

export interface MediaFileValidationResult {
  valid: boolean;
  error?: string;
  extension?: string;
}

export function validateMediaUploadMetadata(
  fileName: string,
  mimeType: string,
  sizeBytes: number,
  kind: 'image' | 'video'
): MediaFileValidationResult {
  const cleanName = fileName.trim();
  if (!cleanName || cleanName.includes('..') || cleanName.includes('/') || cleanName.includes('\\')) {
    return { valid: false, error: 'Nama file tidak valid.' };
  }

  const ext = cleanName.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'svg' || ext === 'html' || ext === 'htm' || ext === 'exe' || ext === 'js' || ext === 'sh') {
    return {
      valid: false,
      error: 'Format file tersebut ditolak demi keamanan (SVG/skrip/eksekusi tidak diizinkan).',
    };
  }

  if (kind === 'image') {
    if (!(ALLOWED_IMAGE_EXTENSIONS as readonly string[]).includes(ext)) {
      return { valid: false, error: 'Gambar harus berformat PNG, JPG, JPEG, atau WebP.' };
    }
    if (mimeType && !(ALLOWED_IMAGE_MIMES as readonly string[]).includes(mimeType)) {
      return { valid: false, error: 'Tipe MIME gambar tidak didukung.' };
    }
    if (sizeBytes <= 0 || sizeBytes > PRODUCT_CONSTRAINTS.IMAGE_MAX_BYTES) {
      return { valid: false, error: 'Ukuran gambar maksimal 5 MB.' };
    }
    return { valid: true, extension: ext };
  }

  if (!(ALLOWED_VIDEO_EXTENSIONS as readonly string[]).includes(ext)) {
    return { valid: false, error: 'Video harus berformat MP4 atau WebM.' };
  }
  if (mimeType && !(ALLOWED_VIDEO_MIMES as readonly string[]).includes(mimeType)) {
    return { valid: false, error: 'Tipe MIME video tidak didukung.' };
  }
  if (sizeBytes <= 0 || sizeBytes > PRODUCT_CONSTRAINTS.VIDEO_MAX_BYTES) {
    return { valid: false, error: 'Ukuran video maksimal 25 MB.' };
  }
  return { valid: true, extension: ext };
}

/**
 * Verifies binary file signature (magic bytes) so browser Content-Type spoofing is blocked.
 */
export function verifyFileMagicBytes(bytes: Uint8Array, extension: string): boolean {
  if (bytes.length < 12) return false;
  const ext = extension.toLowerCase();

  if (ext === 'png') {
    return (
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47
    );
  }
  if (ext === 'jpg' || ext === 'jpeg') {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (ext === 'webp') {
    return (
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }
  if (ext === 'mp4') {
    // ISO Base Media 'ftyp' box at offset 4
    return (
      bytes[4] === 0x66 &&
      bytes[5] === 0x74 &&
      bytes[6] === 0x79 &&
      bytes[7] === 0x70
    );
  }
  if (ext === 'webm') {
    // EBML header 1A 45 DF A3
    return (
      bytes[0] === 0x1a &&
      bytes[1] === 0x45 &&
      bytes[2] === 0xdf &&
      bytes[3] === 0xa3
    );
  }
  return false;
}

export type PublicCatalogSort = 'featured' | 'newest' | 'name';

export function filterAndSortPublicProducts(
  items: ProductItem[],
  options: {
    categoryId?: string;
    search?: string;
    sort?: PublicCatalogSort;
  }
): ProductItem[] {
  const queryText = (options.search ?? '').trim().toLowerCase();
  const categoryId = options.categoryId ?? 'all';
  const sort = options.sort ?? 'featured';

  const publishedOnly = items.filter((item) => item.status === 'published');

  const filtered = publishedOnly.filter((item) => {
    if (categoryId !== 'all' && item.categoryId !== categoryId) {
      return false;
    }
    if (!queryText) return true;
    return (
      item.name.toLowerCase().includes(queryText) ||
      item.shortDescription.toLowerCase().includes(queryText) ||
      item.categoryName.toLowerCase().includes(queryText)
    );
  });

  return [...filtered].sort((a, b) => {
    if (sort === 'name') {
      return a.name.localeCompare(b.name, 'id');
    }
    if (sort === 'newest') {
      const aTime = a.publishedAt?.getTime() ?? a.createdAt?.getTime() ?? 0;
      const bTime = b.publishedAt?.getTime() ?? b.createdAt?.getTime() ?? 0;
      return bTime - aTime;
    }
    // featured first, then displayOrder ascending
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    return a.displayOrder - b.displayOrder;
  });
}
