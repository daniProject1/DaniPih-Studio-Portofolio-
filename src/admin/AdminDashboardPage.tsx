import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Menu,
  Moon,
  Plus,
  RefreshCw,
  Sun,
  X,
} from 'lucide-react';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { useAdminAuth } from './AdminAuthContext';
import {
  AdminSidebar,
  type AdminSectionId,
} from './components/AdminSidebar';
import { OverviewSection } from './components/OverviewSection';
import { ProductsSection } from './components/ProductsSection';
import { ProductEditorView } from './components/ProductEditorView';
import { MediaLibrarySection } from './components/MediaLibrarySection';
import {
  AnalyticsSection,
  CategoriesSection,
  ProfileSection,
  SecuritySection,
  SettingsSection,
} from './components/AdminSystemViews';
import {
  createCategoryAdmin,
  createProductAdmin,
  deleteCategoryAdmin,
  deleteMediaAssetAdmin,
  deleteProductAdmin,
  fetchAllProductsAdmin,
  fetchAuditLogsAdmin,
  fetchMediaAssetsAdmin,
  fetchPublicCategories,
  quickUpdateProductStateAdmin,
  seedStarterCatalogAdmin,
  updateCategoryAdmin,
  updateProductAdmin,
} from '../lib/productService';
import { fetchAnalyticsEventsAdmin } from '../lib/analyticsService';
import { extractFriendlyFirestoreMessage } from '../lib/firestoreError';
import {
  aggregateAnalyticsEvents,
  formatDateKey,
} from '../utils/analyticsAggregator';
import { STUDIO_MEDIA_PRESETS } from '../data/catalogSeed';
import type { ThemeMode } from '../hooks/useTheme';
import type {
  AnalyticsEvent,
  AnalyticsRangePreset,
  AuditLogEntry,
  MediaAssetItem,
  ProductCategory,
  ProductCategoryInput,
  ProductFormInput,
  ProductItem,
  ProductStatus,
} from '../types/product';

interface AdminDashboardPageProps {
  pathname: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}

const SECTION_TITLES: Record<AdminSectionId, string> = {
  overview: 'Overview Dashboard',
  products: 'Semua Produk',
  'products-published': 'Produk Terpublikasi',
  'products-draft': 'Produk Draft',
  'products-archived': 'Produk Diarsipkan',
  categories: 'Kategori Produk',
  analytics: 'Analitik Pengunjung',
  media: 'Media Library',
  profile: 'Profil Admin',
  settings: 'Pengaturan',
  security: 'Keamanan & Audit',
};

function resolveSectionFromPath(pathname: string): AdminSectionId {
  if (pathname === '/admin/products' || pathname.startsWith('/admin/products/')) {
    return 'products';
  }
  if (pathname === '/admin/categories') return 'categories';
  if (pathname === '/admin/analytics') return 'analytics';
  if (pathname === '/admin/media') return 'media';
  if (pathname === '/admin/profile') return 'profile';
  if (pathname === '/admin/settings') return 'settings';
  if (pathname === '/admin/security') return 'security';
  return 'overview';
}

function resolvePathForSection(section: AdminSectionId): string {
  switch (section) {
    case 'overview':
      return '/admin';
    case 'products':
    case 'products-published':
    case 'products-draft':
    case 'products-archived':
      return '/admin/products';
    case 'categories':
      return '/admin/categories';
    case 'analytics':
      return '/admin/analytics';
    case 'media':
      return '/admin/media';
    case 'profile':
      return '/admin/profile';
    case 'settings':
      return '/admin/settings';
    case 'security':
      return '/admin/security';
  }
}

export function AdminDashboardPage({
  pathname,
  theme,
  onToggleTheme,
  onNavigate,
}: AdminDashboardPageProps) {
  const { user, role, signOutAdmin } = useAdminAuth();

  const [activeSection, setActiveSection] = useState<AdminSectionId>(() =>
    resolveSectionFromPath(pathname)
  );
  const [sidebarCompact, setSidebarCompact] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEvent[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAssetItem[]>([]);

  const [loading, setLoading] = useState(true);
  const [toastError, setToastError] = useState<string | null>(null);
  const [toastSuccess, setToastSuccess] = useState<string | null>(null);

  const [productStatusFilter, setProductStatusFilter] = useState<
    'all' | ProductStatus
  >('all');

  // Editor state (full-page 2-column editor view)
  const [editorMode, setEditorMode] = useState<'closed' | 'create' | 'edit'>(
    'closed'
  );
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(
    null
  );
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Analytics date range state
  const [rangePreset, setRangePreset] = useState<AnalyticsRangePreset>('30d');
  const [customStart, setCustomStart] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 13);
    return formatDateKey(d);
  });
  const [customEnd, setCustomEnd] = useState<string>(() =>
    formatDateKey(new Date())
  );

  // Preview & Delete modals
  const [previewProduct, setPreviewProduct] = useState<ProductItem | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] = useState<
    | { kind: 'product'; item: ProductItem }
    | { kind: 'category'; item: ProductCategory }
    | { kind: 'media'; item: MediaAssetItem }
    | null
  >(null);
  const [busyActionId, setBusyActionId] = useState<string | null>(null);

  const showSuccess = useCallback((message: string) => {
    setToastError(null);
    setToastSuccess(message);
    window.setTimeout(() => {
      setToastSuccess((prev) => (prev === message ? null : prev));
    }, 4500);
  }, []);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    setToastError(null);
    try {
      const [allProducts, allCategories, logs, events, assets] =
        await Promise.all([
          fetchAllProductsAdmin(),
          fetchPublicCategories(),
          fetchAuditLogsAdmin(),
          fetchAnalyticsEventsAdmin().catch(() => [] as AnalyticsEvent[]),
          fetchMediaAssetsAdmin().catch(() => [] as MediaAssetItem[]),
        ]);
      setProducts(allProducts);
      setCategories(allCategories);
      setAuditLogs(logs);
      setAnalyticsEvents(events);
      setMediaAssets(assets);
    } catch (err) {
      setToastError(extractFriendlyFirestoreMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAdminData();
  }, [loadAdminData]);

  // Sync URL subroutes
  useEffect(() => {
    if (pathname === '/admin/products/new') {
      setActiveSection('products');
      setEditingProduct(null);
      setFormError(null);
      setEditorMode('create');
      return;
    }

    const editMatch = pathname.match(/^\/admin\/products\/edit\/([^/]+)$/);
    if (editMatch) {
      setActiveSection('products');
      if (products.length > 0) {
        const found = products.find((p) => p.id === editMatch[1]) ?? null;
        if (found) {
          setEditingProduct(found);
          setFormError(null);
          setEditorMode('edit');
        }
      }
      return;
    }

    setEditorMode('closed');
    const resolved = resolveSectionFromPath(pathname);
    setActiveSection((prev) => {
      if (
        resolved === 'products' &&
        (prev === 'products-published' ||
          prev === 'products-draft' ||
          prev === 'products-archived')
      ) {
        return prev;
      }
      return resolved;
    });
  }, [pathname, products]);

  const analyticsSummary = useMemo(
    () =>
      aggregateAnalyticsEvents(analyticsEvents, rangePreset, {
        customStart,
        customEnd,
      }),
    [analyticsEvents, rangePreset, customStart, customEnd]
  );

  const sidebarCounts = useMemo(
    () => ({
      all: products.length,
      published: products.filter((p) => p.status === 'published').length,
      draft: products.filter((p) => p.status === 'draft').length,
      archived: products.filter((p) => p.status === 'archived').length,
      categories: categories.length,
      media: mediaAssets.length + STUDIO_MEDIA_PRESETS.length,
    }),
    [products, categories.length, mediaAssets.length]
  );

  if (!user) return null;

  const adminName =
    user.displayName?.split(' ')[0] || user.email?.split('@')[0] || 'Admin';
  const adminInitials = (user.displayName || user.email || 'AD')
    .split(/[\s@]+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSelectSection = (section: AdminSectionId) => {
    setEditorMode('closed');
    setEditingProduct(null);
    setFormError(null);
    setActiveSection(section);

    if (section === 'products') setProductStatusFilter('all');
    if (section === 'products-published') setProductStatusFilter('published');
    if (section === 'products-draft') setProductStatusFilter('draft');
    if (section === 'products-archived') setProductStatusFilter('archived');

    onNavigate(resolvePathForSection(section));
  };

  const openCreateEditor = () => {
    setActiveSection('products');
    setEditingProduct(null);
    setFormError(null);
    setEditorMode('create');
    onNavigate('/admin/products/new');
  };

  const openEditEditor = (product: ProductItem) => {
    setActiveSection('products');
    setEditingProduct(product);
    setFormError(null);
    setEditorMode('edit');
    onNavigate(`/admin/products/edit/${product.id}`);
  };

  const closeEditor = () => {
    setEditorMode('closed');
    setEditingProduct(null);
    setFormError(null);
    onNavigate('/admin/products');
  };

  const handleSaveProduct = async (input: ProductFormInput) => {
    setFormSubmitting(true);
    setFormError(null);
    try {
      if (editingProduct) {
        await updateProductAdmin(user, editingProduct, input);
        showSuccess(`Produk "${input.name}" berhasil diperbarui.`);
      } else {
        await createProductAdmin(user, input);
        showSuccess(`Produk "${input.name}" berhasil disimpan.`);
      }
      closeEditor();
      await loadAdminData();
    } catch (err) {
      setFormError(extractFriendlyFirestoreMessage(err));
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleQuickPatch = async (
    product: ProductItem,
    patch: { status?: ProductStatus; featured?: boolean; displayOrder?: number },
    successText: string
  ) => {
    setBusyActionId(product.id);
    setToastError(null);
    try {
      await quickUpdateProductStateAdmin(user, product, patch);
      showSuccess(successText);
      await loadAdminData();
    } catch (err) {
      setToastError(extractFriendlyFirestoreMessage(err));
    } finally {
      setBusyActionId(null);
    }
  };

  const handleSaveCategory = async (
    input: ProductCategoryInput,
    editingId: string | null
  ) => {
    setToastError(null);
    try {
      if (editingId) {
        await updateCategoryAdmin(user, editingId, input);
        showSuccess(`Kategori "${input.name}" berhasil diperbarui.`);
      } else {
        await createCategoryAdmin(user, input);
        showSuccess(`Kategori "${input.name}" berhasil ditambahkan.`);
      }
      await loadAdminData();
    } catch (err) {
      setToastError(extractFriendlyFirestoreMessage(err));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setBusyActionId(deleteTarget.item.id);
    setToastError(null);
    try {
      if (deleteTarget.kind === 'product') {
        await deleteProductAdmin(user, deleteTarget.item);
        showSuccess(`Produk "${deleteTarget.item.name}" telah dihapus.`);
      } else if (deleteTarget.kind === 'category') {
        await deleteCategoryAdmin(user, deleteTarget.item);
        showSuccess(`Kategori "${deleteTarget.item.name}" telah dihapus.`);
      } else {
        await deleteMediaAssetAdmin(user, deleteTarget.item);
        showSuccess(
          `Aset "${deleteTarget.item.fileName}" dihapus dari Media Library.`
        );
      }
      setDeleteTarget(null);
      await loadAdminData();
    } catch (err) {
      setToastError(extractFriendlyFirestoreMessage(err));
    } finally {
      setBusyActionId(null);
    }
  };

  const handleSeedStarter = async () => {
    setBusyActionId('seed-starter');
    setToastError(null);
    try {
      await seedStarterCatalogAdmin(user);
      showSuccess(
        '3 kategori dan 3 produk awal resmi DaniPih Studio berhasil dimuat.'
      );
      await loadAdminData();
    } catch (err) {
      setToastError(extractFriendlyFirestoreMessage(err));
    } finally {
      setBusyActionId(null);
    }
  };

  const isProductsListView =
    activeSection === 'products' ||
    activeSection === 'products-published' ||
    activeSection === 'products-draft' ||
    activeSection === 'products-archived';

  const currentBreadcrumb =
    editorMode === 'create'
      ? 'Tambah Produk Baru'
      : editorMode === 'edit'
        ? `Edit Produk`
        : SECTION_TITLES[activeSection];

  return (
    <div className="flex min-h-screen bg-canvas text-ink transition-colors duration-150">
      {/* Sidebar Navigasi DaniPih Studio */}
      <AdminSidebar
        activeSection={activeSection}
        compact={sidebarCompact}
        mobileOpen={mobileNavOpen}
        counts={sidebarCounts}
        onSelectSection={handleSelectSection}
        onToggleCompact={() => setSidebarCompact((prev) => !prev)}
        onCloseMobile={() => setMobileNavOpen(false)}
        onLogout={() => void signOutAdmin()}
        onBackToSite={() => onNavigate('/')}
      />

      {/* Area Konten Utama */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar Minimal SaaS */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-hairline bg-canvas/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Buka navigasi admin"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="min-w-0">
              <p className="truncate text-xs font-semibold tracking-tight text-ink">
                {currentBreadcrumb}
              </p>
              <p className="hidden truncate text-[11px] text-ink-subtle sm:block">
                DaniPih Studio · {role ?? 'admin'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {editorMode === 'closed' && (
              <button
                type="button"
                onClick={openCreateEditor}
                className="hidden min-h-[36px] items-center gap-1.5 rounded-md bg-accent-solid px-3.5 py-1.5 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover sm:inline-flex"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Produk Baru</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => void loadAdminData()}
              disabled={loading}
              aria-label="Muat ulang data admin"
              title="Muat ulang data"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'
              }
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleSelectSection('profile')}
              title={`Profil ${user.email ?? ''}`}
              aria-label="Buka profil admin"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-hairline bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:border-hairline-strong"
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-5 w-5 rounded-full object-cover"
                />
              ) : (
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent-solid font-mono text-[10px] font-semibold text-accent-contrast">
                  {adminInitials}
                </span>
              )}
              <span className="hidden max-w-[110px] truncate md:inline">
                {adminName}
              </span>
            </button>
          </div>
        </header>

        {/* Konten Halaman */}
        <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {/* Notifikasi Toast Inline */}
          {toastError && (
            <div
              role="alert"
              className="mb-5 flex items-center justify-between gap-3 rounded-md border border-red-500/40 bg-surface px-4 py-3 text-xs text-red-600 dark:text-red-300"
            >
              <span>{toastError}</span>
              <button
                type="button"
                onClick={() => setToastError(null)}
                aria-label="Tutup pesan galat"
                className="shrink-0 opacity-70 hover:opacity-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {toastSuccess && (
            <div
              role="status"
              className="mb-5 flex items-center justify-between gap-3 rounded-md border border-hairline-strong bg-surface px-4 py-3 text-xs font-medium text-ink"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{toastSuccess}</span>
              </span>
              <button
                type="button"
                onClick={() => setToastSuccess(null)}
                aria-label="Tutup notifikasi"
                className="shrink-0 text-ink-subtle hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Switcher Halaman */}
          {editorMode !== 'closed' ? (
            <ProductEditorView
              user={user}
              categories={categories}
              mediaAssets={mediaAssets}
              editingProduct={editingProduct}
              submitting={formSubmitting}
              submitError={formError}
              onCancel={closeEditor}
              onSubmit={handleSaveProduct}
              onPreview={(draft) => setPreviewProduct(draft)}
              onMediaUploaded={() => void loadAdminData()}
              onOpenCategories={() => handleSelectSection('categories')}
            />
          ) : activeSection === 'overview' ? (
            <OverviewSection
              adminName={adminName}
              products={products}
              auditLogs={auditLogs}
              analyticsSummary={analyticsSummary}
              rangePreset={rangePreset}
              customStart={customStart}
              customEnd={customEnd}
              seeding={busyActionId === 'seed-starter'}
              onRangeChange={setRangePreset}
              onCustomDatesChange={(start, end) => {
                setCustomStart(start);
                setCustomEnd(end);
              }}
              onCreateProduct={openCreateEditor}
              onEditProduct={openEditEditor}
              onPreviewProduct={(p) => setPreviewProduct(p)}
              onOpenProducts={() => handleSelectSection('products')}
              onOpenSecurity={() => handleSelectSection('security')}
              onSeedStarter={() => void handleSeedStarter()}
            />
          ) : isProductsListView ? (
            <ProductsSection
              products={products}
              categories={categories}
              productViewCounts={analyticsSummary.productViewCounts}
              statusFilter={productStatusFilter}
              loading={loading}
              busyActionId={busyActionId}
              onStatusFilterChange={(status) => {
                setProductStatusFilter(status);
                if (status === 'all') setActiveSection('products');
                if (status === 'published')
                  setActiveSection('products-published');
                if (status === 'draft') setActiveSection('products-draft');
                if (status === 'archived')
                  setActiveSection('products-archived');
              }}
              onCreateProduct={openCreateEditor}
              onEditProduct={openEditEditor}
              onPreviewProduct={(p) => setPreviewProduct(p)}
              onQuickPatch={(p, patch, msg) =>
                void handleQuickPatch(p, patch, msg)
              }
              onRequestDelete={(p) =>
                setDeleteTarget({ kind: 'product', item: p })
              }
              onSeedStarter={() => void handleSeedStarter()}
            />
          ) : activeSection === 'categories' ? (
            <CategoriesSection
              categories={categories}
              products={products}
              onSaveCategory={handleSaveCategory}
              onRequestDeleteCategory={(cat) =>
                setDeleteTarget({ kind: 'category', item: cat })
              }
            />
          ) : activeSection === 'analytics' ? (
            <AnalyticsSection
              analyticsEvents={analyticsEvents}
              analyticsSummary={analyticsSummary}
              products={products}
              rangePreset={rangePreset}
              customStart={customStart}
              customEnd={customEnd}
              onRangeChange={setRangePreset}
              onCustomDatesChange={(start, end) => {
                setCustomStart(start);
                setCustomEnd(end);
              }}
            />
          ) : activeSection === 'media' ? (
            <MediaLibrarySection
              user={user}
              mediaAssets={mediaAssets}
              products={products}
              loading={loading}
              onAssetUploaded={(msg) => {
                showSuccess(msg);
                void loadAdminData();
              }}
              onRequestDeleteAsset={(asset) =>
                setDeleteTarget({ kind: 'media', item: asset })
              }
            />
          ) : activeSection === 'profile' ? (
            <ProfileSection
              user={user}
              role={role}
              onLogout={() => void signOutAdmin()}
            />
          ) : activeSection === 'settings' ? (
            <SettingsSection
              theme={theme}
              onToggleTheme={onToggleTheme}
              onBackToSite={() => onNavigate('/')}
            />
          ) : (
            <SecuritySection auditLogs={auditLogs} />
          )}
        </main>
      </div>

      {/* Modal Pratinjau Produk */}
      <ProductDetailModal
        product={previewProduct}
        onClose={() => setPreviewProduct(null)}
        onDiscuss={() => setPreviewProduct(null)}
      />

      {/* Modal Konfirmasi Hapus */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="presentation"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Konfirmasi penghapusan"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-lg border border-hairline-strong bg-surface p-6"
          >
            <h2 className="text-base font-semibold text-ink">
              Konfirmasi Hapus Permanen
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Apakah Anda yakin ingin menghapus{' '}
              <strong className="text-ink">
                {deleteTarget.kind === 'media'
                  ? deleteTarget.item.fileName
                  : deleteTarget.item.name}
              </strong>
              ? Tindakan ini tercatat pada Log Audit dan tidak dapat dibatalkan.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-md border border-hairline bg-canvas px-4 py-2 text-xs font-medium text-ink hover:border-hairline-strong"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={busyActionId === deleteTarget.item.id}
                onClick={() => void handleConfirmDelete()}
                className="rounded-md border border-red-500/60 bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {busyActionId === deleteTarget.item.id
                  ? 'Menghapus...'
                  : 'Ya, Hapus Permanen'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
