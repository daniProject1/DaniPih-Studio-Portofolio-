import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#292929] bg-[#0B0B0B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zona 1: Logo resmi DaniPih Studio */}
        <a
          href="#home"
          aria-label="Beranda DaniPih Studio"
          onClick={handleLinkClick}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-sm py-1 transition-opacity duration-150 hover:opacity-85"
        >
          <BrandLogo size="md" />
        </a>

        {/* Zona 2: 5 tautan navigasi satu baris */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#B8B8B8] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px bg-white transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zona 3: 1 CTA utama desktop + tombol menu seluler */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-[#0B0B0B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5E5E5]"
          >
            Hubungi Kami
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#292929] bg-[#151515] text-white transition-colors duration-150 hover:bg-[#222222] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Navigasi Seluler & Tablet */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Navigasi seluler"
          className="border-t border-[#292929] bg-[#0B0B0B] px-5 py-6 sm:px-8 lg:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between border-b border-[#1E1E1E] py-3 text-base font-medium transition-colors duration-150 ${
                    isActive ? 'text-white' : 'text-[#B8B8B8] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs text-[#949494]">Aktif</span>
                  )}
                </a>
              );
            })}
            <div className="pt-5">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-medium text-[#0B0B0B] transition-colors duration-150 hover:bg-[#E5E5E5]"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
