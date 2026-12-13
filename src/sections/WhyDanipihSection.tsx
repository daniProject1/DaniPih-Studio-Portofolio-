import { WHY_DANIPIH } from '../data/siteContent';
import { SplitHeading } from '../components/SplitHeading';
import { Reveal } from '../components/Reveal';

export function WhyDanipihSection() {
  return (
    <section
      id="why-danipih"
      aria-labelledby="why-heading"
      className="border-b border-hairline bg-surface py-20 transition-colors duration-150 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
              Mengapa DaniPih
            </p>
            <SplitHeading
              as="h2"
              id="why-heading"
              text="Berlandaskan kejelasan, kesadaran keamanan, dan eksekusi yang bertanggung jawab."
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl"
            />
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary lg:col-span-5 lg:pl-6">
            Bagaimana studio kami menerjemahkan filosofi menjadi praktik desain
            dan rekayasa sehari-hari — tanpa klaim berlebihan dan selalu terukur.
          </p>
        </div>

        {/* Matriks Editorial 2 Kolom (ritme arsitektural, membedakan dari grid kartu layanan/portofolio) */}
        <div className="mt-10 grid grid-cols-1 border-t border-hairline md:grid-cols-2">
          {WHY_DANIPIH.map((item, index) => (
            <Reveal
              key={item.number}
              delay={index * 0.04}
              className={`flex flex-col justify-between border-b border-hairline py-8 transition-colors duration-150 ${
                index % 2 === 0
                  ? 'md:border-r md:pr-10'
                  : 'md:pl-10'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <span className="font-display text-sm font-semibold text-ink-subtle tabular-nums shrink-0">
                    {item.number}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex items-start gap-3 border-l-2 border-hairline-strong pl-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-ink-subtle">
                    Dalam Praktik
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink">
                    {item.practice}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
