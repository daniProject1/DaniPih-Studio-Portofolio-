import { ABOUT_CONTENT, BRAND_INFO, BRAND_PHILOSOPHY } from '../data/siteContent';
import { BrandLogo } from '../components/BrandLogo';
import { Reveal } from '../components/Reveal';
import { SplitHeading } from '../components/SplitHeading';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-hairline bg-surface py-20 transition-colors duration-150 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kolom Kiri: Pendekatan Editorial, Visi, Misi & Identitas */}
          <div className="lg:col-span-6 space-y-9">
            <div>
              <p className="text-sm font-medium text-ink-subtle">
                {ABOUT_CONTENT.eyebrow}
              </p>
              <SplitHeading
                as="h2"
                id="about-heading"
                text={ABOUT_CONTENT.heading}
                className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl"
              />
              <Reveal delay={0.08}>
                <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                  {ABOUT_CONTENT.overview}
                </p>
              </Reveal>
            </div>

            <Reveal
              delay={0.1}
              className="grid grid-cols-1 gap-6 border-t border-hairline pt-7 sm:grid-cols-2"
            >
              <div>
                <h3 className="text-sm font-semibold text-ink">
                  {ABOUT_CONTENT.vision.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {ABOUT_CONTENT.vision.statement}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink">
                  {ABOUT_CONTENT.mission.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {ABOUT_CONTENT.mission.statement}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="border-t border-hairline pt-7">
              <h3 className="text-lg font-semibold text-ink">
                {ABOUT_CONTENT.approachTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {ABOUT_CONTENT.approachBody}
              </p>
            </Reveal>

            {/* Presentasi Identitas Resmi Menggunakan Aset Logo Asli */}
            <Reveal delay={0.14}>
              <div className="rounded-lg border border-hairline bg-canvas p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
                  <p className="text-xs font-medium text-ink-subtle">
                    Tanda Identitas Resmi Studio
                  </p>
                  <p className="text-xs text-ink-subtle">
                    Sistem Merek Monokrom · Dark &amp; Light
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-3 items-center gap-4">
                  <div className="col-span-2 flex h-20 items-center justify-center rounded-md border border-hairline bg-surface px-4">
                    <BrandLogo size="lg" />
                  </div>
                  <div className="flex h-20 items-center justify-center rounded-md border border-hairline bg-[#EDEDED] p-3">
                    <img
                      src={BRAND_INFO.logos.appIcon}
                      alt="Ikon aplikasi resmi DaniPih Studio"
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-14 object-contain mix-blend-multiply"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Kolom Kanan: Filosofi Merek (6 Prinsip Utama) */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-lg border border-hairline bg-canvas p-6 sm:p-8">
              <div className="border-b border-hairline pb-5">
                <p className="text-xs font-medium text-ink-subtle">
                  Filosofi Merek
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                  Enam prinsip yang memandu setiap pekerjaan.
                </h3>
              </div>

              <ol className="divide-y divide-hairline">
                {BRAND_PHILOSOPHY.map((item) => (
                  <li
                    key={item.number}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="font-display text-sm font-semibold text-ink-subtle tabular-nums sm:col-span-2">
                      {item.number}
                    </span>
                    <div className="sm:col-span-10">
                      <h4 className="text-base font-semibold text-ink">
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
