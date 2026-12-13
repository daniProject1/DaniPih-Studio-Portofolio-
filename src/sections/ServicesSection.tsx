import {
  ArrowUpRight,
  Box,
  Check,
  Cpu,
  Globe,
  LayoutGrid,
  PenTool,
} from 'lucide-react';
import {
  SERVICE_GROUPS,
  SERVICES,
  type ServiceGroupId,
  type ServiceItem,
} from '../data/services';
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

function getCardSpanClasses(groupId: ServiceGroupId, serviceId: string): {
  colSpan: string;
  isWide: boolean;
} {
  if (groupId === 'brand-visual-design') {
    return { colSpan: 'lg:col-span-12', isWide: true };
  }
  if (groupId === 'digital-experience') {
    return serviceId === 'website-development'
      ? { colSpan: 'lg:col-span-7', isWide: true }
      : { colSpan: 'lg:col-span-5', isWide: false };
  }
  return serviceId === 'digital-products'
    ? { colSpan: 'lg:col-span-7', isWide: true }
    : { colSpan: 'lg:col-span-5', isWide: false };
}

export function ServicesSection({
  onSelectService,
  onInquireService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 monolith-spotlight opacity-70"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
              Layanan
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              3 Pilar Keahlian
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              5 Layanan Inti
            </p>
            <SplitHeading
              as="h2"
              id="services-heading"
              text="Lima bidang layanan terfokus, disusun dalam tiga pilar keahlian."
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
            />
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary lg:col-span-5 lg:pl-6">
            Ringkasan informasi kapabilitas studio. Setiap kerja sama dirumuskan
            secara khusus dengan pengawasan langsung dari founder.
          </p>
        </div>

        {/* Komposisi Modular Asimetris (Bento 12 Kolom) Memuat Seluruh 5 Layanan Wajib */}
        <div className="mt-14 space-y-14">
          {SERVICE_GROUPS.map((group) => {
            const groupServices = SERVICES.filter(
              (s) => s.groupId === group.id
            );

            return (
              <div
                key={group.id}
                className="space-y-6 border-b border-hairline pb-14 last:border-b-0 last:pb-0"
              >
                {/* Header Kelompok Visual */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-ink-subtle">
                      {group.code}.
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-xs text-ink-secondary sm:text-right">
                    {group.subtitle}
                  </p>
                </div>

                {/* Grid Bento Asimetris 12 Kolom */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {groupServices.map((service, index) => {
                    const Icon = SERVICE_ICONS[service.id] ?? Box;
                    const { colSpan, isWide } = getCardSpanClasses(
                      group.id,
                      service.id
                    );
                    const isFullSpan = group.id === 'brand-visual-design';
                    const isFlagship = service.id === 'website-development';

                    return (
                      <MotionCard
                        key={service.id}
                        delay={index * 0.06}
                        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-hairline bg-surface p-6 transition-colors duration-200 hover:border-hairline-strong sm:p-8 ${colSpan}`}
                      >
                        {/* Garis Cahaya Putih Tipis pada Kartu Utama */}
                        {(isFlagship || isFullSpan) && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-px monolith-top-beam"
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 monolith-surface-sheen opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                        />

                        <div className="relative">
                          <div className="flex items-center justify-between gap-4">
                            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-canvas text-ink transition-colors duration-200 group-hover:border-hairline-strong">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <span className="font-mono text-xs font-medium text-ink-subtle tabular-nums">
                              {service.number} / 05
                            </span>
                          </div>

                          <div
                            className={`mt-6 grid grid-cols-1 gap-6 ${
                              isFullSpan
                                ? 'lg:grid-cols-12 lg:items-center lg:gap-10'
                                : ''
                            }`}
                          >
                            <div className={isFullSpan ? 'lg:col-span-5' : ''}>
                              <ServiceDiagram type={service.diagramType} />
                            </div>

                            <div className={isFullSpan ? 'lg:col-span-7' : ''}>
                              <h4 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                                {service.title}
                              </h4>
                              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                                {service.shortDescription}
                              </p>

                              <ul
                                className={`mt-5 grid grid-cols-1 gap-2.5 border-t border-hairline pt-4 ${
                                  isWide ? 'sm:grid-cols-2' : ''
                                }`}
                              >
                                {service.deliverables
                                  .slice(0, 4)
                                  .map((item) => (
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
                          </div>
                        </div>

                        <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
                          <button
                            type="button"
                            onClick={() => onSelectService(service)}
                            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-ink-secondary"
                          >
                            <span>Lihat detail cakupan</span>
                            <ArrowUpRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => onInquireService(service.title)}
                            className={`inline-flex min-h-[44px] items-center rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                              isFlagship
                                ? 'bg-accent-solid text-accent-contrast hover:bg-accent-hover'
                                : 'border border-hairline bg-canvas text-ink hover:border-hairline-strong hover:bg-elevated'
                            }`}
                          >
                            Tanya Layanan
                          </button>
                        </div>
                      </MotionCard>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
