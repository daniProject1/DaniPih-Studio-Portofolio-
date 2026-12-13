import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { ServiceItem } from '../data/services';
import { ServiceDiagram } from './ServiceDiagram';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onInquire }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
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
  }, [service, onClose]);

  if (!service) return null;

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
        aria-labelledby="service-modal-title"
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-hairline bg-surface"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-medium text-ink-subtle tabular-nums">
              Layanan {service.number} · Ruang Lingkup Informasi
            </p>
            <h3
              id="service-modal-title"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup detail ${service.title}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-hairline bg-elevated text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div
          data-testid="service-modal-scroll-body"
          data-lenis-prevent
          tabIndex={0}
          className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-6 py-6 focus:outline-none sm:px-8"
        >
          <ServiceDiagram type={service.diagramType} />

          <p className="text-base leading-relaxed text-ink-secondary">
            {service.detailedOverview}
          </p>

          <div className="border-t border-hairline pt-5">
            <h4 className="text-sm font-semibold text-ink">Cakupan Hasil Kerja</h4>
            <ul className="mt-3 space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-secondary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-hairline pt-5">
            <p className="text-xs font-medium text-ink-subtle">Ideal Untuk</p>
            <p className="mt-1 text-sm text-ink-secondary">{service.idealFor}</p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-hairline px-6 py-5 sm:flex-row sm:items-center sm:justify-end sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-hairline bg-canvas px-5 py-2.5 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => onInquire(service.title)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
          >
            <span>Diskusikan Layanan Ini</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
