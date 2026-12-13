import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  Globe,
  Play,
  Star,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { ProductItem } from '../types/product';
import {
  isSafeOptionalUrl,
  resolveSafeVideoEmbed,
} from '../utils/productValidation';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onDiscuss?: (product: ProductItem) => void;
  isPreview?: boolean;
}

function formatPublishedDate(date?: Date | null): string {
  if (!date) return '';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return '';
  }
}

export function ProductDetailModal({
  product,
  onClose,
  onDiscuss,
  isPreview = false,
}: ProductDetailModalProps) {
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);

  const mediaItems = useMemo(() => {
    if (!product) return [];
    const items: Array<
      | { kind: 'image'; url: string; label: string }
      | { kind: 'video'; embed: ReturnType<typeof resolveSafeVideoEmbed>; label: string }
    > = [];

    const seen = new Set<string>();
    const addImage = (url: string, label: string) => {
      const trimmed = url.trim();
      if (!trimmed || !isSafeOptionalUrl(trimmed) || seen.has(trimmed)) return;
      seen.add(trimmed);
      items.push({ kind: 'image', url: trimmed, label });
    };

    if (product.coverUrl) {
      addImage(product.coverUrl, 'Sampul Produk');
    }

    product.galleryUrls.forEach((url, idx) => {
      addImage(url, `Galeri ${idx + 1}`);
    });

    if (product.videoUrl) {
      const resolved = resolveSafeVideoEmbed(product.videoUrl);
      if (resolved.type !== 'none' && resolved.type !== 'unsupported') {
        items.push({ kind: 'video', embed: resolved, label: 'Video Demo' });
      }
    }

    return items;
  }, [product]);

  useEffect(() => {
    setActiveMediaIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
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
  }, [product, onClose]);

  if (!product) return null;

  const activeMedia = mediaItems[activeMediaIndex] ?? mediaItems[0] ?? null;
  const publishedDateLabel = formatPublishedDate(product.publishedAt);
  const paragraphs = product.fullDescription
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const externalLinks = [
    {
      key: 'website',
      label: 'Website',
      url: product.websiteUrl,
      icon: Globe,
    },
    {
      key: 'demo',
      label: 'Demo Langsung',
      url: product.demoUrl,
      icon: ExternalLink,
    },
    {
      key: 'docs',
      label: 'Dokumentasi',
      url: product.documentationUrl,
      icon: BookOpen,
    },
    {
      key: 'download',
      label: 'Unduh',
      url: product.downloadUrl,
      icon: Download,
    },
  ].filter(
    (link) => link.url.trim().length > 0 && isSafeOptionalUrl(link.url)
  );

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
        aria-labelledby="product-modal-title"
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[88dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-lg border border-hairline bg-surface p-6 sm:p-8"
      >
        {isPreview && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-md border border-hairline-strong bg-canvas px-4 py-2.5 text-xs text-ink-secondary">
            <span>
              <strong className="font-semibold text-ink">Mode Pratinjau Admin</strong>{' '}
              — Tampilan ini mencerminkan bagaimana pengunjung melihat produk setelah dipublikasikan.
            </span>
            <span className="shrink-0 font-mono text-[11px] uppercase text-ink">
              {product.status}
            </span>
          </div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
          <div className="flex items-start gap-4">
            {product.logoUrl && isSafeOptionalUrl(product.logoUrl) && (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-hairline bg-canvas p-1.5">
                <ResilientImage
                  src={product.logoUrl}
                  alt={`Logo ${product.name}`}
                  loading="eager"
                  fallbackLabel={product.name}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-ink-subtle">
                <span className="text-ink">{product.categoryName || 'Produk Digital'}</span>
                {product.featured && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-ink">
                      <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Unggulan</span>
                    </span>
                  </>
                )}
                {publishedDateLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{publishedDateLabel}</span>
                  </>
                )}
              </div>
              <h3
                id="product-modal-title"
                className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                {product.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup detail ${product.name}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-hairline bg-elevated text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Media Stage + Thumbnails */}
        <div className="mt-6 space-y-6">
          {activeMedia && (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-lg border border-hairline bg-canvas">
                {activeMedia.kind === 'image' ? (
                  <ResilientImage
                    src={activeMedia.url}
                    alt={`${product.name} — ${activeMedia.label}`}
                    loading="eager"
                    fallbackLabel={product.name}
                    className="aspect-video w-full object-cover"
                  />
                ) : activeMedia.embed.type === 'direct' ? (
                  <video
                    src={activeMedia.embed.srcUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full bg-black object-contain"
                  >
                    Browser Anda tidak mendukung pemutaran video HTML5.
                  </video>
                ) : activeMedia.embed.type === 'youtube' ||
                  activeMedia.embed.type === 'vimeo' ? (
                  <iframe
                    src={activeMedia.embed.embedUrl}
                    title={`Video ${product.name}`}
                    className="aspect-video w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : null}
              </div>

              {mediaItems.length > 1 && (
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Galeri media produk"
                >
                  {mediaItems.map((media, idx) => {
                    const isSelected = idx === activeMediaIndex;
                    return (
                      <button
                        key={`${media.kind}-${idx}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveMediaIndex(idx)}
                        className={`relative flex h-14 w-24 items-center justify-center overflow-hidden rounded-md border transition-colors duration-150 ${
                          isSelected
                            ? 'border-ink ring-1 ring-ink'
                            : 'border-hairline opacity-75 hover:border-hairline-strong hover:opacity-100'
                        }`}
                      >
                        {media.kind === 'image' ? (
                          <img
                            src={media.url}
                            alt={media.label}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-canvas text-ink">
                            <Play className="h-4 w-4" aria-hidden="true" />
                            <span className="text-[10px] font-medium">Video</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Ringkasan & Deskripsi Lengkap */}
          <div className="space-y-4">
            <p className="text-base font-medium leading-relaxed text-ink">
              {product.shortDescription}
            </p>
            <div className="space-y-3 border-t border-hairline pt-4">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-ink-secondary sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Tautan Eksternal Tervalidasi */}
          {externalLinks.length > 0 && (
            <div className="border-t border-hairline pt-5">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-ink-subtle">
                Tautan Terkait
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {externalLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.key}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-hairline bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
                    >
                      <Icon className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Modal */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-hairline bg-canvas px-5 py-2.5 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
          >
            Tutup
          </button>
          {!isPreview && onDiscuss && (
            <button
              type="button"
              onClick={() => onDiscuss(product)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
            >
              <span>Tanyakan Produk Ini</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
