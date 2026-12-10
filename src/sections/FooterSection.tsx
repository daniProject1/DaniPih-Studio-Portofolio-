import { BRAND_INFO, NAV_ITEMS } from '../data/siteContent';
import { SERVICES, type ServiceItem } from '../data/services';
import { CONTACT_CONFIG } from '../data/contact';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactFormatter';
import { BrandLogo } from '../components/BrandLogo';

interface FooterSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function FooterSection({ onSelectService }: FooterSectionProps) {
  return (
    <footer className="bg-[#0B0B0B] pt-16 pb-12">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Kolom Merek */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label="Beranda DaniPih Studio"
              className="inline-flex items-center rounded-sm transition-opacity duration-150 hover:opacity-85"
            >
              <BrandLogo size="md" />
            </a>
            <p className="mt-4 max-w-xs text-sm font-medium text-[#E5E5E5]">
              {BRAND_INFO.tagline}
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#949494]">
              {BRAND_INFO.category}
            </p>
          </div>

          {/* Kolom Navigasi */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8B8B8]">
              <li>
                <a
                  href="#home"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Beranda
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="transition-colors duration-150 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom Layanan */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white">Layanan</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8B8B8]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={() => onSelectService(service)}
                    className="transition-colors duration-150 hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom Kontak (Hanya WhatsApp & Email) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white">Kontak Langsung</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8B8B8]">
              <li>
                <a
                  href={buildWhatsAppUrl(CONTACT_CONFIG.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-white tabular-nums"
                >
                  WhatsApp: {CONTACT_CONFIG.whatsappFormattedDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildMailtoUrl(CONTACT_CONFIG.emailAddress)}
                  className="break-all transition-colors duration-150 hover:text-white"
                >
                  {CONTACT_CONFIG.emailAddress}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#292929] pt-8 text-xs text-[#949494] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {BRAND_INFO.copyrightYear} {BRAND_INFO.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>{BRAND_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
