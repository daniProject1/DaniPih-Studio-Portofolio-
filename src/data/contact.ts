export interface ContactConfig {
  emailAddress: string;
  emailDisplayLabel: string;
  emailDisplayNote: string;
  whatsappNumber: string;
  whatsappUsername: string;
  whatsappDisplayNote: string;
  responseNote: string;
}

/**
 * Konfigurasi Kontak Resmi Founder DaniPih Studio
 * Khusus saluran langsung Email dan WhatsApp sesuai arahan Founder.
 */
export const CONTACT_CONFIG: ContactConfig = {
  emailAddress: 'daniproject110@gmail.com',
  emailDisplayLabel: 'Kirim Email',
  emailDisplayNote: 'Pertanyaan proyek, kerja sama, dan pengiriman brief langsung',
  whatsappNumber: '6285177163805',
  whatsappUsername: 'DaniPih Studio',
  whatsappDisplayNote: 'Diskusi cepat dan konsultasi awal via WhatsApp',
  responseNote:
    'Alur murni frontend: hubungi langsung lewat WhatsApp atau Email, atau susun ringkasan proyek di bawah untuk membuka pesan siap kirim dari perangkat Anda.',
};
