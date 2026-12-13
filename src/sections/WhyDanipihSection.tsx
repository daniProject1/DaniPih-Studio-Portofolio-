import { WHY_DANIPIH } from '../data/siteContent';
import { SplitHeading } from '../components/SplitHeading';
import { Reveal } from '../components/Reveal';
import { LottieIllustration } from '../components/LottieIllustration';

export function WhyDanipihSection() {
  return (
    <section
      id="why-danipih"
      aria-labelledby="why-heading"
      className="relative border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 monolith-spotlight opacity-65"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
              Mengapa DaniPih
            </p>
            <SplitHeading
              as="h2"
              id="why-heading"
              text="Berlandaskan kejelasan, kesadaran keamanan, dan eksekusi yang bertanggung jawab."
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
            />
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:col-span-5 lg:pl-6">
            <p className="text-sm leading-relaxed text-ink-secondary">
              Bagaimana studio kami menerjemahkan filosofi menjadi praktik desain
              dan rekayasa sehari-hari — tanpa klaim berlebihan dan selalu terukur.
            </p>
            <div className="h-16 w-28 shrink-0 rounded-md border border-hairline bg-surface">
              <LottieIllustration
                assetId="why-precision"
                className="h-full w-full p-1"
                fallback={
                  <svg viewBox="0 0 100 50" className="h-full w-full" fill="none">
                    <circle cx="50" cy="25" r="16" stroke="var(--text-subtle)" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="50" cy="25" r="8" stroke="var(--text-primary)" strokeWidth="1.2" />
                    <circle cx="50" cy="25" r="2" fill="var(--text-primary)" />
                  </svg>
                }
              />
            </div>
          </div>
        </div>

        {/* Matriks Arsitektural 2x3 dengan Hairline Grid & Tipografi Monolitik */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_DANIPIH.map((item, index) => (
            <Reveal
              key={item.number}
              delay={index * 0.05}
              className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-hairline bg-surface p-6 transition-colors duration-200 hover:border-hairline-strong sm:p-7"
            >
              {index === 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px monolith-top-beam"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 monolith-surface-sheen opacity-50 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-ink-subtle tabular-nums">
                    {item.number} / 06
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-hairline transition-colors duration-200 group-hover:bg-hairline-strong"
                  />
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
              </div>

              <div className="relative mt-7 border-t border-hairline pt-4">
                <p className="font-mono text-[11px] tracking-[0.1em] text-ink-subtle">
                  Dalam Praktik
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink">
                  {item.practice}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
