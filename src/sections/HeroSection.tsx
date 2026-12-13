import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { BRAND_INFO } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { SplitHeading } from '../components/SplitHeading';
import { MotionCard } from '../components/MotionCard';

const HERO_VISUAL_PATH = '/src/assets/images/hero_abstract_geometry_1796894909989.jpg';

const STUDIO_PILLARS = [
  {
    number: '01',
    label: 'Kendali Penuh Manusia',
    detail: 'Keputusan arsitektur, arah visual, dan mutu akhir dipegang langsung oleh spesialis.',
  },
  {
    number: '02',
    label: 'Presisi Didukung AI',
    detail: 'Alur kerja AI terstruktur mempercepat eksplorasi, riset, dan audit teknis.',
  },
  {
    number: '03',
    label: 'Dibangun Tahan Lama',
    detail: 'Fondasi modular dan aksesibel yang dirancang untuk kejelasan jangka panjang.',
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative border-b border-hairline bg-canvas transition-colors duration-150"
    >
      <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-18 sm:pb-24 lg:pt-22 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Pernyataan Utama & CTA */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-ink-subtle">
                {BRAND_INFO.category}
              </p>

              <SplitHeading
                as="h1"
                id="hero-heading"
                immediate
                text={BRAND_INFO.heroHeadline}
                className="mt-5 font-semibold tracking-[-0.03em] text-ink text-[clamp(2.35rem,4.5vw,3.85rem)] leading-[1.05]"
              />

              <p className="mt-5 font-display text-lg font-medium tracking-[-0.01em] text-ink sm:text-xl">
                {BRAND_INFO.tagline}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
                {BRAND_INFO.heroDescription}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-accent-solid px-6 py-3 text-sm font-medium text-accent-contrast whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent-hover"
                >
                  <span>Jelajahi Layanan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#products"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-6 py-3 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
                >
                  <span>Katalog Produk</span>
                  <ArrowDownRight className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex min-h-[48px] items-center justify-center px-3 py-3 text-sm font-medium text-ink-secondary underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink hover:underline"
                >
                  Lihat Portofolio
                </a>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-hairline pt-6 text-xs text-ink-subtle">
              <span className="whitespace-nowrap">Sistem Web Korporat Modern</span>
              <span aria-hidden="true" className="text-ink-muted">
                ·
              </span>
              <span className="whitespace-nowrap">Arsitektur UI/UX</span>
              <span aria-hidden="true" className="text-ink-muted">
                ·
              </span>
              <span className="whitespace-nowrap">Katalog Produk Digital</span>
              <span aria-hidden="true" className="text-ink-muted">
                ·
              </span>
              <span className="whitespace-nowrap">Alur Kerja AI Terapan</span>
            </div>
          </div>

          {/* Kolom Kanan: Visual Geometris Abstrak Editorial */}
          <Reveal className="lg:col-span-5 flex">
            <div className="relative flex w-full flex-col overflow-hidden rounded-lg border border-hairline bg-surface">
              <div className="relative aspect-[4/3] w-full flex-1 lg:aspect-auto lg:min-h-[430px]">
                <ResilientImage
                  src={HERO_VISUAL_PATH}
                  alt="Patung monolit geometris abstrak hitam matte yang merepresentasikan desain arsitektural DaniPih Studio"
                  loading="eager"
                  fallbackLabel="Studi Geometris DaniPih Studio"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                />
              </div>
              <div className="flex items-center justify-between border-t border-hairline bg-surface px-5 py-3.5 text-xs text-ink-secondary">
                <span className="font-medium text-ink">DaniPih Studio</span>
                <span className="text-ink-subtle">Presisi · Kejelasan · Ketelitian</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Baris Fondasi Studio dengan Animasi Motion Card */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STUDIO_PILLARS.map((pillar, index) => (
            <MotionCard
              key={pillar.number}
              as="div"
              delay={index * 0.06}
              className="rounded-lg border border-hairline bg-surface p-5 transition-colors duration-200 hover:border-hairline-strong sm:p-6"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-xs font-semibold text-ink-subtle tabular-nums">
                  {pillar.number}.
                </span>
                <p className="font-display text-sm font-semibold text-ink">
                  {pillar.label}
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {pillar.detail}
              </p>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
