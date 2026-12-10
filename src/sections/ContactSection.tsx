import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { motion } from 'motion/react';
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
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, service: preselectedService }));
      setPreparedBrief(null);
    }
  }, [preselectedService]);

  const directMailto = buildMailtoUrl(CONTACT_CONFIG.emailAddress);
  const directWhatsApp = buildWhatsAppUrl(CONTACT_CONFIG.whatsappNumber);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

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
      className="border-b border-[#292929] bg-[#0B0B0B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kolom Kiri: Saluran Langsung WhatsApp & Email Saja */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#949494]">Kontak</p>
              <SplitHeading
                as="h2"
                id="contact-heading"
                text="Mulai diskusi proyek bersama DaniPih Studio."
                className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-[#B8B8B8] sm:text-base">
                Punya rencana website, sistem desain UI/UX, identitas merek, atau
                alur kerja AI terapan? Hubungi kami langsung melalui WhatsApp
                atau Email, atau siapkan ringkasan proyek di samping.
              </p>

              {/* Kartu Kontak Langsung (Hanya WhatsApp & Email) */}
              <div className="mt-8 space-y-4">
                <motion.a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hubungi DaniPih Studio melalui WhatsApp"
                  whileHover={{ y: -3, transition: { duration: 0.18 } }}
                  className="group block rounded-lg border border-[#292929] bg-[#151515] p-5 transition-colors duration-150 hover:border-[#4A4A4A] hover:bg-[#1A1A1A]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#0B0B0B] text-white">
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#949494]">
                          WhatsApp
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-white tabular-nums">
                          {CONTACT_CONFIG.whatsappFormattedDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#949494] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-xs text-[#949494]">
                    {CONTACT_CONFIG.whatsappDisplayNote}
                  </p>
                </motion.a>

                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.18 } }}
                  className="rounded-lg border border-[#292929] bg-[#151515] p-5 transition-colors duration-150 hover:border-[#4A4A4A]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#0B0B0B] text-white">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#949494]">
                          Email
                        </p>
                        <a
                          href={directMailto}
                          className="mt-0.5 block text-sm font-semibold text-white hover:underline break-all"
                        >
                          {CONTACT_CONFIG.emailAddress}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Salin alamat email studio"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#292929] bg-[#0B0B0B] px-3 py-1.5 text-xs font-medium text-[#B8B8B8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#4A4A4A] hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                          <span className="text-white">Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-[#949494]">
                    {CONTACT_CONFIG.emailDisplayNote}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Penyusun Brief Proyek Murni Frontend */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-[#292929] bg-[#151515] p-6 sm:p-8">
              <div className="border-b border-[#292929] pb-5">
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Siapkan Ringkasan Proyek
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#949494]">
                  {CONTACT_CONFIG.responseNote}
                </p>
              </div>

              {preparedBrief ? (
                <div
                  data-testid="contact-brief-ready"
                  aria-live="polite"
                  className="mt-6 space-y-6"
                >
                  <div className="rounded-md border border-[#3A3A3A] bg-[#0B0B0B] p-5">
                    <p className="text-sm font-semibold text-white">
                      Ringkasan proyek Anda siap dikirim.
                    </p>
                    <p className="mt-1 text-xs text-[#949494]">
                      Pilih saluran di bawah untuk membuka pesan terisi otomatis
                      lewat WhatsApp atau aplikasi Email perangkat Anda.
                    </p>
                    <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md border border-[#222222] bg-[#151515] p-4 font-sans text-xs leading-relaxed text-[#E5E5E5]">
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
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#0B0B0B] whitespace-nowrap transition-colors duration-150 hover:bg-[#E5E5E5]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim via WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoUrl(
                        CONTACT_CONFIG.emailAddress,
                        preparedBrief
                      )}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#292929] bg-[#0B0B0B] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:border-[#4A4A4A] hover:bg-[#222222]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#292929] bg-[#0B0B0B] px-4 py-2.5 text-sm font-medium text-[#B8B8B8] whitespace-nowrap transition-colors duration-150 hover:border-[#4A4A4A] hover:text-white"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4 text-white" aria-hidden="true" />
                          <span className="text-white">Ringkasan Tersalin</span>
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
                      className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium text-[#949494] underline-offset-4 hover:text-white hover:underline sm:ml-auto"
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
                        className="block text-xs font-medium text-[#E5E5E5]"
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
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Budi Santoso"
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-[#292929] bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] transition-colors duration-150 focus:border-white focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[#F5B5B5]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#E5E5E5]"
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
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder="nama@perusahaan.com"
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-[#292929] bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] transition-colors duration-150 focus:border-white focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[#F5B5B5]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[#E5E5E5]"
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
                          setErrors((prev) => ({ ...prev, service: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={
                        errors.service ? 'contact-service-error' : undefined
                      }
                      className="mt-2 block w-full min-h-[44px] rounded-md border border-[#292929] bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-white transition-colors duration-150 focus:border-white focus:outline-none"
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
                    {errors.service && (
                      <p
                        id="contact-service-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#F5B5B5]"
                      >
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#E5E5E5]"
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
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Ceritakan tujuan, perkiraan jadwal, dan apa yang ingin Anda bangun..."
                      className="mt-2 block w-full rounded-md border border-[#292929] bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] transition-colors duration-150 focus:border-white focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#F5B5B5]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#949494]">
                      Berjalan penuh di browser Anda. Tanpa penyimpanan server.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-medium text-[#0B0B0B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5E5E5]"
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
