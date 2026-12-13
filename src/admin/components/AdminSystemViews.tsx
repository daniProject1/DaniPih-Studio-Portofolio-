import { useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Edit3,
  Globe,
  History,
  KeyRound,
  Lock,
  LogOut,
  Moon,
  ShieldCheck,
  Sun,
  Trash2,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { VisitorAnalyticsChart } from './VisitorAnalyticsChart';
import {
  slugifyText,
  validateCategoryInput,
  type CategoryValidationErrors,
} from '../../utils/productValidation';
import type { ThemeMode } from '../../hooks/useTheme';
import type {
  AdminRole,
  AnalyticsEvent,
  AnalyticsRangePreset,
  AuditLogEntry,
  ProductCategory,
  ProductCategoryInput,
  ProductItem,
} from '../../types/product';
import type { AnalyticsSummary } from '../../utils/analyticsAggregator';

function formatTimestamp(date?: Date | null): string {
  if (!date) return '—';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return '—';
  }
}

// ---------------------------------------------------------------------------
// 1. CATEGORIES SECTION
// ---------------------------------------------------------------------------

interface CategoriesSectionProps {
  categories: ProductCategory[];
  products: ProductItem[];
  onSaveCategory: (
    input: ProductCategoryInput,
    editingId: string | null
  ) => Promise<void>;
  onRequestDeleteCategory: (category: ProductCategory) => void;
}

export function CategoriesSection({
  categories,
  products,
  onSaveCategory,
  onRequestDeleteCategory,
}: CategoriesSectionProps) {
  const [editingCategory, setEditingCategory] =
    useState<ProductCategory | null>(null);
  const [form, setForm] = useState<ProductCategoryInput>({
    name: '',
    slug: '',
    description: '',
    displayOrder: categories.length + 1,
  });
  const [errors, setErrors] = useState<CategoryValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const productCountByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of products) {
      if (p.categoryId) {
        counts[p.categoryId] = (counts[p.categoryId] ?? 0) + 1;
      }
    }
    return counts;
  }, [products]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateCategoryInput(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      await onSaveCategory(form, editingCategory?.id ?? null);
      setEditingCategory(null);
      setForm({
        name: '',
        slug: '',
        description: '',
        displayOrder: categories.length + 1,
      });
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-hairline pb-5">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
          Struktur Katalog
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          Kategori Produk
        </h1>
        <p className="mt-1 text-xs text-ink-secondary">
          Atur kategori yang tampil pada filter katalog publik DaniPih Studio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form Tambah / Edit */}
        <section className="rounded-lg border border-hairline bg-surface p-6 lg:col-span-5">
          <h2 className="text-sm font-semibold text-ink">
            {editingCategory ? 'Edit Kategori' : 'Tambah Kategori Baru'}
          </h2>
          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="cat-name"
                className="block text-xs font-medium text-ink"
              >
                Nama Kategori *
              </label>
              <input
                id="cat-name"
                type="text"
                value={form.name}
                onChange={(e) => {
                  const val = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    name: val,
                    slug: editingCategory ? prev.slug : slugifyText(val),
                  }));
                }}
                placeholder="UI Kit & Sistem Desain"
                className="mt-1.5 block min-h-[40px] w-full rounded-md border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-300">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="cat-slug"
                className="block text-xs font-medium text-ink"
              >
                Slug *
              </label>
              <input
                id="cat-slug"
                type="text"
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    slug: slugifyText(e.target.value),
                  }))
                }
                placeholder="ui-kit-sistem-desain"
                className="mt-1.5 block min-h-[40px] w-full rounded-md border border-hairline bg-canvas px-3 font-mono text-xs text-ink focus:border-ink focus:outline-none"
              />
              {errors.slug && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-300">
                  {errors.slug}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="cat-desc"
                className="block text-xs font-medium text-ink"
              >
                Deskripsi Singkat
              </label>
              <textarea
                id="cat-desc"
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                className="mt-1.5 block w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-ink focus:outline-none"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-300">
                  {errors.description}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="cat-order"
                className="block text-xs font-medium text-ink"
              >
                Urutan Tampil
              </label>
              <input
                id="cat-order"
                type="number"
                min={0}
                max={999}
                value={form.displayOrder}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    displayOrder: Number(e.target.value) || 0,
                  }))
                }
                className="mt-1.5 block min-h-[40px] w-28 rounded-md border border-hairline bg-canvas px-3 text-xs text-ink tabular-nums focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[40px] items-center rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover disabled:opacity-50"
              >
                {submitting
                  ? 'Menyimpan...'
                  : editingCategory
                    ? 'Simpan Kategori'
                    : 'Tambah Kategori'}
              </button>
              {editingCategory && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCategory(null);
                    setForm({
                      name: '',
                      slug: '',
                      description: '',
                      displayOrder: categories.length + 1,
                    });
                    setErrors({});
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-md border border-hairline bg-canvas px-3.5 py-2 text-xs text-ink-secondary hover:text-ink"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Daftar Kategori */}
        <section className="space-y-3 lg:col-span-7">
          {categories.length === 0 ? (
            <div className="rounded-lg border border-hairline bg-surface p-8 text-center text-xs text-ink-secondary">
              Belum ada kategori tersimpan. Tambahkan kategori pertama di
              samping kiri.
            </div>
          ) : (
            categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-start justify-between gap-4 rounded-lg border border-hairline bg-surface p-5 transition-colors hover:border-hairline-strong"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                      #{cat.displayOrder}
                    </span>
                    <h3 className="text-sm font-semibold text-ink">
                      {cat.name}
                    </h3>
                    <span className="font-mono text-[11px] text-ink-subtle">
                      /{cat.slug}
                    </span>
                  </div>
                  {cat.description && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {cat.description}
                    </p>
                  )}
                  <p className="mt-2 font-mono text-[11px] text-ink-subtle tabular-nums">
                    {productCountByCategory[cat.id] ?? 0} produk dalam kategori
                    ini
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCategory(cat);
                      setForm({
                        name: cat.name,
                        slug: cat.slug,
                        description: cat.description,
                        displayOrder: cat.displayOrder,
                      });
                      setErrors({});
                    }}
                    aria-label={`Edit kategori ${cat.name}`}
                    className="rounded border border-hairline bg-canvas p-1.5 text-ink-secondary hover:border-hairline-strong hover:text-ink"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestDeleteCategory(cat)}
                    aria-label={`Hapus kategori ${cat.name}`}
                    className="rounded border border-hairline bg-canvas p-1.5 text-ink-subtle hover:border-red-500/60 hover:text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. ANALYTICS DEEP-DIVE SECTION
// ---------------------------------------------------------------------------

interface AnalyticsSectionProps {
  analyticsEvents: AnalyticsEvent[];
  analyticsSummary: AnalyticsSummary;
  products: ProductItem[];
  rangePreset: AnalyticsRangePreset;
  customStart: string;
  customEnd: string;
  onRangeChange: (preset: AnalyticsRangePreset) => void;
  onCustomDatesChange: (start: string, end: string) => void;
}

export function AnalyticsSection({
  analyticsEvents,
  analyticsSummary,
  products,
  rangePreset,
  customStart,
  customEnd,
  onRangeChange,
  onCustomDatesChange,
}: AnalyticsSectionProps) {
  const pathBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const ev of analyticsEvents) {
      if (
        ev.dateKey >= analyticsSummary.rangeStartKey &&
        ev.dateKey <= analyticsSummary.rangeEndKey
      ) {
        const key = ev.path || '/';
        counts[key] = (counts[key] ?? 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [
    analyticsEvents,
    analyticsSummary.rangeStartKey,
    analyticsSummary.rangeEndKey,
  ]);

  const rankedProducts = useMemo(() => {
    return [...products]
      .map((product) => ({
        product,
        views: analyticsSummary.productViewCounts[product.id] ?? 0,
      }))
      .sort((a, b) => b.views - a.views);
  }, [products, analyticsSummary.productViewCounts]);

  return (
    <div className="space-y-6">
      <div className="border-b border-hairline pb-5">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
          Analitik Pengunjung Nyata
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          Visitor &amp; Product Analytics
        </h1>
        <p className="mt-1 text-xs text-ink-secondary">
          Pencatatan kunjungan halaman publik dan klik detail produk secara
          ramah privasi (tanpa menyimpan alamat IP atau data pribadi
          pengunjung).
        </p>
      </div>

      {/* Grafik Utama Ukuran Penuh */}
      <VisitorAnalyticsChart
        summary={analyticsSummary}
        rangePreset={rangePreset}
        customStart={customStart}
        customEnd={customEnd}
        onRangeChange={onRangeChange}
        onCustomDatesChange={onCustomDatesChange}
      />

      {/* Breakdown 2 Kolom */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Peringkat Produk Berdasarkan Kunjungan */}
        <section className="rounded-lg border border-hairline bg-surface lg:col-span-7">
          <div className="border-b border-hairline px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">
              Kunjungan per Produk ({analyticsSummary.rangeStartKey} –{' '}
              {analyticsSummary.rangeEndKey})
            </h2>
          </div>

          {rankedProducts.length === 0 ? (
            <div className="p-6 text-xs text-ink-secondary">
              Belum ada produk di katalog.
            </div>
          ) : (
            <div className="divide-y divide-hairline">
              {rankedProducts.map(({ product, views }) => {
                const maxViews = Math.max(1, rankedProducts[0]?.views ?? 1);
                const pct = Math.round((views / maxViews) * 100);
                return (
                  <div key={product.id} className="px-5 py-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-ink">
                        {product.name}
                      </span>
                      <span className="shrink-0 font-mono text-ink tabular-nums">
                        {views}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-canvas">
                      <div
                        className="h-full rounded-full bg-accent-solid transition-all"
                        style={{ width: `${views > 0 ? Math.max(4, pct) : 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Jalur Halaman Terbanyak */}
        <section className="rounded-lg border border-hairline bg-surface lg:col-span-5">
          <div className="border-b border-hairline px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">
              Jalur Kunjungan Tercatat
            </h2>
          </div>

          {pathBreakdown.length === 0 ? (
            <div className="p-6 text-xs text-ink-secondary">
              Belum ada event kunjungan tercatat pada rentang waktu ini. Data
              akan terisi otomatis saat situs publik dikunjungi.
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {pathBreakdown.map(([path, count]) => (
                <li
                  key={path}
                  className="flex items-center justify-between gap-3 px-5 py-3 text-xs"
                >
                  <span className="truncate font-mono text-ink-secondary">
                    {path}
                  </span>
                  <span className="shrink-0 font-mono font-semibold text-ink tabular-nums">
                    {count}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. PROFILE SECTION
// ---------------------------------------------------------------------------

interface ProfileSectionProps {
  user: User;
  role: AdminRole | null;
  onLogout: () => void;
}

export function ProfileSection({ user, role, onLogout }: ProfileSectionProps) {
  const displayName =
    user.displayName || user.email?.split('@')[0] || 'Administrator';
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <div className="border-b border-hairline pb-5">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
          Akun Administrator
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          Profil Admin
        </h1>
      </div>

      <div className="max-w-2xl rounded-lg border border-hairline bg-surface p-6">
        <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={displayName}
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-full border border-hairline object-cover"
              />
            ) : (
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-hairline-strong bg-canvas font-display text-lg font-semibold text-ink">
                {initials}
              </span>
            )}
            <div>
              <h2 className="text-base font-semibold text-ink">
                {displayName}
              </h2>
              <p className="text-xs text-ink-secondary">{user.email}</p>
              <span className="mt-1.5 inline-block rounded border border-hairline-strong bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                Peran: {role ?? 'admin'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-md border border-hairline bg-canvas px-4 py-2 text-xs font-medium text-ink hover:border-hairline-strong"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Keluar Sesi</span>
          </button>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-ink-subtle">Provider Autentikasi</dt>
            <dd className="mt-1 font-medium text-ink">
              Google Identity (Firebase Auth)
            </dd>
          </div>
          <div>
            <dt className="text-ink-subtle">Status Verifikasi Email</dt>
            <dd className="mt-1 font-medium text-ink">
              {user.emailVerified ? 'Terverifikasi' : 'Belum Terverifikasi'}
            </dd>
          </div>
          <div>
            <dt className="text-ink-subtle">Admin UID</dt>
            <dd className="mt-1 truncate font-mono text-[11px] text-ink-secondary">
              {user.uid}
            </dd>
          </div>
          <div>
            <dt className="text-ink-subtle">Login Terakhir</dt>
            <dd className="mt-1 font-mono text-[11px] text-ink-secondary">
              {user.metadata.lastSignInTime ?? '—'}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. SETTINGS SECTION
// ---------------------------------------------------------------------------

interface SettingsSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBackToSite: () => void;
}

export function SettingsSection({
  theme,
  onToggleTheme,
  onBackToSite,
}: SettingsSectionProps) {
  return (
    <div className="space-y-6">
      <div className="border-b border-hairline pb-5">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
          Konfigurasi Dashboard
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          Pengaturan
        </h1>
      </div>

      <div className="grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
        {/* Preferensi Tema */}
        <section className="rounded-lg border border-hairline bg-surface p-6">
          <div className="flex items-center gap-2">
            {theme === 'dark' ? (
              <Moon className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
            )}
            <h2 className="text-sm font-semibold text-ink">
              Tampilan &amp; Tema Sistem
            </h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
            Admin Panel tersinkronisasi langsung dengan sistem Dark Premium dan
            Light Mode website utama DaniPih Studio.
          </p>
          <div className="mt-4 flex items-center justify-between rounded-md border border-hairline bg-canvas px-4 py-3">
            <div>
              <p className="text-xs font-medium text-ink">
                Tema Aktif: {theme === 'dark' ? 'Dark Premium' : 'Light Mode'}
              </p>
              <p className="text-[11px] text-ink-subtle">
                Tersimpan di preferensi browser Anda.
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-md bg-accent-solid px-3.5 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover"
            >
              Ganti Tema
            </button>
          </div>
        </section>

        {/* Akses Privat Admin */}
        <section className="rounded-lg border border-hairline bg-surface p-6">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-ink">
              Jalur Akses Privat Admin
            </h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
            Tombol admin tidak ditampilkan di situs publik untuk menjaga
            tampilan bersih dan mengurangi pemindaian acak.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-ink-secondary">
            <li className="flex items-start gap-2">
              <span className="font-mono text-ink">1.</span>
              <span>
                Buka langsung URL{' '}
                <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-ink">
                  /admin
                </code>{' '}
                (simpan di bookmark pribadi).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-ink">2.</span>
              <span>
                Pintasan keyboard di halaman publik:{' '}
                <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-ink">
                  Alt + Shift + A
                </code>
                .
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-ink">3.</span>
              <span>
                Untuk produksi: pisahkan ke subdomain khusus (mis.{' '}
                <code className="font-mono text-[11px] text-ink">
                  admin.danipih.studio
                </code>
                ) di balik Cloudflare Zero Trust Access.
              </span>
            </li>
          </ul>
          <button
            type="button"
            onClick={onBackToSite}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3.5 py-2 text-xs font-medium text-ink hover:border-hairline-strong"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Buka Website Publik</span>
          </button>
        </section>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. SECURITY & AUDIT LOG SECTION
// ---------------------------------------------------------------------------

interface SecuritySectionProps {
  auditLogs: AuditLogEntry[];
}

export function SecuritySection({ auditLogs }: SecuritySectionProps) {
  const [entityFilter, setEntityFilter] = useState<
    'all' | AuditLogEntry['entityType']
  >('all');

  const filteredLogs = useMemo(() => {
    if (entityFilter === 'all') return auditLogs;
    return auditLogs.filter((log) => log.entityType === entityFilter);
  }, [auditLogs, entityFilter]);

  const securityControls = [
    {
      title: 'Zero Public Admin Entry Point',
      detail:
        'Tidak ada tombol login atau tautan admin pada navigasi dan footer situs publik.',
    },
    {
      title: 'Firebase Auth + Whitelist Role Server-Side',
      detail:
        'Hanya akun Google terverifikasi yang terdaftar pada peran admin di Firestore Rules yang dapat menulis data.',
    },
    {
      title: 'Validasi Upload Media Magic-Byte',
      detail:
        'Setiap file diperiksa ekstensi, ukuran, dan header biner; SVG, HTML, dan skrip ditolak otomatis.',
    },
    {
      title: 'Audit Log Append-Only',
      detail:
        'Riwayat aksi admin hanya dapat ditambahkan (tidak dapat diedit atau dihapus lewat aplikasi).',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-hairline pb-5">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
          Keamanan &amp; Transparansi Operasional
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          Keamanan &amp; Log Audit
        </h1>
      </div>

      {/* Ringkasan Kontrol Keamanan */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {securityControls.map((ctrl) => (
          <div
            key={ctrl.title}
            className="flex items-start gap-3 rounded-lg border border-hairline bg-surface p-5"
          >
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-ink"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-xs font-semibold text-ink">{ctrl.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {ctrl.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Rekomendasi Perlindungan DDoS / Infrastruktur */}
      <div className="flex items-start gap-3 rounded-lg border border-hairline bg-surface p-5">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
        <div className="text-xs leading-relaxed text-ink-secondary">
          <p className="font-semibold text-ink">
            Catatan Perlindungan Anti-Spam &amp; Anti-DDoS saat Produksi
          </p>
          <p className="mt-1">
            Menyembunyikan tombol admin di situs utama adalah langkah awal yang
            baik, tetapi perlindungan DDoS sesungguhnya berada di lapisan edge.
            Saat hosting di Vercel, pasangkan domain dengan{' '}
            <strong className="text-ink">Cloudflare WAF + Rate Limiting</strong>{' '}
            dan aktifkan{' '}
            <strong className="text-ink">Cloudflare Zero Trust Access</strong>{' '}
            (OTP email atau Google Workspace sebelum halaman admin dimuat).
          </p>
        </div>
      </div>

      {/* Log Audit Append-Only */}
      <section className="rounded-lg border border-hairline bg-surface">
        <div className="flex flex-col gap-3 border-b border-hairline px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-ink">
              Riwayat Aktivitas Admin (Append-Only)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'product', label: 'Produk' },
                { id: 'category', label: 'Kategori' },
                { id: 'media', label: 'Media' },
                { id: 'system', label: 'Sistem' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setEntityFilter(f.id)}
                className={`rounded border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  entityFilter === f.id
                    ? 'border-ink bg-accent-solid text-accent-contrast'
                    : 'border-hairline bg-canvas text-ink-secondary hover:text-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filteredLogs.length === 0 ? (
          <div className="p-6 text-xs text-ink-secondary">
            Belum ada catatan aktivitas untuk filter ini.
          </div>
        ) : (
          <ul className="divide-y divide-hairline">
            {filteredLogs.map((log) => (
              <li
                key={log.id}
                className="flex flex-col gap-1.5 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-subtle"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink">
                      {log.summary}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-ink-subtle">
                      {log.action} · {log.actorEmail}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-ink-subtle tabular-nums">
                  {formatTimestamp(log.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
