import { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STAGES } from '../data/process';
import { SplitHeading } from '../components/SplitHeading';

export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState<string>(PROCESS_STAGES[0].step);

  const activeStage =
    PROCESS_STAGES.find((stage) => stage.step === selectedStep) ??
    PROCESS_STAGES[0];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[#292929] bg-[#0B0B0B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-[#292929] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#949494]">Proses Kerja</p>
            <SplitHeading
              as="h2"
              id="process-heading"
              text="Tujuh tahapan terstruktur dari penemuan hingga pengiriman terverifikasi."
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8B8B8]">
            Setiap tahapan memiliki gerbang peninjauan manusia agar mutu visual,
            aksesibilitas, dan arsitektur teknis tetap selaras.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kiri: Linimasa Interaktif 7 Tahap */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-3">
              {PROCESS_STAGES.map((stage, index) => {
                const isActive = stage.step === activeStage.step;
                return (
                  <motion.li
                    key={stage.step}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <motion.button
                      type="button"
                      whileHover={{ x: 4, transition: { duration: 0.16 } }}
                      onClick={() => setSelectedStep(stage.step)}
                      aria-pressed={isActive}
                      className={`group flex w-full items-start gap-5 rounded-lg border p-5 text-left transition-colors duration-150 ${
                        isActive
                          ? 'border-white bg-[#151515]'
                          : 'border-[#292929] bg-[#0B0B0B] hover:border-[#444444] hover:bg-[#151515]/60'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border font-display text-sm font-semibold tabular-nums transition-colors duration-150 ${
                          isActive
                            ? 'border-white bg-white text-[#0B0B0B]'
                            : 'border-[#292929] bg-[#151515] text-[#B8B8B8] group-hover:text-white'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-semibold text-white sm:text-lg">
                            {stage.title}
                          </h3>
                          <span className="text-xs text-[#949494] tabular-nums whitespace-nowrap">
                            Tahap {stage.step} dari 07
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#B8B8B8]">
                          {stage.summary}
                        </p>

                        {/* Detail ringkas di seluler/tablet */}
                        {isActive && (
                          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#292929] pt-4 text-xs lg:hidden">
                            <div>
                              <span className="font-semibold text-white">
                                Fokus Tinjauan Manusia:{' '}
                              </span>
                              <span className="text-[#B8B8B8]">
                                {stage.humanFocus}
                              </span>
                            </div>
                            <div>
                              <span className="font-semibold text-white">
                                Keluaran Tahap:{' '}
                              </span>
                              <span className="text-[#B8B8B8]">
                                {stage.output}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.button>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          {/* Kanan: Panel Fokus Tahap di Desktop */}
          <div className="hidden lg:col-span-5 lg:block">
            <div
              data-testid="process-stage-detail"
              className="sticky top-24 rounded-lg border border-[#292929] bg-[#151515] p-8"
            >
              <p className="text-xs font-medium text-[#949494] tabular-nums">
                Tahap {activeStage.step} dari 07 · Spesifikasi Aktif
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white">
                {activeStage.step}. {activeStage.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#B8B8B8]">
                {activeStage.summary}
              </p>

              <div className="mt-8 space-y-6 border-t border-[#292929] pt-6">
                <div>
                  <p className="text-xs font-medium text-[#949494]">
                    Fokus Tinjauan Manusia
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white">
                    {activeStage.humanFocus}
                  </p>
                </div>

                <div className="border-t border-[#222222] pt-5">
                  <p className="text-xs font-medium text-[#949494]">
                    Keluaran Tahap
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white">
                    {activeStage.output}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#292929] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const idx = PROCESS_STAGES.findIndex(
                      (s) => s.step === activeStage.step
                    );
                    const prev =
                      PROCESS_STAGES[
                        (idx - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length
                      ];
                    setSelectedStep(prev.step);
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[#292929] bg-[#0B0B0B] px-4 py-2 text-xs font-medium text-[#B8B8B8] transition-colors duration-150 hover:border-[#4A4A4A] hover:text-white"
                >
                  Tahap Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = PROCESS_STAGES.findIndex(
                      (s) => s.step === activeStage.step
                    );
                    const next =
                      PROCESS_STAGES[(idx + 1) % PROCESS_STAGES.length];
                    setSelectedStep(next.step);
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-md bg-white px-4 py-2 text-xs font-medium text-[#0B0B0B] transition-colors duration-150 hover:bg-[#E5E5E5]"
                >
                  Tahap Berikutnya
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
