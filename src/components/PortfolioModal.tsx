import { useEffect } from 'react';
import { ArrowRight, Check, Info, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { PortfolioItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onDiscuss: (item: PortfolioItem) => void;
}

export function PortfolioModal({ item, onClose, onDiscuss }: PortfolioModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isDarkLogoPlate =
    item.imageStyle === 'logo-plate' && item.imageUrl.includes('07-versi-gelap');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolio-modal-title"
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[88dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-lg border border-hairline bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
          <div>
            <p className="text-xs font-medium text-ink-secondary tabular-nums">
              <span className="text-ink">{item.classification}</span>
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              <span>{item.category}</span>
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              <span>{item.year}</span>
            </p>
            <h3
              id="portfolio-modal-title"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup detail ${item.title}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-hairline bg-elevated text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="overflow-hidden rounded-lg border border-hairline bg-canvas">
            {item.imageStyle === 'logo-plate' ? (
              <div
                className={`flex aspect-video w-full items-center justify-center p-8 ${
                  isDarkLogoPlate ? 'bg-[#0B0B0B]' : 'bg-[#EDEDED]'
                }`}
              >
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  loading="eager"
                  fallbackLabel={item.title}
                  className={`max-h-52 w-auto object-contain ${
                    isDarkLogoPlate
                      ? 'danipih-logo-dark-blend'
                      : 'mix-blend-multiply'
                  }`}
                />
              </div>
            ) : (
              <ResilientImage
                src={item.imageUrl}
                alt={item.imageAlt}
                loading="eager"
                fallbackLabel={item.title}
                className="aspect-video w-full object-cover"
              />
            )}
          </div>

          <div className="flex items-start gap-3 rounded-md border border-hairline bg-canvas px-4 py-3 text-sm text-ink-secondary">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
            <span>{item.scopeNote}</span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-ink">Tujuan</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {item.objective}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink">Pendekatan Studio</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {item.approach}
              </p>
            </div>
          </div>

          <div className="border-t border-hairline pt-5">
            <h4 className="text-sm font-semibold text-ink">Elemen &amp; Hasil Utama</h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {item.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-hairline bg-canvas px-5 py-2.5 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => onDiscuss(item)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
          >
            <span>Diskusikan Ruang Lingkup Serupa</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
