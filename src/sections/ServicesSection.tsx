import {
  ArrowUpRight,
  Box,
  Check,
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
  const leadService = SERVICES[0];
  const secondaryFeatured = SERVICES[1];
  const coreServices = SERVICES.slice(2);
  const LeadIcon = SERVICE_ICONS[leadService.id] ?? Globe;
  const SecondIcon = SERVICE_ICONS[secondaryFeatured.id] ?? LayoutGrid;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-hairline bg-canvas py-20 transition-colors duration-150 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-hairline pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-ink-subtle">Layanan</p>
            <SplitHeading
              as="h2"
              id="services-heading"
              text="Lima bidang layanan terfokus, dikerjakan dengan ketelitian arsitektural."
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            Ringkasan informasi kapabilitas studio. Setiap kerja sama dirumuskan
            secara khusus dengan pengawasan langsung dari founder.
          </p>
        </div>

        {/* Baris 1 Asimetris (7/5): Layanan Utama dengan Preview Deliverables + Layanan 02 */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <MotionCard
            delay={0}
            className="group flex h-full flex-col justify-between rounded-lg border border-hairline bg-surface p-6 transition-colors duration-200 hover:border-hairline-strong sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-canvas text-ink transition-colors duration-200 group-hover:border-hairline-strong">
                  <LeadIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-display text-sm font-medium text-ink-subtle tabular-nums">
                  {leadService.number} · Layanan Utama
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-6">
                  <ServiceDiagram type={leadService.diagramType} />
                </div>
                <div className="md:col-span-6">
                  <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {leadService.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {leadService.shortDescription}
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-hairline pt-5 sm:grid-cols-2">
                {leadService.deliverables.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
              <button
                type="button"
                onClick={() => onSelectService(leadService)}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-ink-secondary"
              >
                <span>Lihat detail cakupan</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onInquireService(leadService.title)}
                className="inline-flex min-h-[44px] items-center rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast whitespace-nowrap transition-colors duration-150 hover:bg-accent-hover"
              >
                Tanya Layanan
              </button>
            </div>
          </MotionCard>

          <MotionCard
            delay={0.07}
            className="group flex h-full flex-col justify-between rounded-lg border border-hairline bg-surface p-6 transition-colors duration-200 hover:border-hairline-strong sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-canvas text-ink transition-colors duration-200 group-hover:border-hairline-strong">
                  <SecondIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-display text-sm font-medium text-ink-subtle tabular-nums">
                  {secondaryFeatured.number}
                </span>
              </div>

              <div className="mt-6">
                <ServiceDiagram type={secondaryFeatured.diagramType} />
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {secondaryFeatured.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {secondaryFeatured.shortDescription}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
              <button
                type="button"
                onClick={() => onSelectService(secondaryFeatured)}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-ink-secondary"
              >
                <span>Lihat detail cakupan</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onInquireService(secondaryFeatured.title)}
                className="inline-flex min-h-[44px] items-center rounded-md border border-hairline bg-canvas px-4 py-2 text-xs font-medium text-ink-secondary whitespace-nowrap transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
              >
                Tanya Layanan
              </button>
            </div>
          </MotionCard>
        </div>

        {/* Baris 2: Tiga Kartu Layanan Inti */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Box;
            return (
              <MotionCard
                key={service.id}
                delay={index * 0.06}
                className="group flex h-full flex-col justify-between rounded-lg border border-hairline bg-surface p-6 transition-colors duration-200 hover:border-hairline-strong"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-canvas text-ink transition-colors duration-200 group-hover:border-hairline-strong">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-medium text-ink-subtle tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <div className="mt-5">
                    <ServiceDiagram type={service.diagramType} />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink transition-colors duration-150 hover:text-ink-secondary"
                  >
                    <span>Lihat detail cakupan</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-hairline bg-canvas px-3.5 py-2 text-xs font-medium text-ink-secondary whitespace-nowrap transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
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
