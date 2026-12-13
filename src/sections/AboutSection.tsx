import aboutPrismImg from '../assets/images/about_architectural_prism_1797147820061.jpg';
import { ABOUT_CONTENT, BRAND_INFO, BRAND_PHILOSOPHY } from '../data/siteContent';
import { BrandLogo } from '../components/BrandLogo';
import { Reveal } from '../components/Reveal';
import { SplitHeading } from '../components/SplitHeading';
import { ResilientImage } from '../components/ResilientImage';
import { LottieIllustration } from '../components/LottieIllustration';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-b border-hairline bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Tajuk Editorial Asimetris */}
        <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <SplitHeading
              as="h2"
              id="about-heading"
              text={ABOUT_CONTENT.heading}
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
            />
          </div>
          <Reveal delay={0.06} className="lg:col-span-5 lg:pl-6">
            <p className="text-base leading-relaxed text-ink-secondary">
              {ABOUT_CONTENT.overview}
            </p>
          </Reveal>
        </div>

        {/* Komposisi Asimetris 12 Kolom: Visual Arsitektural & Manifesto di Kiri, 6 Prinsip Editorial di Kanan */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Kolom Kiri (5 Col): Visual 3D Monokrom, Identitas Resmi, Visi & Misi */}
          <div className="space-y-8 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="relative overflow-hidden rounded-lg border border-hairline bg-canvas">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px monolith-top-beam"
                />
                <div className="aspect-[4/3] w-full overflow-hidden bg-canvas">
                  <ResilientImage
                    src={aboutPrismImg}
                    alt="Komposisi arsitektur 3D monokrom beton grafit dan kaca gelap DaniPih Studio"
                    fallbackLabel="Identitas Arsitektur DaniPih Studio"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline bg-canvas px-5 py-4">
                  <BrandLogo size="sm" />
                  <div className="flex items-center gap-2.5">
                    <img
                      src={BRAND_INFO.logos.appIcon}
                      alt="Ikon aplikasi resmi DaniPih Studio"
                      loading="lazy"
                      decoding="async"
                      className="h-7 w-7 rounded border border-hairline bg-surface p-1 object-contain"
                    />
                    <span className="text-xs text-ink-subtle">
                      Identitas Resmi Studio
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="space-y-6">
              <div className="overflow-hidden rounded-lg border border-hairline bg-canvas">
                <div className="h-24 w-full border-b border-hairline bg-surface/80 px-4">
                  <LottieIllustration
                    assetId="about-human-ai"
                    className="h-full w-full"
                    canvasClassName="h-full w-full max-w-[220px]"
                    fallback={
                      <svg viewBox="0 0 120 70" className="h-full w-full max-w-[160px] p-2" fill="none">
                        <circle cx="48" cy="35" r="22" stroke="var(--text-subtle)" strokeWidth="1" />
                        <circle cx="72" cy="35" r="22" stroke="var(--text-subtle)" strokeWidth="1" strokeDasharray="3 3" />
                        <rect x="52" y="27" width="16" height="16" transform="rotate(45 60 35)" stroke="var(--text-primary)" strokeWidth="1.25" />
                      </svg>
                    }
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                    {ABOUT_CONTENT.approachTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {ABOUT_CONTENT.approachBody}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">
                    {ABOUT_CONTENT.vision.label}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {ABOUT_CONTENT.vision.statement}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">
                    {ABOUT_CONTENT.mission.label}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {ABOUT_CONTENT.mission.statement}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Kolom Kanan (7 Col): Indeks Editorial 6 Prinsip Filosofi Merek */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border-t border-hairline pt-6 lg:border-t-0 lg:pt-0">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline pb-5">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
                    Filosofi Merek
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                    Enam prinsip yang memandu setiap pekerjaan.
                  </h3>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  01 — 06
                </span>
              </div>

              <ol className="divide-y divide-hairline">
                {BRAND_PHILOSOPHY.map((item) => (
                  <li
                    key={item.number}
                    className="group grid grid-cols-1 gap-2 rounded-md px-2 py-5 transition-colors duration-150 hover:bg-canvas/55 sm:grid-cols-12 sm:gap-4 sm:px-3"
                  >
                    <span className="font-mono text-sm font-medium text-ink-subtle tabular-nums transition-colors duration-150 group-hover:text-ink sm:col-span-2">
                      {item.number}
                    </span>
                    <div className="sm:col-span-10">
                      <h4 className="text-base font-semibold tracking-tight text-ink">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
