import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatBriefText,
  validateContactBrief,
} from './contactFormatter';

test('validateContactBrief mendeteksi field kosong dan tidak valid', () => {
  const errors = validateContactBrief({
    name: 'A',
    email: 'bukan-email',
    service: '',
    message: 'Pendek',
  });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.service);
  assert.ok(errors.message);
});

test('validateContactBrief lolos pada input yang valid', () => {
  const errors = validateContactBrief({
    name: 'Nadia Pratama',
    email: 'nadia@contoh.id',
    service: 'Pengembangan Website',
    message: 'Kami ingin membangun website profil perusahaan modern dengan arsitektur statis.',
  });
  assert.deepEqual(errors, {});
});

test('buildMailtoUrl mengodekan email resmi Founder, subjek, dan isi pesan', () => {
  const url = buildMailtoUrl('daniproject110@gmail.com', {
    name: 'Nadia Pratama',
    email: 'nadia@contoh.id',
    service: 'Desain UI/UX',
    message: 'Kami membutuhkan sistem desain antarmuka mode gelap untuk aplikasi web.',
  });
  assert.ok(url.startsWith('mailto:daniproject110%40gmail.com?subject='));
  assert.ok(url.includes('Desain%20UI%2FUX'));
  assert.ok(url.includes('Nadia%20Pratama'));
});

test('buildWhatsAppUrl membentuk tautan wa.me nomor resmi Founder dengan tepat', () => {
  const withFounderPhone = buildWhatsAppUrl('6283133650323');
  assert.ok(withFounderPhone.startsWith('https://wa.me/6283133650323?text='));

  const withFormattedPhone = buildWhatsAppUrl('+62 831-3365-0323');
  assert.ok(withFormattedPhone.startsWith('https://wa.me/6283133650323?text='));
});

test('formatBriefText menghasilkan ringkasan berbahasa Indonesia yang terstruktur', () => {
  const text = formatBriefText({
    name: 'Budi Santoso',
    email: 'budi@contoh.id',
    service: 'AI & Rekayasa Prompt',
    message: 'Membutuhkan kerangka prompt terstruktur untuk dokumentasi internal tim.',
  });
  assert.ok(text.includes('Nama: Budi Santoso'));
  assert.ok(text.includes('Layanan: AI & Rekayasa Prompt'));
});
