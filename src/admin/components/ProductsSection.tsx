import { useMemo, useState } from 'react';
import {
  Archive,
  ArchiveRestore,
  ArrowDown,
  ArrowUp,
  Database,
  Edit3,
  Eye,
  EyeOff,
  LayoutGrid,
  List,
  MoreHorizontal,
  Plus,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { ResilientImage } from '../../components/ResilientImage';
import type {
  ProductCategory,
  ProductItem,
  ProductStatus,
} from '../../types/product';

export type ProductSortOption = 'order' | 'newest' | 'views' | 'name';

interface ProductsSectionProps {
  products: ProductItem[];
  categories: ProductCategory[];
  productViewCounts: Record<string, number>;
  statusFilter: 'all' | ProductStatus;
  loading: boolean;
  busyActionId: string | null;
  onStatusFilterChange: (status: 'all' | ProductStatus) => void;
  onCreateProduct: () => void;
  onEditProduct: (product: ProductItem) => void;
  onPreviewProduct: (product: ProductItem) => void;
  onQuickPatch: (
    product: ProductItem,
    patch: { status?: ProductStatus; featured?: boolean; displayOrder?: number },
    successText: string
  ) => void;
  onRequestDelete: (product: ProductItem) => void;
  onSeedStarter: () => void;
}

function formatShortDate(date?: Date | null): string {
  if (!date) return '—';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return '—';
  }
}

function statusLabel(status: ProductStatus): string {
  if (status === 'published') return 'Terpublikasi';
  if (status === 'archived') return 'Diarsipkan';
  return 'Draft';
}

export function ProductsSection({
  products,
  categories,
  productViewCounts,
  statusFilter,
  loading,
  busyActionId,
  onStatusFilterChange,
  onCreateProduct,
  onEditProduct,
  onPreviewProduct,
  onQuickPatch,
  onRequestDelete,
  onSeedStarter,
}: ProductsSectionProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<ProductSortOption>('order');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && item.categoryId !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name, 'id');
      }
      if (sortBy === 'views') {
        const va = productViewCounts[a.id] ?? 0;
        const vb = productViewCounts[b.id] ?? 0;
        if (vb !== va) return vb - va;
        return a.displayOrder - b.displayOrder;
      }
      if (sortBy === 'newest') {
        const ta = a.updatedAt?.getTime() ?? a.createdAt?.getTime() ?? 0;
        const tb = b.updatedAt?.getTime() ?? b.createdAt?.getTime() ?? 0;
        return tb - ta;
      }
      return a.displayOrder - b.displayOrder;
    });
  }, [
    products,
    searchQuery,
    statusFilter,
    categoryFilter,
    sortBy,
    productViewCounts,
  ]);

  const counts = useMemo(
    () => ({
      all: products.length,
      published: products.filter((p) => p.status === 'published').length,
      draft: products.filter((p) => p.status === 'draft').length,
      archived: products.filter((p) => p.status === 'archived').length,
    }),
    [products]
  );

  return (
    <div className="space-y-6">
      {/* Header Halaman Produk */}
      <div className="flex flex-col gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
            Manajemen Katalog
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
            Produk Digital Studio
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            Kelola produk publik, draft internal, arsip, urutan tampil, dan
            media showcase DaniPih Studio.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateProduct}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Produk</span>
        </button>
      </div>

      {/* Bar Filter & Pencarian */}
      <div className="space-y-3 rounded-lg border border-hairline bg-surface p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Pencarian */}
          <div className="relative flex-1 lg:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama produk, slug, atau deskripsi..."
              aria-label="Cari produk"
              className="min-h-[38px] w-full rounded-md border border-hairline bg-canvas pl-9 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          {/* Filter Kategori, Urutkan & Toggle Tampilan */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter kategori produk"
              className="min-h-[38px] rounded-md border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
            >
              <option value="all">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
              aria-label="Urutkan produk"
              className="min-h-[38px] rounded-md border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
            >
              <option value="order">Urutan Katalog</option>
              <option value="newest">Terbaru Diperbarui</option>
              <option value="views">Kunjungan Tertinggi</option>
              <option value="name">Nama (A–Z)</option>
            </select>

            <div
              role="group"
              aria-label="Mode tampilan produk"
              className="inline-flex rounded-md border border-hairline bg-canvas p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="Tampilan Grid"
                className={`inline-flex h-8 w-8 items-center justify-center rounded transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-accent-solid text-accent-contrast'
                    : 'text-ink-subtle hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                aria-label="Tampilan Daftar"
                className={`inline-flex h-8 w-8 items-center justify-center rounded transition-colors ${
                  viewMode === 'list'
                    ? 'bg-accent-solid text-accent-contrast'
                    : 'text-ink-subtle hover:text-ink'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Status Baris Kedua */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'Semua', count: counts.all },
                { id: 'published', label: 'Terpublikasi', count: counts.published },
                { id: 'draft', label: 'Draft', count: counts.draft },
                { id: 'archived', label: 'Diarsipkan', count: counts.archived },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onStatusFilterChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-ink bg-accent-solid text-accent-contrast'
                      : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong hover:text-ink'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-accent-contrast/80' : 'text-ink-subtle'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[11px] text-ink-subtle tabular-nums">
            Menampilkan {filteredProducts.length} dari {products.length} produk
          </p>
        </div>
      </div>

      {/* Konten Utama */}
      {loading ? (
        <div className="rounded-lg border border-hairline bg-surface p-10 text-center text-xs text-ink-secondary">
          Memuat katalog produk dari Firestore...
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-lg border border-hairline bg-surface p-10 text-center">
          <p className="text-sm font-semibold text-ink">
            Katalog Produk Masih Kosong
          </p>
          <p className="mx-auto mt-1.5 max-w-lg text-xs leading-relaxed text-ink-secondary">
            Mulai dengan menambahkan produk baru secara manual, atau muat 3
            kategori dan 3 produk awal resmi DaniPih Studio dengan satu klik.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              disabled={busyActionId === 'seed-starter'}
              onClick={onSeedStarter}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-hairline-strong bg-canvas px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-elevated disabled:opacity-60"
            >
              <Database className="h-4 w-4" aria-hidden="true" />
              <span>
                {busyActionId === 'seed-starter'
                  ? 'Memuat Data Awal...'
                  : 'Muat Data Awal Studio'}
              </span>
            </button>
            <button
              type="button"
              onClick={onCreateProduct}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Buat Produk Pertama</span>
            </button>
          </div>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-hairline bg-surface p-10 text-center">
          <p className="text-sm font-medium text-ink">
            Tidak ada produk yang cocok dengan filter saat ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('all');
              onStatusFilterChange('all');
            }}
            className="mt-3 rounded-md border border-hairline bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => {
            const isBusy = busyActionId === product.id;
            const viewCount = productViewCounts[product.id] ?? 0;
            const menuOpen = openMenuId === product.id;

            return (
              <article
                key={product.id}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-hairline bg-surface transition-colors duration-150 hover:border-hairline-strong"
              >
                {/* Cover Image Utama */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-canvas">
                  {product.coverUrl ? (
                    <ResilientImage
                      src={product.coverUrl}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-ink-subtle">
                      Tanpa Cover
                    </div>
                  )}

                  {/* Status + Featured di Pojok Kiri Atas */}
                  <div className="absolute left-3 top-3 flex items-center gap-1.5">
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                        product.status === 'published'
                          ? 'border-ink bg-accent-solid text-accent-contrast'
                          : 'border-hairline-strong bg-canvas/90 text-ink backdrop-blur-xs'
                      }`}
                    >
                      {statusLabel(product.status)}
                    </span>
                    {product.featured && (
                      <span
                        title="Produk Unggulan"
                        className="inline-flex h-5 w-5 items-center justify-center rounded border border-hairline-strong bg-canvas/90 text-ink backdrop-blur-xs"
                      >
                        <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  {/* Logo Produk */}
                  {product.logoUrl && (
                    <div className="absolute bottom-3 left-3 h-10 w-10 overflow-hidden rounded-md border border-hairline-strong bg-canvas/95 p-1 shadow-xs">
                      <ResilientImage
                        src={product.logoUrl}
                        alt=""
                        fallbackLabel={product.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}

                  {/* Urutan Tampil */}
                  <span className="absolute bottom-3 right-3 rounded border border-hairline bg-canvas/90 px-2 py-0.5 font-mono text-[10px] text-ink-secondary tabular-nums backdrop-blur-xs">
                    #{product.displayOrder}
                  </span>
                </div>

                {/* Body Kartu */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-medium text-ink-subtle">
                        {product.categoryName || 'Tanpa Kategori'}
                      </p>
                      <h2 className="mt-0.5 truncate text-base font-semibold tracking-tight text-ink">
                        {product.name}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-secondary">
                    {product.shortDescription}
                  </p>

                  {/* Meta Info: Kunjungan & Tanggal */}
                  <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px] text-ink-subtle tabular-nums">
                    <span>{viewCount} kunjungan</span>
                    <span>Diperbarui {formatShortDate(product.updatedAt ?? product.createdAt)}</span>
                  </div>

                  {/* Bar Aksi */}
                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEditProduct(product)}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md bg-accent-solid px-3 py-1.5 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onPreviewProduct(product)}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pratinjau</span>
                      </button>
                    </div>

                    {/* Menu Aksi Lainnya */}
                    <div className="relative">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          setOpenMenuId(menuOpen ? null : product.id)
                        }
                        aria-expanded={menuOpen}
                        aria-label={`Aksi lainnya untuk ${product.name}`}
                        className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong hover:text-ink disabled:opacity-50"
                      >
                        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {menuOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-20"
                            onClick={() => setOpenMenuId(null)}
                          />
                          <div
                            role="menu"
                            className="absolute bottom-10 right-0 z-30 w-52 rounded-md border border-hairline-strong bg-surface p-1.5 shadow-lg"
                          >
                            {product.status === 'published' ? (
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onQuickPatch(
                                    product,
                                    { status: 'draft' },
                                    `"${product.name}" ditarik ke Draft.`
                                  );
                                }}
                                className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-xs text-ink-secondary hover:bg-elevated hover:text-ink"
                              >
                                <EyeOff className="h-3.5 w-3.5" />
                                <span>Tarik ke Draft</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onQuickPatch(
                                    product,
                                    { status: 'published' },
                                    `"${product.name}" dipublikasikan.`
                                  );
                                }}
                                className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-xs text-ink-secondary hover:bg-elevated hover:text-ink"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                <span>Publikasikan</span>
                              </button>
                            )}

                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setOpenMenuId(null);
                                onQuickPatch(
                                  product,
                                  { featured: !product.featured },
                                  product.featured
                                    ? `"${product.name}" dihapus dari unggulan.`
                                    : `"${product.name}" ditandai sebagai unggulan.`
                                );
                              }}
                              className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-xs text-ink-secondary hover:bg-elevated hover:text-ink"
                            >
                              <Star className="h-3.5 w-3.5" />
                              <span>
                                {product.featured
                                  ? 'Hapus Unggulan'
                                  : 'Jadikan Unggulan'}
                              </span>
                            </button>

                            {product.status === 'archived' ? (
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onQuickPatch(
                                    product,
                                    { status: 'draft' },
                                    `"${product.name}" dipulihkan ke Draft.`
                                  );
                                }}
                                className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-xs text-ink-secondary hover:bg-elevated hover:text-ink"
                              >
                                <ArchiveRestore className="h-3.5 w-3.5" />
                                <span>Pulihkan ke Draft</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onQuickPatch(
                                    product,
                                    { status: 'archived' },
                                    `"${product.name}" diarsipkan.`
                                  );
                                }}
                                className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-xs text-ink-secondary hover:bg-elevated hover:text-ink"
                              >
                                <Archive className="h-3.5 w-3.5" />
                                <span>Arsipkan</span>
                              </button>
                            )}

                            <div className="my-1 border-t border-hairline" />

                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setOpenMenuId(null);
                                onRequestDelete(product);
                              }}
                              className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-xs text-red-600 hover:bg-elevated dark:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Hapus Permanen</span>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* LIST VIEW */
        <div className="overflow-x-auto rounded-lg border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-hairline text-[11px] font-medium uppercase tracking-wider text-ink-subtle">
                <th className="px-4 py-3">Produk</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Kunjungan</th>
                <th className="px-4 py-3">Urutan</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {filteredProducts.map((product) => {
                const isBusy = busyActionId === product.id;
                const viewCount = productViewCounts[product.id] ?? 0;
                return (
                  <tr
                    key={product.id}
                    className="transition-colors hover:bg-elevated/40"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-16 shrink-0 overflow-hidden rounded border border-hairline bg-canvas">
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
                            <p className="truncate font-semibold text-ink">
                              {product.name}
                            </p>
                            {product.featured && (
                              <Star
                                className="h-3 w-3 shrink-0 fill-current text-ink"
                                aria-label="Unggulan"
                              />
                            )}
                          </div>
                          <p className="truncate font-mono text-[11px] text-ink-subtle">
                            /{product.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-ink-secondary">
                      {product.categoryName || '—'}
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          product.status === 'published'
                            ? 'border-ink bg-accent-solid text-accent-contrast'
                            : 'border-hairline bg-canvas text-ink-secondary'
                        }`}
                      >
                        {statusLabel(product.status)}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 font-mono text-ink tabular-nums">
                      {viewCount}
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="inline-flex items-center gap-1 tabular-nums">
                        <span className="w-6 text-center font-mono text-ink">
                          {product.displayOrder}
                        </span>
                        <button
                          type="button"
                          disabled={isBusy || product.displayOrder <= 0}
                          onClick={() =>
                            onQuickPatch(
                              product,
                              { displayOrder: Math.max(0, product.displayOrder - 1) },
                              `Urutan "${product.name}" dinaikkan.`
                            )
                          }
                          aria-label={`Naikkan urutan ${product.name}`}
                          className="rounded border border-hairline bg-canvas p-1 text-ink-subtle hover:text-ink disabled:opacity-40"
                        >
                          <ArrowUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            onQuickPatch(
                              product,
                              { displayOrder: product.displayOrder + 1 },
                              `Urutan "${product.name}" diturunkan.`
                            )
                          }
                          aria-label={`Turunkan urutan ${product.name}`}
                          className="rounded border border-hairline bg-canvas p-1 text-ink-subtle hover:text-ink disabled:opacity-40"
                        >
                          <ArrowDown className="h-3 w-3" />
                        </button>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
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
                          aria-label={`Edit ${product.name}`}
                          className="rounded border border-hairline bg-canvas p-1.5 text-ink-secondary hover:border-hairline-strong hover:text-ink"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        {product.status === 'published' ? (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              onQuickPatch(
                                product,
                                { status: 'draft' },
                                `"${product.name}" ditarik ke Draft.`
                              )
                            }
                            aria-label={`Tarik ke draft ${product.name}`}
                            className="rounded border border-hairline bg-canvas p-1.5 text-ink-secondary hover:border-hairline-strong hover:text-ink"
                          >
                            <EyeOff className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              onQuickPatch(
                                product,
                                { status: 'published' },
                                `"${product.name}" dipublikasikan.`
                              )
                            }
                            className="rounded border border-hairline bg-canvas px-2 py-1 text-[11px] font-medium text-ink hover:border-hairline-strong"
                          >
                            Publish
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onRequestDelete(product)}
                          aria-label={`Hapus ${product.name}`}
                          className="rounded border border-hairline bg-canvas p-1.5 text-ink-subtle hover:border-red-500/60 hover:text-red-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
