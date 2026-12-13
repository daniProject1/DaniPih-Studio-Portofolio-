import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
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
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/92 backdrop-blur-md transition-colors duration-150">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zona 1: Logo resmi DaniPih Studio */}
        <a
          href="#home"
          aria-label="Beranda DaniPih Studio"
          onClick={handleLinkClick}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-sm py-1 transition-opacity duration-150 hover:opacity-85"
        >
          <BrandLogo size="md" />
        </a>

        {/* Zona 2: Tautan navigasi satu baris */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-6"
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
                    ? 'text-ink'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px bg-ink transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zona 3: Toggle Tema Dark/Light + 1 CTA utama + menu seluler (tanpa tombol login admin di situs publik) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            data-testid="theme-toggle"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Aktifkan Mode Terang'
                : 'Aktifkan Mode Gelap'
            }
            aria-pressed={theme === 'light'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center rounded-md bg-accent-solid px-4 py-2 text-sm font-medium text-accent-contrast whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent-hover"
          >
            Hubungi Kami
          </a>

          <button
            type="button"
            aria-label={
              mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline bg-surface text-ink transition-colors duration-150 hover:bg-elevated lg:hidden"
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
          className="border-t border-hairline bg-canvas px-5 py-6 sm:px-8 lg:hidden"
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
                  className={`flex min-h-[44px] items-center justify-between border-b border-hairline py-3 text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-ink'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs text-ink-subtle">Aktif</span>
                  )}
                </a>
              );
            })}
            <div className="pt-5">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-accent-solid px-5 py-3 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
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
