import { ArrowUpRight, Mail } from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS } from '../data/siteContent';
import { SERVICES } from '../data/services';
import { CONTACT_CONFIG } from '../data/contact';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactFormatter';
import { BrandLogo } from '../components/BrandLogo';

function WhatsAppFooterIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"
      />
    </svg>
  );
}

export function FooterSection() {
  const directWhatsApp = buildWhatsAppUrl(CONTACT_CONFIG.whatsappNumber);
  const directMailto = buildMailtoUrl(CONTACT_CONFIG.emailAddress);

  return (
    <footer className="bg-canvas pt-16 pb-12">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-hairline pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Kolom 1: Identitas Resmi Studio */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#home"
              aria-label="Kembali ke atas — DaniPih Studio"
              className="inline-flex items-center rounded-md py-1 transition-opacity duration-150 hover:opacity-85"
            >
              <BrandLogo size="md" />
            </a>
            <p className="mt-4 max-w-xs font-display text-sm font-medium text-ink">
              {BRAND_INFO.tagline}
            </p>
            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-ink-subtle">
              Studio kreatif digital independen yang berfokus pada kejelasan
              arsitektur, desain antarmuka presisi, dan alur kerja AI yang
              terukur.
            </p>
          </div>

          {/* Kolom 2: Navigasi Situs */}
          <div className="lg:col-span-2">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-subtle">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex py-0.5 text-sm text-ink-secondary transition-colors duration-150 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: 5 Layanan Inti */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-subtle">
              Layanan
            </p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="inline-flex py-0.5 text-sm text-ink-secondary transition-colors duration-150 hover:text-ink"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 4: Kontak Langsung (Ikon + Nama/Label tanpa menampilkan nomor/email mentah) */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-subtle">
              Kontak Langsung
            </p>
            <div className="mt-4 space-y-3">
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hubungi DaniPih Studio melalui WhatsApp"
                className="group flex min-h-[44px] items-center justify-between gap-3 rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
              >
                <span className="flex items-center gap-2.5">
                  <WhatsAppFooterIcon className="h-4 w-4 text-ink" />
                  <span className="font-medium">
                    {CONTACT_CONFIG.whatsappUsername}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </a>

              <a
                href={directMailto}
                aria-label="Kirim email ke DaniPih Studio"
                className="group flex min-h-[44px] items-center justify-between gap-3 rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-ink" aria-hidden="true" />
                  <span className="font-medium">
                    {CONTACT_CONFIG.emailDisplayLabel}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Baris Bawah Quiet Legal & Brand */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name}. Seluruh hak cipta
            dilindungi.
          </p>
          <p>{BRAND_INFO.category}</p>
        </div>
      </div>
    </footer>
  );
}
