import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from 'lucide-react';
import { motion } from 'motion/react';
import studioHorizonImg from '../assets/images/studio_ambient_grid_1797147825838.jpg';
import { CONTACT_CONFIG } from '../data/contact';
import { SERVICES } from '../data/services';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatBriefText,
  validateContactBrief,
  type ContactBriefErrors,
  type ContactBriefInput,
} from '../utils/contactFormatter';
import { Reveal } from '../components/Reveal';
import { SplitHeading } from '../components/SplitHeading';

interface ContactSectionProps {
  preselectedService: string;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"
      />
    </svg>
  );
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [formState, setFormState] = useState<ContactBriefInput>({
    name: '',
    email: '',
    service: preselectedService || SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<ContactBriefErrors>({});
  const [preparedBrief, setPreparedBrief] = useState<ContactBriefInput | null>(
    null
  );
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, service: preselectedService }));
      setPreparedBrief(null);
    }
  }, [preselectedService]);

  const directMailto = buildMailtoUrl(CONTACT_CONFIG.emailAddress);
  const directWhatsApp = buildWhatsAppUrl(CONTACT_CONFIG.whatsappNumber);

  const handleCopyBrief = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(formatBriefText(preparedBrief));
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactBrief(formState);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setPreparedBrief(null);
      return;
    }

    setPreparedBrief({ ...formState });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      {/* Latar Horizon Futuristik Monokrom dengan Scrim Keterbacaan Tinggi */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={studioHorizonImg}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-bottom opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas/85 to-canvas/95" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Kolom Kiri: Headline CTA Kuat + Saluran Langsung WhatsApp & Email */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
                Kontak &amp; Kolaborasi
              </p>
              <SplitHeading
                as="h2"
                id="contact-heading"
                text="Mulai diskusi proyek bersama DaniPih Studio."
                className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
              />
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Punya rencana website, sistem desain UI/UX, identitas merek, atau
                alur kerja AI terapan? Hubungi kami langsung melalui WhatsApp
                atau Email, atau siapkan ringkasan proyek di samping.
              </p>

              {/* Kartu Kontak Langsung (Hanya WhatsApp & Email tanpa menampilkan nomor/email) */}
              <div className="mt-8 space-y-4">
                <motion.a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hubungi DaniPih Studio melalui WhatsApp"
                  whileHover={{ y: -2, transition: { duration: 0.18 } }}
                  className="group relative block overflow-hidden rounded-lg border border-hairline bg-surface/95 p-5 backdrop-blur-sm transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px monolith-top-beam opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-hairline bg-canvas text-ink transition-colors duration-150 group-hover:border-hairline-strong">
                        <WhatsAppIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-ink-subtle">
                          WhatsApp
                        </p>
                        <p className="mt-0.5 text-base font-semibold tracking-tight text-ink">
                          {CONTACT_CONFIG.whatsappUsername}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-xs text-ink-subtle">
                    {CONTACT_CONFIG.whatsappDisplayNote}
                  </p>
                </motion.a>

                <motion.a
                  href={directMailto}
                  aria-label="Kirim email ke DaniPih Studio"
                  whileHover={{ y: -2, transition: { duration: 0.18 } }}
                  className="group block rounded-lg border border-hairline bg-surface/95 p-5 backdrop-blur-sm transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-hairline bg-canvas text-ink transition-colors duration-150 group-hover:border-hairline-strong">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-ink-subtle">
                          Email
                        </p>
                        <p className="mt-0.5 text-base font-semibold tracking-tight text-ink">
                          {CONTACT_CONFIG.emailDisplayLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-xs text-ink-subtle">
                    {CONTACT_CONFIG.emailDisplayNote}
                  </p>
                </motion.a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Penyusun Brief Proyek Murni Frontend */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-lg border border-hairline bg-surface/95 p-6 backdrop-blur-sm sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px monolith-top-beam"
              />

              <div className="border-b border-hairline pb-5">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  Siapkan Ringkasan Proyek
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-subtle">
                  {CONTACT_CONFIG.responseNote}
                </p>
              </div>

              {preparedBrief ? (
                <div
                  data-testid="contact-brief-ready"
                  aria-live="polite"
                  className="mt-6 space-y-6"
                >
                  <div className="rounded-md border border-hairline-strong bg-canvas p-5">
                    <p className="text-sm font-semibold text-ink">
                      Ringkasan proyek Anda siap dikirim.
                    </p>
                    <p className="mt-1 text-xs text-ink-subtle">
                      Pilih saluran di bawah untuk membuka pesan terisi otomatis
                      lewat WhatsApp atau aplikasi Email perangkat Anda.
                    </p>
                    <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md border border-hairline bg-surface p-4 font-sans text-xs leading-relaxed text-ink">
                      {formatBriefText(preparedBrief)}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        CONTACT_CONFIG.whatsappNumber,
                        preparedBrief
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-contrast whitespace-nowrap transition-colors duration-150 hover:bg-accent-hover"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Kirim via WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoUrl(
                        CONTACT_CONFIG.emailAddress,
                        preparedBrief
                      )}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-hairline bg-canvas px-5 py-2.5 text-sm font-medium text-ink whitespace-nowrap transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-ink-secondary whitespace-nowrap transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4 text-ink" aria-hidden="true" />
                          <span className="text-ink">Ringkasan Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Salin Teks</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreparedBrief(null)}
                      className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium text-ink-subtle underline-offset-4 hover:text-ink hover:underline sm:ml-auto"
                    >
                      Ubah detail
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-ink"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formState.name}
                        onChange={(event) => {
                          setFormState((prev) => ({
                            ...prev,
                            name: event.target.value,
                          }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Budi Santoso"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className="mt-2 w-full min-h-[44px] rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus:border-ink focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-2 flex items-start gap-1.5 text-xs font-medium text-ink"
                        >
                          <AlertCircle
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-secondary"
                            aria-hidden="true"
                          />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-ink"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formState.email}
                        onChange={(event) => {
                          setFormState((prev) => ({
                            ...prev,
                            email: event.target.value,
                          }));
                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        placeholder="nama@perusahaan.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className="mt-2 w-full min-h-[44px] rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus:border-ink focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-2 flex items-start gap-1.5 text-xs font-medium text-ink"
                        >
                          <AlertCircle
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-secondary"
                            aria-hidden="true"
                          />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-ink"
                    >
                      Bidang Layanan
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formState.service}
                      onChange={(event) => {
                        setFormState((prev) => ({
                          ...prev,
                          service: event.target.value,
                        }));
                        if (errors.service) {
                          setErrors((prev) => ({
                            ...prev,
                            service: undefined,
                          }));
                        }
                      }}
                      className="mt-2 w-full min-h-[44px] rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink transition-colors duration-150 focus:border-ink focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Diskusi Umum Studio">
                        Diskusi Umum Studio
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-ink"
                    >
                      Ringkasan Proyek
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={(event) => {
                        setFormState((prev) => ({
                          ...prev,
                          message: event.target.value,
                        }));
                        if (errors.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }
                      }}
                      placeholder="Ceritakan tujuan, perkiraan jadwal, dan apa yang ingin Anda bangun..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className="mt-2 w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-subtle transition-colors duration-150 focus:border-ink focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-2 flex items-start gap-1.5 text-xs font-medium text-ink"
                      >
                        <AlertCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-secondary"
                          aria-hidden="true"
                        />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-ink-subtle">
                      Berjalan penuh di browser Anda. Tanpa penyimpanan server.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-accent-solid px-6 py-3 text-sm font-medium text-accent-contrast whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent-hover"
                    >
                      Siapkan Pesan Proyek
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
