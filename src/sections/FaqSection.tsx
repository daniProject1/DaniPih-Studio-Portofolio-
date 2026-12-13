import { useState } from 'react';
import { ArrowDownRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/faq';
import { SplitHeading } from '../components/SplitHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative border-b border-hairline bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Kolom Kiri: Pengantar & CTA Langsung */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
              FAQ
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              Pertanyaan Umum
            </p>
            <SplitHeading
              as="h2"
              id="faq-heading"
              text="Jawaban jelas sebelum kita mulai bekerja sama."
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Ringkasan pertanyaan yang paling sering diajukan mengenai layanan,
              metode kerja human-led + AI, kualitas teknis, hingga proses
              pengiriman di DaniPih Studio.
            </p>

            <div className="relative mt-8 overflow-hidden rounded-lg border border-hairline bg-canvas p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px monolith-top-beam"
              />
              <p className="text-sm font-semibold text-ink">
                Masih ada pertanyaan spesifik?
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                Ceritakan kebutuhan proyek Anda secara singkat dan tim kami akan
                membantu merumuskan langkah awal yang paling praktis.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
              >
                <span>Hubungi DaniPih Studio</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Daftar Accordion Bernomor */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-hairline border-y border-hairline">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id} className="py-1">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors duration-150 focus-visible:outline-none"
                      >
                        <span className="flex items-start gap-4">
                          <span className="mt-1 font-mono text-xs font-medium text-ink-subtle tabular-nums">
                            {item.number}
                          </span>
                          <span className="text-base font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-ink-secondary sm:text-lg">
                            {item.question}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                            isOpen
                              ? 'border-ink bg-accent-solid text-accent-contrast'
                              : 'border-hairline bg-canvas text-ink-secondary group-hover:border-hairline-strong group-hover:text-ink'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.24,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pl-8 pr-4 sm:pl-10 sm:pr-12">
                            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
