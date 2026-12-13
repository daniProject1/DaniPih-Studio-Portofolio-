import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_STAGES } from '../data/process';
import { SplitHeading } from '../components/SplitHeading';
import { LottieIllustration } from '../components/LottieIllustration';

gsap.registerPlugin(ScrollTrigger);

function ProcessStageSchematic({ step }: { step: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-36 w-full items-center justify-center overflow-hidden rounded-md border border-hairline bg-canvas p-4"
    >
      <svg viewBox="0 0 320 110" className="h-full w-full max-w-[300px]" fill="none">
        {step === '01' && (
          <>
            <circle cx="80" cy="55" r="28" stroke="var(--text-primary)" strokeWidth="1.5" />
            <circle cx="80" cy="55" r="10" fill="var(--bg-elevated)" stroke="var(--text-subtle)" />
            <line x1="108" y1="55" x2="180" y2="55" stroke="var(--text-subtle)" strokeDasharray="4 4" />
            <rect x="180" y="28" width="116" height="54" rx="3" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <line x1="196" y1="46" x2="278" y2="46" stroke="var(--text-primary)" strokeWidth="1.5" />
            <line x1="196" y1="58" x2="258" y2="58" stroke="var(--text-subtle)" />
            <line x1="196" y1="68" x2="240" y2="68" stroke="var(--border-strong)" />
          </>
        )}
        {step === '02' && (
          <>
            <rect x="24" y="20" width="84" height="70" rx="3" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <rect x="122" y="20" width="84" height="70" rx="3" stroke="var(--text-primary)" fill="var(--bg-elevated)" />
            <rect x="220" y="20" width="76" height="70" rx="3" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <circle cx="164" cy="52" r="16" stroke="var(--text-primary)" strokeWidth="1.5" />
            <line x1="175" y1="63" x2="188" y2="76" stroke="var(--text-primary)" strokeWidth="2" />
            <line x1="36" y1="42" x2="94" y2="42" stroke="var(--text-subtle)" />
            <line x1="36" y1="56" x2="82" y2="56" stroke="var(--border-strong)" />
            <line x1="234" y1="42" x2="282" y2="42" stroke="var(--text-subtle)" />
            <line x1="234" y1="56" x2="270" y2="56" stroke="var(--border-strong)" />
          </>
        )}
        {step === '03' && (
          <>
            <rect x="24" y="18" width="272" height="18" rx="2" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <rect x="24" y="46" width="128" height="46" rx="2" stroke="var(--text-primary)" fill="var(--bg-elevated)" />
            <rect x="164" y="46" width="132" height="20" rx="2" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <rect x="164" y="72" width="132" height="20" rx="2" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <line x1="38" y1="64" x2="132" y2="64" stroke="var(--text-primary)" strokeWidth="1.5" />
            <line x1="38" y1="76" x2="108" y2="76" stroke="var(--text-subtle)" />
          </>
        )}
        {step === '04' && (
          <>
            {[28, 76, 124, 172, 220, 268].map((x) => (
              <line key={x} x1={x} y1="12" x2={x} y2="98" stroke="var(--border-hairline)" />
            ))}
            <rect x="28" y="24" width="144" height="62" rx="3" stroke="var(--text-primary)" fill="var(--bg-surface)" strokeWidth="1.25" />
            <rect x="184" y="24" width="108" height="28" rx="3" stroke="var(--border-strong)" fill="var(--bg-elevated)" />
            <rect x="184" y="60" width="108" height="26" rx="3" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <circle cx="62" cy="55" r="14" stroke="var(--text-primary)" strokeWidth="1.5" />
            <line x1="88" y1="48" x2="154" y2="48" stroke="var(--text-primary)" strokeWidth="1.5" />
            <line x1="88" y1="60" x2="138" y2="60" stroke="var(--text-subtle)" />
          </>
        )}
        {step === '05' && (
          <>
            <rect x="24" y="18" width="272" height="74" rx="4" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <line x1="24" y1="36" x2="296" y2="36" stroke="var(--border-hairline)" />
            <rect x="42" y="48" width="54" height="6" rx="1" fill="var(--text-primary)" />
            <rect x="104" y="48" width="82" height="6" rx="1" fill="var(--text-subtle)" />
            <rect x="58" y="62" width="110" height="5" rx="1" fill="var(--border-strong)" />
            <rect x="58" y="74" width="76" height="5" rx="1" fill="var(--text-primary)" fillOpacity="0.8" />
            <rect x="214" y="46" width="66" height="34" rx="2" stroke="var(--text-primary)" fill="var(--bg-elevated)" />
          </>
        )}
        {step === '06' && (
          <>
            <rect x="28" y="22" width="72" height="66" rx="3" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <rect x="124" y="22" width="72" height="66" rx="3" stroke="var(--text-primary)" fill="var(--bg-elevated)" strokeWidth="1.5" />
            <rect x="220" y="22" width="72" height="66" rx="3" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <path d="M52 55L61 64L78 46" stroke="var(--text-subtle)" strokeWidth="2" />
            <path d="M148 55L157 64L174 46" stroke="var(--text-primary)" strokeWidth="2.2" />
            <path d="M244 55L253 64L270 46" stroke="var(--text-subtle)" strokeWidth="2" />
          </>
        )}
        {step === '07' && (
          <>
            <rect x="30" y="26" width="112" height="58" rx="3" stroke="var(--border-strong)" fill="var(--bg-surface)" />
            <line x1="142" y1="55" x2="188" y2="55" stroke="var(--text-primary)" strokeWidth="1.5" />
            <path d="M180 48L188 55L180 62" stroke="var(--text-primary)" strokeWidth="1.5" />
            <rect x="196" y="20" width="94" height="70" rx="3" stroke="var(--text-primary)" fill="var(--bg-elevated)" strokeWidth="1.5" />
            <path d="M230 55L240 65L258 45" stroke="var(--text-primary)" strokeWidth="2.5" />
          </>
        )}
      </svg>
    </div>
  );
}

export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState<string>(PROCESS_STAGES[0].step);
  const [scrollProgress, setScrollProgress] = useState<number>(1 / PROCESS_STAGES.length);
  const listContainerRef = useRef<HTMLOListElement | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  const activeIndex = Math.max(
    0,
    PROCESS_STAGES.findIndex((stage) => stage.step === selectedStep)
  );
  const activeStage = PROCESS_STAGES[activeIndex] ?? PROCESS_STAGES[0];

  useEffect(() => {
    const container = listContainerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top 62%',
        end: 'bottom 45%',
        onUpdate: (self) => {
          const clamped = Math.max(1 / PROCESS_STAGES.length, Math.min(1, self.progress));
          setScrollProgress(clamped);
        },
      });

      itemRefs.current.forEach((itemEl, idx) => {
        if (!itemEl) return;
        const stepId = PROCESS_STAGES[idx].step;
        ScrollTrigger.create({
          trigger: itemEl,
          start: 'top 56%',
          end: 'bottom 42%',
          onEnter: () => setSelectedStep(stepId),
          onEnterBack: () => setSelectedStep(stepId),
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const handleSelectStep = (step: string, idx: number) => {
    setSelectedStep(step);
    setScrollProgress((idx + 1) / PROCESS_STAGES.length);
  };

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative border-b border-hairline bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
              Alur Kerja Terstruktur
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              7 Tahapan
            </p>
            <SplitHeading
              as="h2"
              id="process-heading"
              text="Tujuh tahapan terstruktur dari penemuan hingga pengiriman terverifikasi."
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
            />
          </div>
          <div className="space-y-3 lg:col-span-5 lg:pl-6">
            <p className="text-sm leading-relaxed text-ink-secondary">
              Setiap tahapan memiliki gerbang peninjauan manusia agar mutu visual,
              aksesibilitas, dan arsitektur teknis tetap selaras.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-hairline bg-canvas px-3.5 py-2">
              <p className="font-mono text-xs text-ink-subtle tabular-nums">
                Progres aktif: {activeStage.step} / 07 · {activeStage.title}
              </p>
              <div className="h-8 w-36 shrink-0">
                <LottieIllustration
                  assetId="process-flow"
                  className="h-full w-full"
                  fallback={
                    <svg viewBox="0 0 140 28" className="h-full w-full" fill="none">
                      <line x1="12" y1="14" x2="128" y2="14" stroke="var(--border-strong)" strokeWidth="1" />
                      {[12, 31, 50, 70, 90, 109, 128].map((cx) => (
                        <circle key={cx} cx={cx} cy="14" r="3" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1" />
                      ))}
                    </svg>
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* Rel Progres Arsitektural 7 Tahap */}
        <div
          aria-label="Indikator progres tujuh tahap proses kerja"
          className="mt-8 grid grid-cols-7 gap-2"
        >
          {PROCESS_STAGES.map((stage, idx) => {
            const isReached = idx <= activeIndex;
            const isCurrent = stage.step === activeStage.step;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => handleSelectStep(stage.step, idx)}
                aria-label={`Lompat ke Tahap ${stage.step}: ${stage.title}`}
                className="group flex flex-col gap-2 py-1 text-left"
              >
                <span
                  className={`block h-1 w-full rounded-sm transition-colors duration-200 ${
                    isReached ? 'bg-ink' : 'bg-hairline'
                  }`}
                />
                <span
                  className={`hidden font-mono text-[11px] tabular-nums truncate sm:block ${
                    isCurrent
                      ? 'font-semibold text-ink'
                      : isReached
                        ? 'text-ink-secondary'
                        : 'text-ink-muted'
                  }`}
                >
                  {stage.step}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kiri: Linimasa Interaktif 7 Tahap + Garis Progres Vertikal */}
          <div className="relative pl-6 sm:pl-8 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-2 w-px bg-hairline sm:left-3"
            >
              <div
                className="w-full origin-top bg-ink transition-transform duration-200"
                style={{
                  height: '100%',
                  transform: `scaleY(${scrollProgress})`,
                }}
              />
            </div>

            <ol ref={listContainerRef} className="relative space-y-3.5">
              {PROCESS_STAGES.map((stage, index) => {
                const isActive = stage.step === activeStage.step;
                const isCompleted = index < activeIndex;
                return (
                  <li
                    key={stage.step}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] top-7 h-2.5 w-2.5 rounded-sm border transition-colors duration-200 sm:-left-[25px] ${
                        isActive
                          ? 'border-ink bg-ink'
                          : isCompleted
                            ? 'border-ink bg-canvas'
                            : 'border-hairline-strong bg-surface'
                      }`}
                    />
                    <motion.button
                      type="button"
                      whileHover={{ x: 4, transition: { duration: 0.16 } }}
                      onClick={() => handleSelectStep(stage.step, index)}
                      aria-pressed={isActive}
                      className={`group flex w-full items-start gap-4 rounded-lg border p-5 text-left transition-colors duration-150 sm:gap-5 ${
                        isActive
                          ? 'border-hairline-strong bg-canvas'
                          : 'border-hairline bg-canvas/55 hover:border-hairline-strong hover:bg-canvas'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold tabular-nums transition-colors duration-150 ${
                          isActive
                            ? 'border-accent-solid bg-accent-solid text-accent-contrast'
                            : 'border-hairline bg-surface text-ink-secondary group-hover:text-ink'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                            {stage.title}
                          </h3>
                          <span className="font-mono text-xs text-ink-subtle tabular-nums whitespace-nowrap">
                            {stage.step} / 07
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {stage.summary}
                        </p>

                        {/* Detail ringkas di seluler/tablet */}
                        {isActive && (
                          <div className="mt-4 space-y-3 border-t border-hairline pt-4 text-xs lg:hidden">
                            <ProcessStageSchematic step={stage.step} />
                            <div>
                              <span className="font-semibold text-ink">
                                Fokus Tinjauan Manusia:{' '}
                              </span>
                              <span className="text-ink-secondary">
                                {stage.humanFocus}
                              </span>
                            </div>
                            <div>
                              <span className="font-semibold text-ink">
                                Keluaran Tahap:{' '}
                              </span>
                              <span className="text-ink-secondary">
                                {stage.output}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Kanan: Panel Blueprint Spesifikasi Aktif di Desktop */}
          <div className="hidden lg:col-span-5 lg:block">
            <div
              data-testid="process-stage-detail"
              className="sticky top-24 overflow-hidden rounded-lg border border-hairline bg-canvas p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px monolith-top-beam"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-mono text-xs text-ink-subtle tabular-nums">
                    Tahap {activeStage.step} dari 07 · Spesifikasi Aktif
                  </p>
                  <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {activeStage.step}. {activeStage.title}
                  </h3>

                  <div className="mt-5">
                    <ProcessStageSchematic step={activeStage.step} />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {activeStage.summary}
                  </p>

                  <div className="mt-6 space-y-5 border-t border-hairline pt-5">
                    <div>
                      <p className="text-xs font-medium text-ink-subtle">
                        Fokus Tinjauan Manusia
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink">
                        {activeStage.humanFocus}
                      </p>
                    </div>

                    <div className="border-t border-hairline pt-4">
                      <p className="text-xs font-medium text-ink-subtle">
                        Keluaran Tahap
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink">
                        {activeStage.output}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex items-center justify-between border-t border-hairline pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (activeIndex - 1 + PROCESS_STAGES.length) %
                      PROCESS_STAGES.length;
                    handleSelectStep(PROCESS_STAGES[prevIdx].step, prevIdx);
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
                >
                  Tahap Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (activeIndex + 1) % PROCESS_STAGES.length;
                    handleSelectStep(PROCESS_STAGES[nextIdx].step, nextIdx);
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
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
