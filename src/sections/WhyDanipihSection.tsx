import { WHY_DANIPIH } from '../data/siteContent';
import { SplitHeading } from '../components/SplitHeading';
import { MotionCard } from '../components/MotionCard';

export function WhyDanipihSection() {
  return (
    <section
      id="why-danipih"
      aria-labelledby="why-heading"
      className="border-b border-[#292929] bg-[#151515] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-[#292929] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#949494]">
              Mengapa DaniPih
            </p>
            <SplitHeading
              as="h2"
              id="why-heading"
              text="Berlandaskan kejelasan, kesadaran keamanan, dan eksekusi yang bertanggung jawab."
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8B8B8]">
            Bagaimana studio kami menerjemahkan filosofi menjadi praktik desain
            dan rekayasa sehari-hari.
          </p>
        </div>

        {/* Grid 3x2 dengan Animasi Motion Card Masuk & Hover */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WHY_DANIPIH.map((item, index) => (
            <MotionCard
              key={item.number}
              delay={index * 0.05}
              className="flex flex-col justify-between rounded-lg border border-[#292929] bg-[#0B0B0B] p-7 transition-colors duration-200 hover:border-[#4A4A4A]"
            >
              <div>
                <span className="font-display text-sm font-semibold text-[#949494] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B8B8B8]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#222222] pt-4">
                <p className="text-xs font-medium text-[#949494]">
                  Dalam Praktik
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#E5E5E5]">
                  {item.practice}
                </p>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
