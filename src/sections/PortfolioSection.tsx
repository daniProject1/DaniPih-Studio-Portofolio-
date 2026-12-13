import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLASSIFICATION_GUIDE,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolio';
import {
  filterPortfolioItems,
  getPortfolioCategoryCounts,
} from '../utils/portfolioFilter';
import { ResilientImage } from '../components/ResilientImage';
import { SplitHeading } from '../components/SplitHeading';

interface PortfolioSectionProps {
  onSelectPortfolioItem: (item: PortfolioItem) => void;
}

export function PortfolioSection({
  onSelectPortfolioItem,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>('Semua');

  const categoryCounts = useMemo(
    () => getPortfolioCategoryCounts(PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES),
    []
  );

  const visibleItems = useMemo(
    () => filterPortfolioItems(PORTFOLIO_ITEMS, activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Tajuk Editorial + Kontrol Filter */}
        <div className="flex flex-col gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
              Portofolio &amp; Studi Studio
            </p>
            <SplitHeading
              as="h2"
              id="portfolio-heading"
              text="Bukti di atas klaim. Setiap karya diberi label secara transparan."
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
            />
            <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Kami membedakan secara jelas antara proyek studio yang selesai,
              eksperimen internal, konsep demo, dan konsep desain yang belum
              dibangun—tanpa mengarang klien atau testimoni palsu.
            </p>
          </div>

          {/* Kontrol Filter Kategori Segmented Monokrom */}
          <div
            role="group"
            aria-label="Filter portofolio berdasarkan kategori"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-hairline bg-surface p-1.5 lg:flex-nowrap shrink-0"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-accent-solid text-accent-contrast'
                      : 'text-ink-secondary hover:bg-elevated hover:text-ink'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'opacity-75' : 'text-ink-muted'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panduan Klasifikasi Transparan */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-b border-hairline pb-8 sm:grid-cols-2 lg:grid-cols-4">
          {CLASSIFICATION_GUIDE.map((entry, idx) => (
            <div key={entry.label} className="text-xs">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  0{idx + 1}
                </span>
                <p className="font-semibold text-ink">{entry.label}</p>
              </div>
              <p className="mt-1.5 leading-relaxed text-ink-subtle">
                {entry.meaning}
              </p>
            </div>
          ))}
        </div>

        {/* Grid Portofolio Editorial dengan Featured Lead Showcase */}
        <div
          data-testid="portfolio-grid"
          data-active-category={activeCategory}
          aria-live="polite"
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          {visibleItems.length === 0 ? (
            <div className="col-span-full rounded-lg border border-hairline bg-surface p-10 text-center">
              <p className="text-base font-medium text-ink">
                Belum ada entri untuk kategori yang dipilih.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('Semua')}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
              >
                Tampilkan Semua Karya
              </button>
            </div>
          ) : (
            visibleItems.map((item, index) => {
              const isLeadCard = activeCategory === 'Semua' && index === 0;
              const isDarkLogoPlate =
                item.imageStyle === 'logo-plate' &&
                item.imageUrl.includes('07-versi-gelap');

              return (
                <motion.article
                  key={`${activeCategory}-${item.id}`}
                  data-testid="portfolio-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{
                    y: -3,
                    transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
                  }}
                  transition={{
                    duration: 0.46,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative overflow-hidden rounded-lg border border-hairline bg-surface transition-colors duration-200 hover:border-hairline-strong ${
                    isLeadCard
                      ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12'
                      : 'flex flex-col'
                  }`}
                >
                  {isLeadCard && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px monolith-top-beam"
                    />
                  )}

                  <div
                    className={`relative overflow-hidden bg-canvas ${
                      isLeadCard
                        ? 'border-b border-hairline lg:col-span-7 lg:border-b-0 lg:border-r'
                        : 'border-b border-hairline'
                    }`}
                  >
                    {item.imageStyle === 'logo-plate' ? (
                      <div
                        className={`relative flex w-full items-center justify-center p-10 transition-transform duration-300 group-hover:scale-[1.02] ${
                          isLeadCard
                            ? 'aspect-[16/10] lg:h-full lg:min-h-[360px]'
                            : 'aspect-[16/10]'
                        } ${isDarkLogoPlate ? 'bg-[#0B0B0B]' : 'bg-[#EDEDED]'}`}
                      >
                        {isDarkLogoPlate && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 monolith-spotlight opacity-90"
                          />
                        )}
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          fallbackLabel={item.title}
                          className={`relative max-h-40 w-auto object-contain ${
                            isDarkLogoPlate
                              ? 'danipih-logo-dark-blend'
                              : 'mix-blend-multiply'
                          }`}
                        />
                      </div>
                    ) : (
                      <div className="relative overflow-hidden">
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          fallbackLabel={item.title}
                          className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                            isLeadCard
                              ? 'aspect-[16/10] lg:h-full lg:min-h-[360px]'
                              : 'aspect-[16/10]'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/45 via-transparent to-transparent"
                        />
                      </div>
                    )}
                  </div>

                  <div
                    className={`relative flex flex-1 flex-col justify-between p-6 ${
                      isLeadCard ? 'lg:col-span-5 lg:p-8' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-ink-subtle tabular-nums">
                        <span className="text-ink">{item.classification}</span>
                        <span aria-hidden="true" className="text-ink-muted">
                          ·
                        </span>
                        <span>{item.category}</span>
                        <span aria-hidden="true" className="text-ink-muted">
                          ·
                        </span>
                        <span>{item.year}</span>
                      </div>

                      <h3
                        className={`mt-3.5 font-semibold tracking-tight text-ink ${
                          isLeadCard ? 'text-2xl sm:text-3xl' : 'text-xl'
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-hairline pt-4">
                      <span className="text-xs text-ink-subtle truncate">
                        {item.scopeNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectPortfolioItem(item)}
                        aria-label={`Lihat detail untuk ${item.title}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink-secondary"
                      >
                        <span>Lihat detail</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
