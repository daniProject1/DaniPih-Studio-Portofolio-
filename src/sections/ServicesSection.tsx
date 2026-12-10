import {
  ArrowUpRight,
  Box,
  Cpu,
  Globe,
  LayoutGrid,
  PenTool,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';
import { ServiceDiagram } from '../components/ServiceDiagram';
import { SplitHeading } from '../components/SplitHeading';
import { MotionCard } from '../components/MotionCard';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onInquireService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Globe> = {
  'website-development': Globe,
  'ui-ux-design': LayoutGrid,
  'branding-graphic-design': PenTool,
  'ai-prompt-engineering': Cpu,
  'digital-products': Box,
};

export function ServicesSection({
  onSelectService,
  onInquireService,
}: ServicesSectionProps) {
  const featuredServices = SERVICES.slice(0, 2);
  const coreServices = SERVICES.slice(2);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#292929] bg-[#0B0B0B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-[#292929] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#949494]">Layanan</p>
            <SplitHeading
              as="h2"
              id="services-heading"
              text="Lima bidang layanan terfokus, dikerjakan dengan ketelitian arsitektural."
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8B8B8]">
            Ringkasan informasi kapabilitas studio. Setiap kerja sama dirumuskan
            secara khusus dengan pengawasan langsung dari founder.
          </p>
        </div>

        {/* Baris 1: Dua Kartu Layanan Utama dengan Motion Entrance + Hover */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Globe;
            return (
              <MotionCard
                key={service.id}
                delay={index * 0.06}
                className="group flex h-full flex-col justify-between rounded-lg border border-[#292929] bg-[#151515] p-6 transition-colors duration-200 hover:border-[#4A4A4A] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#292929] bg-[#0B0B0B] text-white transition-colors duration-200 group-hover:border-[#4A4A4A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-medium text-[#949494] tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <div className="mt-6">
                    <ServiceDiagram type={service.diagramType} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B8B8B8] sm:text-base">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#292929] pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-white transition-colors duration-150 hover:text-[#B8B8B8]"
                  >
                    <span>Lihat detail cakupan</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[#292929] bg-[#0B0B0B] px-4 py-2 text-xs font-medium text-[#B8B8B8] whitespace-nowrap transition-colors duration-150 hover:border-[#4A4A4A] hover:text-white"
                  >
                    Tanya Layanan
                  </button>
                </div>
              </MotionCard>
            );
          })}
        </div>

        {/* Baris 2: Tiga Kartu Layanan Inti dengan Motion Entrance + Hover */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Box;
            return (
              <MotionCard
                key={service.id}
                delay={index * 0.06}
                className="group flex h-full flex-col justify-between rounded-lg border border-[#292929] bg-[#151515] p-6 transition-colors duration-200 hover:border-[#4A4A4A]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#292929] bg-[#0B0B0B] text-white transition-colors duration-200 group-hover:border-[#4A4A4A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-medium text-[#949494] tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <div className="mt-5">
                    <ServiceDiagram type={service.diagramType} />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8B8B8]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#292929] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-white transition-colors duration-150 hover:text-[#B8B8B8]"
                  >
                    <span>Lihat detail cakupan</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[#292929] bg-[#0B0B0B] px-3.5 py-2 text-xs font-medium text-[#B8B8B8] whitespace-nowrap transition-colors duration-150 hover:border-[#4A4A4A] hover:text-white"
                  >
                    Tanya Layanan
                  </button>
                </div>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
