import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { ServiceModal } from './components/ServiceModal';
import { PortfolioModal } from './components/PortfolioModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { PortfolioSection } from './sections/PortfolioSection';
import { ProcessSection } from './sections/ProcessSection';
import { WhyDanipihSection } from './sections/WhyDanipihSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';
import { useLenisSmoothScroll } from './hooks/useLenisSmoothScroll';
import type { ServiceItem } from './data/services';
import type { PortfolioItem } from './data/portfolio';

const SECTION_IDS = [
  'home',
  'about',
  'services',
  'portfolio',
  'process',
  'why-danipih',
  'contact',
];

function mapPortfolioCategoryToService(category: PortfolioItem['category']): string {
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

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedPortfolioItem, setSelectedPortfolioItem] =
    useState<PortfolioItem | null>(null);
  const [contactService, setContactService] = useState<string>('');

  const isModalOpen = Boolean(selectedService || selectedPortfolioItem);
  const lenisRef = useLenisSmoothScroll(isModalOpen);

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

  const scrollToContactWithService = (serviceTitle: string) => {
    setContactService(serviceTitle);
    setSelectedService(null);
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0B] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0B0B0B]"
        >
          Lewati ke konten utama
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ServicesSection
            onSelectService={(service) => setSelectedService(service)}
            onInquireService={scrollToContactWithService}
          />
          <PortfolioSection
            onSelectPortfolioItem={(item) => setSelectedPortfolioItem(item)}
          />
          <ProcessSection />
          <WhyDanipihSection />
          <ContactSection preselectedService={contactService} />
        </main>

        <FooterSection
          onSelectService={(service) => setSelectedService(service)}
        />

        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onInquire={scrollToContactWithService}
        />

        <PortfolioModal
          item={selectedPortfolioItem}
          onClose={() => setSelectedPortfolioItem(null)}
          onDiscuss={(item) =>
            scrollToContactWithService(mapPortfolioCategoryToService(item.category))
          }
        />
      </div>
    </MotionConfig>
  );
}
