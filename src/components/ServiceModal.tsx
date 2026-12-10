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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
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
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#292929] bg-[#151515] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#292929] pb-5">
          <div>
            <p className="text-xs font-medium text-[#949494] tabular-nums">
              Layanan {service.number} · Ruang Lingkup Informasi
            </p>
            <h3
              id="service-modal-title"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup detail ${service.title}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#222222] text-[#B8B8B8] transition-colors duration-150 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <ServiceDiagram type={service.diagramType} />

          <p className="text-base leading-relaxed text-[#B8B8B8]">
            {service.detailedOverview}
          </p>

          <div className="border-t border-[#292929] pt-5">
            <h4 className="text-sm font-semibold text-white">Cakupan Hasil Kerja</h4>
            <ul className="mt-3 space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#B8B8B8]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#292929] pt-5">
            <p className="text-xs font-medium text-[#949494]">Ideal Untuk</p>
            <p className="mt-1 text-sm text-[#B8B8B8]">{service.idealFor}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#292929] pt-6 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#292929] bg-[#0B0B0B] px-5 py-2.5 text-sm font-medium text-[#B8B8B8] transition-colors duration-150 hover:border-[#444444] hover:text-white"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => onInquire(service.title)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#0B0B0B] transition-colors duration-150 hover:bg-[#E5E5E5]"
          >
            <span>Diskusikan Layanan Ini</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
