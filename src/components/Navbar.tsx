import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-hairline bg-canvas/90 backdrop-blur-xl'
          : 'border-b border-transparent bg-canvas/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zona 1: Logo resmi DaniPih Studio */}
        <a
          href="#home"
          aria-label="Beranda DaniPih Studio"
          onClick={handleLinkClick}
          className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-md py-1 transition-opacity duration-150 hover:opacity-85"
        >
          <BrandLogo size="md" />
        </a>

        {/* Zona 2: Tautan navigasi satu baris dengan kontras halus */}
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
                className={`group relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-ink transition-opacity duration-200 ${
                    isActive
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-45'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zona 3: 1 CTA utama + menu seluler (tanpa tombol admin di area publik) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden lg:inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-contrast whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent-hover"
          >
            <span>Hubungi Kami</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={
              mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline bg-surface text-ink transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated lg:hidden"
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
          className="border-t border-hairline bg-canvas/98 px-5 py-6 backdrop-blur-xl sm:px-8 lg:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[48px] items-center justify-between border-b border-hairline py-3.5 text-base font-medium transition-colors duration-150 ${
                    isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {isActive && (
                    <span className="text-xs font-medium text-ink-subtle">
                      Aktif
                    </span>
                  )}
                </a>
              );
            })}
            <div className="pt-6">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-accent-solid px-5 py-3 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
              >
                <span>Hubungi Kami</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
