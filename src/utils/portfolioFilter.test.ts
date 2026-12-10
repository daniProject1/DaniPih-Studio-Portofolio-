import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolio';
import { filterPortfolioItems, getPortfolioCategoryCounts } from './portfolioFilter';

test('filterPortfolioItems mengembalikan seluruh item saat kategori Semua', () => {
  const result = filterPortfolioItems(PORTFOLIO_ITEMS, 'Semua');
  assert.equal(result.length, PORTFOLIO_ITEMS.length);
  assert.notEqual(result, PORTFOLIO_ITEMS);
});

test('filterPortfolioItems menyaring akurat untuk setiap kategori', () => {
  const websites = filterPortfolioItems(PORTFOLIO_ITEMS, 'Website');
  assert.ok(websites.length > 0);
  assert.ok(websites.every((item) => item.category === 'Website'));

  const uiux = filterPortfolioItems(PORTFOLIO_ITEMS, 'UI/UX');
  assert.ok(uiux.length > 0);
  assert.ok(uiux.every((item) => item.category === 'UI/UX'));

  const branding = filterPortfolioItems(PORTFOLIO_ITEMS, 'Branding');
  assert.ok(branding.length > 0);
  assert.ok(branding.every((item) => item.category === 'Branding'));

  const aiConcepts = filterPortfolioItems(PORTFOLIO_ITEMS, 'Konsep AI');
  assert.ok(aiConcepts.length > 0);
  assert.ok(aiConcepts.every((item) => item.category === 'Konsep AI'));
});

test('getPortfolioCategoryCounts menjumlahkan sub-kategori sama dengan total Semua', () => {
  const counts = getPortfolioCategoryCounts(PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES);
  assert.equal(counts.Semua, PORTFOLIO_ITEMS.length);
  const subSum = counts.Website + counts['UI/UX'] + counts.Branding + counts['Konsep AI'];
  assert.equal(subSum, counts.Semua);
});

test('setiap item portofolio memiliki klasifikasi transparan yang valid', () => {
  const allowed = new Set([
    'Proyek Selesai',
    'Eksperimen Internal',
    'Konsep Demo',
    'Konsep Desain Belum Dibangun',
  ]);
  for (const item of PORTFOLIO_ITEMS) {
    assert.ok(allowed.has(item.classification), `Klasifikasi tidak dikenali: ${item.classification}`);
  }
});
