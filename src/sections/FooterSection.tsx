import { BRAND_INFO } from '../data/siteContent';
import { BrandLogo } from '../components/BrandLogo';

export function FooterSection() {
  return (
    <footer className="bg-canvas py-12 transition-colors duration-150 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <a
            href="#home"
            aria-label="Kembali ke atas — DaniPih Studio"
            className="group inline-flex flex-col items-center gap-3 rounded-md px-4 py-2 transition-opacity duration-150 hover:opacity-85"
          >
            <BrandLogo size="md" />
            <span className="font-display text-base font-semibold tracking-tight text-ink">
              {BRAND_INFO.name}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
