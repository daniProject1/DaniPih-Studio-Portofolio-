import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterAndSortPublicProducts,
  isSafeOptionalUrl,
  resolveSafeVideoEmbed,
  slugifyText,
  validateCategoryInput,
  validateMediaUploadMetadata,
  validateProductInput,
  verifyFileMagicBytes,
} from './productValidation';
import type { ProductItem } from '../types/product';

test('slugifyText menghasilkan slug ramah URL yang valid', () => {
  assert.equal(slugifyText('DaniPih UI Kit — Monokrom 2026!'), 'danipih-ui-kit-monokrom-2026');
  assert.equal(slugifyText('  Sistem Prompt AI  '), 'sistem-prompt-ai');
});

test('isSafeOptionalUrl menolak skema berbahaya dan mengizinkan https serta aset lokal', () => {
  assert.equal(isSafeOptionalUrl(''), true);
  assert.equal(isSafeOptionalUrl('https://danipih.studio/demo'), true);
  assert.equal(isSafeOptionalUrl('/assets/aistudio/01-ikon-app_9dbc48f5.png'), true);
  assert.equal(isSafeOptionalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeOptionalUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeOptionalUrl('http://insecure.example.com'), false);
});

test('resolveSafeVideoEmbed hanya mengizinkan YouTube, Vimeo, dan direct MP4/WebM HTTPS', () => {
  const yt = resolveSafeVideoEmbed('https://youtu.be/dQw4w9WgXcQ');
  assert.equal(yt.type, 'youtube');
  const vimeo = resolveSafeVideoEmbed('https://vimeo.com/123456789');
  assert.equal(vimeo.type, 'vimeo');
  const mp4 = resolveSafeVideoEmbed('https://cdn.example.com/demo.mp4');
  assert.equal(mp4.type, 'direct');
  const evil = resolveSafeVideoEmbed('https://evil.example.com/iframe');
  assert.equal(evil.type, 'unsupported');
});

test('validateProductInput memblokir payload tidak valid dan meloloskan payload valid', () => {
  const invalid = validateProductInput({
    name: 'A',
    slug: 'INVALID SLUG!',
    categoryId: '',
    categoryName: '',
    shortDescription: 'Pendek',
    fullDescription: 'Terlalu pendek',
    logoUrl: 'javascript:alert(1)',
    coverUrl: '',
    galleryUrls: [],
    videoUrl: 'https://unknown-host.example/vid',
    websiteUrl: '',
    demoUrl: '',
    documentationUrl: '',
    downloadUrl: '',
    status: 'draft',
    featured: false,
    displayOrder: -1,
  });
  assert.ok(invalid.name);
  assert.ok(invalid.slug);
  assert.ok(invalid.categoryId);
  assert.ok(invalid.shortDescription);
  assert.ok(invalid.fullDescription);
  assert.ok(invalid.logoUrl);
  assert.ok(invalid.videoUrl);
  assert.ok(invalid.displayOrder);

  const valid = validateProductInput({
    name: 'DaniPih Monochrome UI Kit',
    slug: 'danipih-monochrome-ui-kit',
    categoryId: 'cat-ui-kit',
    categoryName: 'Template & UI Kit',
    shortDescription: 'Sistem komponen antarmuka monokrom untuk tim produk modern.',
    fullDescription:
      'Kumpulan token desain, komponen aksesibel, dan panduan tata letak responsif bergaya korporat modern.',
    logoUrl: '/assets/aistudio/01-ikon-app_9dbc48f5.png',
    coverUrl: '/src/assets/images/portfolio_uiux_system_1796894579633.jpg',
    galleryUrls: ['/src/assets/images/portfolio_corporate_web_1796894607033.jpg'],
    videoUrl: '',
    websiteUrl: 'https://danipih.studio',
    demoUrl: '',
    documentationUrl: '',
    downloadUrl: '',
    status: 'published',
    featured: true,
    displayOrder: 1,
  });
  assert.deepEqual(valid, {});
});

test('validateCategoryInput memeriksa nama, slug, dan urutan', () => {
  assert.ok(
    validateCategoryInput({
      name: 'A',
      slug: 'Bad Slug',
      description: '',
      displayOrder: 1000,
    }).name
  );
  assert.deepEqual(
    validateCategoryInput({
      name: 'Sistem Prompt AI',
      slug: 'sistem-prompt-ai',
      description: 'Kerangka kerja prompt siap pakai.',
      displayOrder: 2,
    }),
    {}
  );
});

test('validateMediaUploadMetadata & verifyFileMagicBytes menolak SVG/executable dan memeriksa byte asli', () => {
  assert.equal(
    validateMediaUploadMetadata('payload.svg', 'image/svg+xml', 1024, 'image').valid,
    false
  );
  assert.equal(
    validateMediaUploadMetadata('../secret.png', 'image/png', 1024, 'image').valid,
    false
  );
  assert.equal(
    validateMediaUploadMetadata('cover.png', 'image/png', 1024, 'image').valid,
    true
  );

  const pngHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  assert.equal(verifyFileMagicBytes(pngHeader, 'png'), true);
  assert.equal(verifyFileMagicBytes(new Uint8Array([0x3c, 0x73, 0x76, 0x67, 0, 0, 0, 0, 0, 0, 0, 0]), 'png'), false);
});

test('filterAndSortPublicProducts selalu menyaring draft dan archived dari publik', () => {
  const base: Omit<ProductItem, 'id' | 'name' | 'status' | 'featured' | 'displayOrder'> = {
    slug: 'produk-uji',
    categoryId: 'cat-1',
    categoryName: 'UI Kit',
    shortDescription: 'Ringkasan produk uji untuk katalog.',
    fullDescription: 'Deskripsi lengkap produk uji untuk katalog publik.',
    logoUrl: '',
    coverUrl: '',
    galleryUrls: [],
    videoUrl: '',
    websiteUrl: '',
    demoUrl: '',
    documentationUrl: '',
    downloadUrl: '',
    createdBy: 'u1',
    updatedBy: 'u1',
  };

  const result = filterAndSortPublicProducts(
    [
      { ...base, id: '1', name: 'Draft Item', status: 'draft', featured: true, displayOrder: 0 },
      { ...base, id: '2', name: 'Archived Item', status: 'archived', featured: true, displayOrder: 0 },
      { ...base, id: '3', name: 'Beta Public', status: 'published', featured: false, displayOrder: 1 },
      { ...base, id: '4', name: 'Alpha Featured', status: 'published', featured: true, displayOrder: 2 },
    ],
    { sort: 'featured' }
  );

  assert.equal(result.length, 2);
  assert.equal(result[0].id, '4');
  assert.equal(result[1].id, '3');
});
