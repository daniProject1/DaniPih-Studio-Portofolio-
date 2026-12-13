import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { ServiceModal } from './components/ServiceModal';
import { PortfolioModal } from './components/PortfolioModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProductCatalogSection } from './sections/ProductCatalogSection';
import { PortfolioSection } from './sections/PortfolioSection';
import { ProcessSection } from './sections/ProcessSection';
import { WhyDanipihSection } from './sections/WhyDanipihSection';
import { FaqSection } from './sections/FaqSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';
import { AdminAuthProvider, useAdminAuth } from './admin/AdminAuthContext';
import { AdminLoginView } from './admin/AdminLoginView';
import { AdminDashboardPage } from './admin/AdminDashboardPage';
import { useLenisSmoothScroll } from './hooks/useLenisSmoothScroll';
import { useTheme, type ThemeMode } from './hooks/useTheme';
import { testFirestoreConnection } from './lib/firebase';
import {
  recordProductDetailView,
  recordPublicPageView,
} from './lib/analyticsService';
import type { ServiceItem } from './data/services';
import type { PortfolioItem } from './data/portfolio';
import type { ProductItem } from './types/product';

const SECTION_IDS = [
  'home',
  'about',
  'services',
  'products',
  'portfolio',
  'process',
  'why-danipih',
  'faq',
  'contact',
];

function mapPortfolioCategoryToService(
  category: PortfolioItem['category']
): string {
  switch (category) {
    case 'Website':
      return 'Pengembangan Website';
    case 'UI/UX':
      return 'Desain UI/UX';
    case 'Branding':
      return 'Branding & Desain Grafis';
    case 'Konsep AI':
      return 'AI & Rekayasa Prompt';
    default:
      return 'Pengembangan Website';
  }
}

function isAdminPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

function PublicSiteView({
  theme,
  onToggleTheme,
  onOpenAdmin,
}: {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenAdmin: () => void;
}) {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [selectedPortfolioItem, setSelectedPortfolioItem] =
    useState<PortfolioItem | null>(null);
  const [contactService, setContactService] = useState<string>('');

  const isModalOpen = Boolean(
    selectedService || selectedProduct || selectedPortfolioItem
  );
  const lenisRef = useLenisSmoothScroll(isModalOpen);

  // Catat kunjungan halaman publik (ramah privasi, maks 1x per sesi)
  useEffect(() => {
    void recordPublicPageView('/');
  }, []);

  // Pintasan keyboard privat Alt + Shift + A untuk membuka panel admin tanpa tombol publik
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || !event.shiftKey) return;
      if (event.key.toLowerCase() !== 'a') return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      onOpenAdmin();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenAdmin]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectProduct = (product: ProductItem) => {
    setSelectedProduct(product);
    void recordProductDetailView({
      id: product.id,
      slug: product.slug,
      name: product.name,
    });
  };

  const scrollToContactWithService = (serviceTitle: string) => {
    setContactService(serviceTitle);
    setSelectedService(null);
    setSelectedProduct(null);
    setSelectedPortfolioItem(null);

    window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (!contactEl) return;
      if (lenisRef.current) {
        lenisRef.current.start();
        lenisRef.current.scrollTo(contactEl, { offset: -72, duration: 1.1 });
      } else {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 40);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink transition-colors duration-150">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-contrast"
      >
        Lewati ke konten utama
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onInquireService={scrollToContactWithService}
        />
        <ProductCatalogSection onSelectProduct={handleSelectProduct} />
        <PortfolioSection
          onSelectPortfolioItem={(item) => setSelectedPortfolioItem(item)}
        />
        <ProcessSection />
        <WhyDanipihSection />
        <FaqSection />
        <ContactSection preselectedService={contactService} />
      </main>

      <FooterSection />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquire={scrollToContactWithService}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onDiscuss={() => scrollToContactWithService('Produk Digital')}
      />

      <PortfolioModal
        item={selectedPortfolioItem}
        onClose={() => setSelectedPortfolioItem(null)}
        onDiscuss={(item) =>
          scrollToContactWithService(
            mapPortfolioCategoryToService(item.category)
          )
        }
      />
    </div>
  );
}

function AdminRouteGate({
  pathname,
  theme,
  onToggleTheme,
  onNavigate,
}: {
  pathname: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}) {
  const { authReady, user, isAuthorizedAdmin } = useAdminAuth();

  useEffect(() => {
    if (authReady && user && isAuthorizedAdmin && pathname === '/admin/login') {
      onNavigate('/admin');
    }
  }, [authReady, user, isAuthorizedAdmin, pathname, onNavigate]);

  if (!authReady || !user || !isAuthorizedAdmin) {
    return (
      <AdminLoginView
        theme={theme}
        onToggleTheme={onToggleTheme}
        onNavigatePublic={() => onNavigate('/')}
      />
    );
  }

  return (
    <AdminDashboardPage
      pathname={pathname}
      theme={theme}
      onToggleTheme={onToggleTheme}
      onNavigate={onNavigate}
    />
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    void testFirestoreConnection();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const checkAdminHash = () => {
      if (window.location.hash === '#admin' || window.location.hash === '#/admin') {
        navigate('/admin');
      }
    };
    checkAdminHash();
    window.addEventListener('hashchange', checkAdminHash);
    return () => window.removeEventListener('hashchange', checkAdminHash);
  }, [navigate]);

  const onAdminRoute = isAdminPath(pathname);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AdminAuthProvider>
          {onAdminRoute ? (
            <AdminRouteGate
              pathname={pathname}
              theme={theme}
              onToggleTheme={toggleTheme}
              onNavigate={navigate}
            />
          ) : (
            <PublicSiteView
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenAdmin={() => navigate('/admin')}
            />
          )}
        </AdminAuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
