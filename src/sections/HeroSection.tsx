import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { BRAND_INFO } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { SplitHeading } from '../components/SplitHeading';
import { MotionCard } from '../components/MotionCard';

const HERO_VISUAL_PATH = '/src/assets/images/hero_abstract_geometry_1796894909989.jpg';

const STUDIO_PILLARS = [
  {
    label: '01. Kendali Penuh Manusia',
    detail: 'Setiap keputusan arsitektur dan visual dipegang langsung oleh spesialis.',
  },
  {
    label: '02. Presisi Didukung AI',
    detail: 'Alur kerja AI terstruktur mempercepat eksplorasi dan audit kualitas.',
  },
  {
    label: '03. Dibangun Tahan Lama',
    detail: 'Frontend bersih dan semantik yang dirancang untuk kejelasan jangka panjang.',
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative border-b border-[#292929] bg-[#0B0B0B]"
    >
      <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Pernyataan Utama & CTA */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#949494]">
                {BRAND_INFO.category}
              </p>

              <SplitHeading
                as="h1"
                id="hero-heading"
                immediate
                text={BRAND_INFO.heroHeadline}
                className="mt-5 font-semibold tracking-[-0.03em] text-white text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.06]"
              />

              <p className="mt-5 font-display text-lg font-medium tracking-[-0.01em] text-[#E5E5E5] sm:text-xl">
                {BRAND_INFO.tagline}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B8B8B8] sm:text-[1.0625rem]">
                {BRAND_INFO.heroDescription}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3 text-sm font-medium text-[#0B0B0B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5E5E5]"
                >
                  <span>Jelajahi Layanan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#292929] bg-[#151515] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#4A4A4A] hover:bg-[#222222]"
                >
                  <span>Lihat Karya</span>
                  <ArrowDownRight className="h-4 w-4 text-[#B8B8B8]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#292929] pt-6 text-xs text-[#949494]">
              <span className="whitespace-nowrap">Sistem Web Korporat Modern</span>
              <span aria-hidden="true" className="text-[#444444]">
                ·
              </span>
              <span className="whitespace-nowrap">Arsitektur UI/UX</span>
              <span aria-hidden="true" className="text-[#444444]">
                ·
              </span>
              <span className="whitespace-nowrap">Identitas Merek</span>
              <span aria-hidden="true" className="text-[#444444]">
                ·
              </span>
              <span className="whitespace-nowrap">Alur Kerja AI Terapan</span>
            </div>
          </div>

          {/* Kolom Kanan: Visual Geometris Abstrak Obsidian */}
          <Reveal className="lg:col-span-5 flex">
            <div className="relative flex w-full flex-col overflow-hidden rounded-lg border border-[#292929] bg-[#151515]">
              <div className="relative aspect-[4/3] w-full flex-1 lg:aspect-auto lg:min-h-[420px]">
                <ResilientImage
                  src={HERO_VISUAL_PATH}
                  alt="Patung monolit geometris abstrak hitam matte yang merepresentasikan desain arsitektural DaniPih Studio"
                  loading="eager"
                  fallbackLabel="Studi Geometris DaniPih Studio"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#292929] bg-[#151515] px-5 py-3.5 text-xs text-[#B8B8B8]">
                <span className="font-medium text-white">DaniPih Studio</span>
                <span className="text-[#949494]">Presisi · Kejelasan · Ketelitian</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Baris Fondasi Studio dengan Animasi Motion Card */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STUDIO_PILLARS.map((pillar, index) => (
            <MotionCard
              key={pillar.label}
              as="div"
              delay={index * 0.06}
              className="rounded-lg border border-[#292929] bg-[#151515] p-5 transition-colors duration-200 hover:border-[#444444] sm:p-6"
            >
              <p className="font-display text-sm font-semibold text-white tabular-nums">
                {pillar.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B8B8B8]">
                {pillar.detail}
              </p>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
