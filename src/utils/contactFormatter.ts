export interface ContactBriefInput {
  name: string;
  email: string;
  service: string;
  message: string;
}

export interface ContactBriefErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactBrief(input: ContactBriefInput): ContactBriefErrors {
  const errors: ContactBriefErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedService = input.service.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Mohon masukkan nama Anda (minimal 2 karakter).';
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Mohon masukkan alamat email yang valid.';
  }
  if (!trimmedService) {
    errors.service = 'Mohon pilih bidang layanan yang diminati.';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Mohon tuliskan ringkasan kebutuhan proyek (minimal 10 karakter).';
  }

  return errors;
}

export function formatBriefText(input: ContactBriefInput): string {
  return [
    'Permintaan Proyek — DaniPih Studio',
    '----------------------------------',
    `Nama: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Layanan: ${input.service.trim()}`,
    '',
    'Ringkasan Proyek:',
    input.message.trim(),
  ].join('\n');
}

export function buildMailtoUrl(recipientEmail: string, input?: ContactBriefInput): string {
  const subject = input
    ? `Diskusi Proyek: ${input.service.trim()} — ${input.name.trim()}`
    : 'Diskusi Proyek — DaniPih Studio';
  const body = input
    ? formatBriefText(input)
    : 'Halo DaniPih Studio,\n\nSaya ingin berdiskusi mengenai rencana proyek digital bersama tim Anda.\n';

  return `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppUrl(phoneDigits: string, input?: ContactBriefInput): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const text = input
    ? formatBriefText(input)
    : 'Halo DaniPih Studio, saya ingin berdiskusi mengenai proyek digital bersama tim Anda.';
  const base = cleanDigits ? `https://wa.me/${cleanDigits}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(text)}`;
}
