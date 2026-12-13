import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import heroMonolithImg from '../assets/images/hero_monolith_sculpture_1797147821149.jpg';
import { BRAND_INFO } from '../data/siteContent';
import { BrandLogo } from '../components/BrandLogo';
import { SplitHeading } from '../components/SplitHeading';
import { ResilientImage } from '../components/ResilientImage';
import { VantaNetBackground } from '../components/VantaNetBackground';

const STUDIO_PILLARS = [
  {
    number: '01',
    label: 'Keputusan Dipimpin Manusia',
    detail:
      'Arah kreatif, arsitektur sistem, dan persetujuan kualitas dipegang penuh oleh manusia.',
  },
  {
    number: '02',
    label: 'Alur Kerja Didukung AI',
    detail:
      'AI berperan sebagai pendukung riset, eksplorasi, dan iterasi teknis secara terukur.',
  },
  {
    number: '03',
    label: 'Desain Berorientasi Tujuan',
    detail:
      'Setiap antarmuka dirancang demi kejelasan pesan, keterbacaan, dan ketahanan jangka panjang.',
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-hairline bg-canvas"
    >
      {/* Latar Jaringan Digital Monokrom Interaktif (Vanta.js NET) Khusus Hero */}
      <VantaNetBackground className="z-0" />

      {/* Lapisan Grid Arsitektural & Pencahayaan Putih Subtil di Atas Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] monolith-grid-bg opacity-45 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_18%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] monolith-spotlight"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] monolith-spotlight-side"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-16 pb-18 sm:px-8 sm:pt-22 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri (7 Col): Tipografi Editorial Berani + Tagline + CTA */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
              {BRAND_INFO.name}
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              {BRAND_INFO.category}
            </p>

            <SplitHeading
              as="h1"
              id="hero-heading"
              immediate
              text={BRAND_INFO.heroHeadline}
              className="mt-5 font-semibold tracking-[-0.038em] text-ink text-[clamp(2.5rem,5.4vw,4.55rem)] leading-[1.02]"
            />

            <p className="mt-6 font-display text-lg font-medium tracking-[-0.012em] text-ink sm:text-xl">
              {BRAND_INFO.tagline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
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
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-hairline bg-surface/90 px-6 py-3 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
              >
                <span>Katalog Produk</span>
                <ArrowDownRight
                  className="h-4 w-4 text-ink-subtle"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#portfolio"
                className="inline-flex min-h-[48px] items-center justify-center px-3 py-3 text-sm font-medium text-ink-secondary underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink hover:underline"
              >
                Lihat Portofolio
              </a>
            </div>
          </div>

          {/* Kolom Kanan (5 Col): Panggung Visual 3D Monokrom Futuristik + Identitas Resmi */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-hairline bg-surface">
              {/* Garis Cahaya Putih Tipis di Tepian Atas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px monolith-top-beam"
              />

              {/* Visual 3D Obsidian & Titanium Monokrom */}
              <div className="relative aspect-[16/11] w-full flex-1 overflow-hidden bg-canvas lg:aspect-auto lg:min-h-[340px]">
                <ResilientImage
                  src={heroMonolithImg}
                  alt="Struktur arsitektur 3D monokrom gelap DaniPih Studio dengan pencahayaan putih subtil"
                  loading="eager"
                  fetchPriority="high"
                  width={1200}
                  height={825}
                  fallbackLabel="DaniPih Studio"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/15 to-transparent"
                />
              </div>

              {/* Strip Identitas & Spesifikasi Studio di Bawah Visual */}
              <div className="relative border-t border-hairline bg-surface/95 px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={BRAND_INFO.logos.appIcon}
                      alt="Simbol resmi V DaniPih Studio"
                      width={28}
                      height={28}
                      decoding="async"
                      className="h-7 w-7 rounded border border-hairline bg-canvas p-1 object-contain"
                    />
                    <BrandLogo size="sm" />
                  </div>
                  <div className="flex items-center gap-3 text-xs text-ink-secondary tabular-nums">
                    <span>5 Layanan Inti</span>
                    <span aria-hidden="true" className="text-ink-muted">
                      ·
                    </span>
                    <span>7 Tahap Kerja</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Baris Fondasi Arsitektural 3 Pilar (Tanpa Kartu Seragam Berlebihan) */}
        <div className="mt-16 grid grid-cols-1 border-t border-hairline pt-10 md:grid-cols-3 md:divide-x md:divide-hairline">
          {STUDIO_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.46,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`py-5 md:py-0 ${
                index === 0
                  ? 'md:pr-8'
                  : index === 1
                    ? 'border-t border-hairline md:border-t-0 md:px-8'
                    : 'border-t border-hairline md:border-t-0 md:pl-8'
              }`}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-medium text-ink-subtle tabular-nums">
                  {pillar.number}.
                </span>
                <p className="font-display text-sm font-semibold tracking-tight text-ink">
                  {pillar.label}
                </p>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
