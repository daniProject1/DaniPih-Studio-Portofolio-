import {
  ArrowUpRight,
  Clock,
  Database,
  Eye,
  Plus,
  Star,
  TrendingUp,
} from 'lucide-react';
import { ResilientImage } from '../../components/ResilientImage';
import { VisitorAnalyticsChart } from './VisitorAnalyticsChart';
import type {
  AnalyticsRangePreset,
  AuditLogEntry,
  ProductItem,
} from '../../types/product';
import type { AnalyticsSummary } from '../../utils/analyticsAggregator';

interface OverviewSectionProps {
  adminName: string;
  products: ProductItem[];
  auditLogs: AuditLogEntry[];
  analyticsSummary: AnalyticsSummary;
  rangePreset: AnalyticsRangePreset;
  customStart: string;
  customEnd: string;
  seeding: boolean;
  onRangeChange: (preset: AnalyticsRangePreset) => void;
  onCustomDatesChange: (start: string, end: string) => void;
  onCreateProduct: () => void;
  onEditProduct: (product: ProductItem) => void;
  onPreviewProduct: (product: ProductItem) => void;
  onOpenProducts: () => void;
  onOpenSecurity: () => void;
  onSeedStarter: () => void;
}

function formatDateTime(date?: Date | null): string {
  if (!date) return '—';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return '—';
  }
}

function formatDeltaBadge(delta: number | null): string {
  if (delta === null) return 'Periode awal';
  if (delta > 0) return `+${delta}% vs periode sebelumnya`;
  if (delta < 0) return `${delta}% vs periode sebelumnya`;
  return '0% vs periode sebelumnya';
}

export function OverviewSection({
  adminName,
  products,
  auditLogs,
  analyticsSummary,
  rangePreset,
  customStart,
  customEnd,
  seeding,
  onRangeChange,
  onCustomDatesChange,
  onCreateProduct,
  onEditProduct,
  onPreviewProduct,
  onOpenProducts,
  onOpenSecurity,
  onSeedStarter,
}: OverviewSectionProps) {
  const totalProducts = products.length;
  const publishedProducts = products.filter((p) => p.status === 'published');
  const draftCount = products.filter((p) => p.status === 'draft').length;
  const archivedCount = products.filter((p) => p.status === 'archived').length;

  const todayFormatted = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  // Urutkan performa produk berdasarkan jumlah kunjungan nyata, lalu terbaru
  const topProducts = [...products]
    .sort((a, b) => {
      const viewsA = analyticsSummary.productViewCounts[a.id] ?? 0;
      const viewsB = analyticsSummary.productViewCounts[b.id] ?? 0;
      if (viewsB !== viewsA) return viewsB - viewsA;
      const timeA = a.publishedAt?.getTime() ?? a.createdAt?.getTime() ?? 0;
      const timeB = b.publishedAt?.getTime() ?? b.createdAt?.getTime() ?? 0;
      return timeB - timeA;
    })
    .slice(0, 5);

  const recentLogs = auditLogs.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Main Welcome Header */}
      <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-ink-subtle">{todayFormatted}</p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Selamat Datang Kembali, {adminName}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Kelola produk digital dan pantau performa studio DaniPih Studio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {totalProducts === 0 && (
            <button
              type="button"
              disabled={seeding}
              onClick={onSeedStarter}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-hairline-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-elevated disabled:opacity-60"
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {seeding ? 'Memuat Data...' : 'Muat Data Awal Studio'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={onCreateProduct}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Produk Baru</span>
          </button>
        </div>
      </div>

      {/* Statistics Overview — Proporsi Bervariasi (Anti-Template Seragam) */}
      <section aria-label="Statistik Utama Studio" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Blok Metrik Trafik Utama (7 Kolom) */}
        <div className="grid grid-cols-1 divide-y divide-hairline rounded-lg border border-hairline bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-7">
          <div className="flex flex-col justify-between p-5">
            <p className="text-[11px] font-medium tracking-wider uppercase text-ink-subtle">
              Sesi Pengunjung
            </p>
            <div className="mt-4">
              <p className="font-display text-3xl font-semibold tracking-tight text-ink tabular-nums">
                {analyticsSummary.totalSessions}
              </p>
              <p className="mt-1.5 text-[11px] text-ink-secondary">
                {formatDeltaBadge(analyticsSummary.sessionsDeltaPct)}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between p-5">
            <p className="text-[11px] font-medium tracking-wider uppercase text-ink-subtle">
              Total Page Views
            </p>
            <div className="mt-4">
              <p className="font-display text-3xl font-semibold tracking-tight text-ink tabular-nums">
                {analyticsSummary.totalPageViews}
              </p>
              <p className="mt-1.5 text-[11px] text-ink-secondary">
                {formatDeltaBadge(analyticsSummary.pageViewsDeltaPct)}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between p-5">
            <p className="text-[11px] font-medium tracking-wider uppercase text-ink-subtle">
              Kunjungan Produk
            </p>
            <div className="mt-4">
              <p className="font-display text-3xl font-semibold tracking-tight text-ink tabular-nums">
                {analyticsSummary.totalProductViews}
              </p>
              <p className="mt-1.5 text-[11px] text-ink-secondary">
                Klik detail katalog publik
              </p>
            </div>
          </div>
        </div>

        {/* Blok Ringkasan Katalog Produk (5 Kolom) */}
        <div className="flex flex-col justify-between rounded-lg border border-hairline bg-surface p-5 lg:col-span-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium tracking-wider uppercase text-ink-subtle">
                Inventaris Katalog
              </p>
              <p className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-ink tabular-nums">
                {totalProducts}{' '}
                <span className="font-sans text-xs font-normal text-ink-secondary">
                  total produk
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenProducts}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-ink"
            >
              <span>Kelola</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-hairline pt-4">
            <div>
              <p className="text-[11px] text-ink-subtle">Terpublikasi</p>
              <p className="mt-0.5 font-display text-lg font-semibold text-ink tabular-nums">
                {publishedProducts.length}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-ink-subtle">Draft</p>
              <p className="mt-0.5 font-display text-lg font-semibold text-ink tabular-nums">
                {draftCount}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-ink-subtle">Diarsipkan</p>
              <p className="mt-0.5 font-display text-lg font-semibold text-ink tabular-nums">
                {archivedCount}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grafik Visitor Analytics */}
      <VisitorAnalyticsChart
        summary={analyticsSummary}
        rangePreset={rangePreset}
        customStart={customStart}
        customEnd={customEnd}
        onRangeChange={onRangeChange}
        onCustomDatesChange={onCustomDatesChange}
        compact
      />

      {/* Baris Bawah: Performa Produk (7 Cols) + Aktivitas Terbaru (5 Cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Performa Produk */}
        <section className="rounded-lg border border-hairline bg-surface lg:col-span-7">
          <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-ink">
                Performa &amp; Status Produk
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenProducts}
              className="text-xs font-medium text-ink-secondary hover:text-ink"
            >
              Semua Produk
            </button>
          </div>

          {topProducts.length === 0 ? (
            <div className="p-6 text-xs text-ink-secondary">
              Belum ada produk tersimpan. Tambahkan produk pertama atau muat data
              awal studio untuk melihat performa di sini.
            </div>
          ) : (
            <div className="divide-y divide-hairline">
              {topProducts.map((product) => {
                const viewCount =
                  analyticsSummary.productViewCounts[product.id] ?? 0;
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-elevated/40"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="h-10 w-14 shrink-0 overflow-hidden rounded border border-hairline bg-canvas">
                        {product.coverUrl && (
                          <ResilientImage
                            src={product.coverUrl}
                            alt=""
                            fallbackLabel={product.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-xs font-semibold text-ink">
                            {product.name}
                          </p>
                          {product.featured && (
                            <Star
                              className="h-3 w-3 shrink-0 fill-current text-ink"
                              aria-label="Produk unggulan"
                            />
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-ink-subtle">
                          {product.categoryName} ·{' '}
                          <span className="uppercase">{product.status}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <div className="text-right">
                        <p className="font-mono text-xs font-semibold text-ink tabular-nums">
                          {viewCount}
                        </p>
                        <p className="text-[10px] text-ink-subtle">kunjungan</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onPreviewProduct(product)}
                          aria-label={`Pratinjau ${product.name}`}
                          className="rounded border border-hairline bg-canvas p-1.5 text-ink-secondary hover:border-hairline-strong hover:text-ink"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditProduct(product)}
                          className="rounded border border-hairline bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink hover:border-hairline-strong"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Aktivitas Terbaru (Audit Log Nyata) */}
        <section className="rounded-lg border border-hairline bg-surface lg:col-span-5">
          <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-ink">
                Aktivitas Terbaru
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenSecurity}
              className="text-xs font-medium text-ink-secondary hover:text-ink"
            >
              Log Lengkap
            </button>
          </div>

          {recentLogs.length === 0 ? (
            <div className="p-6 text-xs text-ink-secondary">
              Belum ada aktivitas admin yang tercatat pada log audit.
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {recentLogs.map((log) => (
                <li key={log.id} className="px-5 py-3.5">
                  <p className="text-xs font-medium leading-snug text-ink">
                    {log.summary}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[10px] text-ink-subtle">
                    <span className="truncate">{log.actorEmail}</span>
                    <span className="shrink-0 tabular-nums">
                      {formatDateTime(log.createdAt)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
