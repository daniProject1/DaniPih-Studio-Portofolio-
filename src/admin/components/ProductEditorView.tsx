import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
  type FormEvent,
} from 'react';
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Film,
  Image as ImageIcon,
  Link as LinkIcon,
  Plus,
  RefreshCw,
  Save,
  Send,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { ResilientImage } from '../../components/ResilientImage';
import { STUDIO_MEDIA_PRESETS } from '../../data/catalogSeed';
import { uploadProductMediaAdmin } from '../../lib/productService';
import {
  PRODUCT_CONSTRAINTS,
  resolveSafeVideoEmbed,
  slugifyText,
  validateProductInput,
  type ProductValidationErrors,
} from '../../utils/productValidation';
import type {
  MediaAssetItem,
  MediaFolder,
  ProductCategory,
  ProductFormInput,
  ProductItem,
  ProductStatus,
} from '../../types/product';

interface ProductEditorViewProps {
  user: User;
  categories: ProductCategory[];
  mediaAssets: MediaAssetItem[];
  editingProduct: ProductItem | null;
  submitting: boolean;
  submitError: string | null;
  onCancel: () => void;
  onSubmit: (input: ProductFormInput) => Promise<void>;
  onPreview: (draftPreview: ProductItem) => void;
  onMediaUploaded: () => void;
  onOpenCategories: () => void;
}

function createInitialForm(
  editingProduct: ProductItem | null,
  categories: ProductCategory[]
): ProductFormInput {
  if (editingProduct) {
    return {
      name: editingProduct.name,
      slug: editingProduct.slug,
      categoryId: editingProduct.categoryId,
      categoryName: editingProduct.categoryName,
      shortDescription: editingProduct.shortDescription,
      fullDescription: editingProduct.fullDescription,
      logoUrl: editingProduct.logoUrl,
      coverUrl: editingProduct.coverUrl,
      galleryUrls: [...editingProduct.galleryUrls],
      videoUrl: editingProduct.videoUrl,
      websiteUrl: editingProduct.websiteUrl,
      demoUrl: editingProduct.demoUrl,
      documentationUrl: editingProduct.documentationUrl,
      downloadUrl: editingProduct.downloadUrl,
      status: editingProduct.status,
      featured: editingProduct.featured,
      displayOrder: editingProduct.displayOrder,
    };
  }
  const firstCat = categories[0];
  return {
    name: '',
    slug: '',
    categoryId: firstCat?.id ?? '',
    categoryName: firstCat?.name ?? '',
    shortDescription: '',
    fullDescription: '',
    logoUrl: STUDIO_MEDIA_PRESETS[0]?.url ?? '',
    coverUrl: STUDIO_MEDIA_PRESETS[3]?.url ?? '',
    galleryUrls: [],
    videoUrl: '',
    websiteUrl: '',
    demoUrl: '',
    documentationUrl: '',
    downloadUrl: '',
    status: 'draft',
    featured: false,
    displayOrder: 1,
  };
}

export function ProductEditorView({
  user,
  categories,
  mediaAssets,
  editingProduct,
  submitting,
  submitError,
  onCancel,
  onSubmit,
  onPreview,
  onMediaUploaded,
  onOpenCategories,
}: ProductEditorViewProps) {
  const [form, setForm] = useState<ProductFormInput>(() =>
    createInitialForm(editingProduct, categories)
  );
  const initialSnapshotRef = useRef<string>(
    JSON.stringify(createInitialForm(editingProduct, categories))
  );
  const [autoSlug, setAutoSlug] = useState<boolean>(!editingProduct);
  const [errors, setErrors] = useState<ProductValidationErrors>({});
  const [galleryUrlInput, setGalleryUrlInput] = useState('');
  const [uploadingTarget, setUploadingTarget] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [dragActiveTarget, setDragActiveTarget] = useState<string | null>(null);
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<
    'logo' | 'cover' | 'gallery' | null
  >(null);

  // Sync only when switching which product is being edited (not on transient error)
  const editingId = editingProduct?.id ?? 'new';
  useEffect(() => {
    const next = createInitialForm(editingProduct, categories);
    setForm(next);
    initialSnapshotRef.current = JSON.stringify(next);
    setAutoSlug(!editingProduct);
    setErrors({});
    setUploadError(null);
    setUploadSuccess(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingId]);

  const isDirty = useMemo(
    () => JSON.stringify(form) !== initialSnapshotRef.current,
    [form]
  );

  // Warn browser tab unload if unsaved changes exist
  useEffect(() => {
    if (!isDirty) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const resolvedVideo = useMemo(
    () => resolveSafeVideoEmbed(form.videoUrl),
    [form.videoUrl]
  );

  const imageAssets = useMemo(
    () => [
      ...mediaAssets.filter((m) => m.kind === 'image'),
      ...STUDIO_MEDIA_PRESETS.map((preset, idx) => ({
        id: `studio-preset-${idx}`,
        fileName: preset.label,
        folder: (preset.kind === 'logo'
          ? 'product-logos'
          : 'product-covers') as MediaFolder,
        kind: 'image' as const,
        mimeType: 'image/png',
        sizeBytes: 0,
        url: preset.url,
        uploadedBy: 'studio',
        uploadedByEmail: 'DaniPih Studio',
        isBuiltIn: true,
      })),
    ],
    [mediaAssets]
  );

  const updateField = <K extends keyof ProductFormInput>(
    key: K,
    value: ProductFormInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleNameChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: autoSlug ? slugifyText(value) : prev.slug,
    }));
    setErrors((prev) => ({ ...prev, name: undefined, slug: undefined }));
  };

  const handleCategoryChange = (categoryId: string) => {
    const found = categories.find((c) => c.id === categoryId);
    setForm((prev) => ({
      ...prev,
      categoryId,
      categoryName: found?.name ?? '',
    }));
    setErrors((prev) => ({ ...prev, categoryId: undefined }));
  };

  const handleUploadFiles = async (
    files: FileList | File[],
    target: 'logo' | 'cover' | 'gallery' | 'video'
  ) => {
    const list = Array.from(files);
    if (list.length === 0) return;

    setUploadingTarget(target);
    setUploadError(null);
    setUploadSuccess(null);

    const folderMap: Record<typeof target, MediaFolder> = {
      logo: 'product-logos',
      cover: 'product-covers',
      gallery: 'product-gallery',
      video: 'product-videos',
    };
    const kind = target === 'video' ? 'video' : 'image';

    try {
      if (target === 'gallery') {
        const remaining =
          PRODUCT_CONSTRAINTS.GALLERY_MAX - form.galleryUrls.length;
        if (remaining <= 0) {
          setUploadError(
            `Galeri sudah mencapai batas maksimal ${PRODUCT_CONSTRAINTS.GALLERY_MAX} gambar.`
          );
          return;
        }
        const slice = list.slice(0, remaining);
        const uploadedUrls: string[] = [];
        for (const file of slice) {
          const url = await uploadProductMediaAdmin(
            user,
            file,
            folderMap[target],
            kind
          );
          uploadedUrls.push(url);
        }
        setForm((prev) => ({
          ...prev,
          galleryUrls: [...prev.galleryUrls, ...uploadedUrls].slice(
            0,
            PRODUCT_CONSTRAINTS.GALLERY_MAX
          ),
        }));
        setUploadSuccess(
          `${uploadedUrls.length} gambar galeri berhasil diunggah dan terverifikasi.`
        );
      } else {
        const url = await uploadProductMediaAdmin(
          user,
          list[0],
          folderMap[target],
          kind
        );
        if (target === 'logo') updateField('logoUrl', url);
        if (target === 'cover') updateField('coverUrl', url);
        if (target === 'video') updateField('videoUrl', url);
        setUploadSuccess(
          `Media ${target} berhasil diunggah dan masuk ke Media Library.`
        );
      }
      onMediaUploaded();
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Gagal mengunggah media.'
      );
    } finally {
      setUploadingTarget(null);
    }
  };

  const handleDrop = (
    e: DragEvent<HTMLDivElement>,
    target: 'logo' | 'cover' | 'gallery' | 'video'
  ) => {
    e.preventDefault();
    setDragActiveTarget(null);
    if (e.dataTransfer.files?.length) {
      void handleUploadFiles(e.dataTransfer.files, target);
    }
  };

  const handleAddGalleryUrl = () => {
    const trimmed = galleryUrlInput.trim();
    if (!trimmed) return;
    if (form.galleryUrls.length >= PRODUCT_CONSTRAINTS.GALLERY_MAX) {
      setErrors((prev) => ({
        ...prev,
        galleryUrls: `Maksimal ${PRODUCT_CONSTRAINTS.GALLERY_MAX} gambar galeri.`,
      }));
      return;
    }
    setForm((prev) => ({
      ...prev,
      galleryUrls: [...prev.galleryUrls, trimmed],
    }));
    setGalleryUrlInput('');
    setErrors((prev) => ({ ...prev, galleryUrls: undefined }));
  };

  const moveGalleryItem = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= form.galleryUrls.length) return;
    setForm((prev) => {
      const next = [...prev.galleryUrls];
      const [moved] = next.splice(index, 1);
      next.splice(nextIndex, 0, moved);
      return { ...prev, galleryUrls: next };
    });
  };

  const removeGalleryItem = (index: number) => {
    setForm((prev) => ({
      ...prev,
      galleryUrls: prev.galleryUrls.filter((_, idx) => idx !== index),
    }));
  };

  const submitWithStatus = async (overrideStatus?: ProductStatus) => {
    const payload: ProductFormInput = overrideStatus
      ? { ...form, status: overrideStatus }
      : form;
    if (overrideStatus) {
      setForm(payload);
    }
    const validation = validateProductInput(payload);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }
    await onSubmit(payload);
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submitWithStatus();
  };

  const handleBackClick = () => {
    if (isDirty) {
      setShowLeaveModal(true);
    } else {
      onCancel();
    }
  };

  const handleOpenPreview = () => {
    const previewItem: ProductItem = {
      id: editingProduct?.id ?? 'draft-preview',
      ...form,
      categoryName: form.categoryName || 'Produk Digital',
      createdAt: editingProduct?.createdAt ?? new Date(),
      updatedAt: new Date(),
      publishedAt:
        form.status === 'published'
          ? editingProduct?.publishedAt ?? new Date()
          : null,
      createdBy: editingProduct?.createdBy ?? user.uid,
      updatedBy: user.uid,
    };
    onPreview(previewItem);
  };

  const handlePickFromLibrary = (url: string) => {
    if (pickerTarget === 'logo') {
      updateField('logoUrl', url);
    } else if (pickerTarget === 'cover') {
      updateField('coverUrl', url);
    } else if (pickerTarget === 'gallery') {
      if (form.galleryUrls.length < PRODUCT_CONSTRAINTS.GALLERY_MAX) {
        setForm((prev) => ({
          ...prev,
          galleryUrls: [...prev.galleryUrls, url],
        }));
      }
    }
    setPickerTarget(null);
  };

  return (
    <div className="space-y-6">
      {/* Editor Header Bar */}
      <div className="flex flex-col gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={handleBackClick}
            aria-label="Kembali ke daftar produk"
            className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {editingProduct
                  ? `Edit: ${editingProduct.name}`
                  : 'Tambah Produk Baru'}
              </h1>
              {isDirty && (
                <span className="rounded border border-hairline-strong bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                  Perubahan Belum Disimpan
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-ink-secondary">
              Lengkapi informasi, media visual, dan pengaturan publikasi produk
              DaniPih Studio.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleOpenPreview}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-hairline-strong hover:bg-elevated"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pratinjau</span>
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => void submitWithStatus('draft')}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-hairline-strong hover:bg-elevated disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simpan Draft</span>
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => void submitWithStatus('published')}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{submitting ? 'Menyimpan...' : 'Publikasikan'}</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {(submitError || uploadError) && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-hairline-strong bg-elevated px-4 py-3 text-xs text-ink"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{submitError ?? uploadError}</p>
        </div>
      )}

      {uploadSuccess && (
        <div
          role="status"
          className="flex items-center justify-between gap-2 rounded-md border border-hairline-strong bg-surface px-4 py-3 text-xs text-ink"
        >
          <span className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{uploadSuccess}</span>
          </span>
          <button
            type="button"
            onClick={() => setUploadSuccess(null)}
            aria-label="Tutup pesan unggahan"
            className="text-ink-subtle hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* 2-Column CMS Editor Grid */}
      <form
        onSubmit={handleFormSubmit}
        noValidate
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* MAIN COLUMN (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* 1. Basic Information */}
          <section className="rounded-lg border border-hairline bg-surface p-6">
            <h2 className="text-sm font-semibold text-ink">
              1. Informasi Dasar Produk
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Nama produk, slug URL katalog, dan ringkasan yang tampil pada
              kartu produk publik.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="editor-name"
                    className="text-xs font-medium text-ink"
                  >
                    Nama Produk *
                  </label>
                  <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                    {form.name.length}/{PRODUCT_CONSTRAINTS.NAME_MAX}
                  </span>
                </div>
                <input
                  id="editor-name"
                  type="text"
                  maxLength={PRODUCT_CONSTRAINTS.NAME_MAX}
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Contoh: DaniPih Monochrome Design Kit"
                  className="mt-1.5 block min-h-[42px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="editor-slug"
                    className="text-xs font-medium text-ink"
                  >
                    Slug URL *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const nextAuto = !autoSlug;
                      setAutoSlug(nextAuto);
                      if (nextAuto) {
                        updateField('slug', slugifyText(form.name));
                      }
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-ink-secondary hover:text-ink"
                  >
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {autoSlug ? 'Otomatis dari nama' : 'Sinkronkan dari nama'}
                    </span>
                  </button>
                </div>
                <div className="mt-1.5 flex items-center rounded-md border border-hairline bg-canvas focus-within:border-ink">
                  <span className="select-none border-r border-hairline px-3 py-2 font-mono text-xs text-ink-subtle">
                    /products/
                  </span>
                  <input
                    id="editor-slug"
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setAutoSlug(false);
                      updateField('slug', slugifyText(e.target.value));
                    }}
                    placeholder="danipih-monochrome-design-kit"
                    className="min-h-[40px] w-full bg-transparent px-3 py-2 font-mono text-xs text-ink placeholder:text-ink-subtle focus:outline-none"
                  />
                </div>
                {errors.slug && (
                  <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                    {errors.slug}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="editor-short-desc"
                    className="text-xs font-medium text-ink"
                  >
                    Ringkasan Singkat *
                  </label>
                  <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                    {form.shortDescription.length}/
                    {PRODUCT_CONSTRAINTS.SHORT_DESC_MAX}
                  </span>
                </div>
                <textarea
                  id="editor-short-desc"
                  rows={2}
                  maxLength={PRODUCT_CONSTRAINTS.SHORT_DESC_MAX}
                  value={form.shortDescription}
                  onChange={(e) =>
                    updateField('shortDescription', e.target.value)
                  }
                  placeholder="Ringkasan padat 1–2 kalimat yang menjelaskan manfaat utama produk."
                  className="mt-1.5 block w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-xs leading-relaxed text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
                {errors.shortDescription && (
                  <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                    {errors.shortDescription}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="editor-full-desc"
                    className="text-xs font-medium text-ink"
                  >
                    Deskripsi Lengkap *
                  </label>
                  <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                    {form.fullDescription.length}/
                    {PRODUCT_CONSTRAINTS.FULL_DESC_MAX}
                  </span>
                </div>
                <textarea
                  id="editor-full-desc"
                  rows={7}
                  maxLength={PRODUCT_CONSTRAINTS.FULL_DESC_MAX}
                  value={form.fullDescription}
                  onChange={(e) =>
                    updateField('fullDescription', e.target.value)
                  }
                  placeholder="Jelaskan spesifikasi, keunggulan, cakupan paket, dan manfaat produk secara jelas. Pisahkan paragraf dengan baris kosong."
                  className="mt-1.5 block w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-xs leading-relaxed text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
                {errors.fullDescription && (
                  <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                    {errors.fullDescription}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* 2. Galeri Produk */}
          <section className="rounded-lg border border-hairline bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-ink">
                  2. Galeri Visual Produk
                </h2>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  Unggah hingga {PRODUCT_CONSTRAINTS.GALLERY_MAX} gambar
                  pendukung (PNG/JPG/WebP, maks. 5 MB/file). Atur urutan atau
                  jadikan cover utama.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPickerTarget('gallery')}
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-hairline-strong hover:text-ink"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pilih dari Media Library</span>
              </button>
            </div>

            {/* Drag & Drop Upload Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActiveTarget('gallery');
              }}
              onDragLeave={() => setDragActiveTarget(null)}
              onDrop={(e) => handleDrop(e, 'gallery')}
              className={`mt-4 flex flex-col items-center justify-center rounded-lg border border-dashed p-5 text-center transition-colors ${
                dragActiveTarget === 'gallery'
                  ? 'border-ink bg-elevated'
                  : 'border-hairline-strong bg-canvas'
              }`}
            >
              <Upload
                className="h-5 w-5 text-ink-subtle"
                aria-hidden="true"
              />
              <p className="mt-2 text-xs font-medium text-ink">
                {uploadingTarget === 'gallery'
                  ? 'Mengunggah & memverifikasi file...'
                  : 'Tarik & lepas gambar di sini, atau pilih file'}
              </p>
              <p className="mt-0.5 text-[11px] text-ink-subtle">
                PNG, JPG, JPEG, WebP · Maksimal 5 MB · Terverifikasi magic-byte
              </p>
              <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-hairline-strong">
                <span>Pilih Gambar</span>
                <input
                  type="file"
                  multiple
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  disabled={uploadingTarget !== null}
                  onChange={(e) => {
                    if (e.target.files) {
                      void handleUploadFiles(e.target.files, 'gallery');
                      e.target.value = '';
                    }
                  }}
                />
              </label>
            </div>

            {/* Tambah lewat URL */}
            <div className="mt-3 flex gap-2">
              <input
                type="url"
                value={galleryUrlInput}
                onChange={(e) => setGalleryUrlInput(e.target.value)}
                placeholder="Atau tempel URL HTTPS gambar (https://...)"
                aria-label="URL gambar galeri tambahan"
                className="min-h-[38px] flex-1 rounded-md border border-hairline bg-canvas px-3 text-xs text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddGalleryUrl}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-hairline bg-canvas px-3 text-xs font-medium text-ink hover:border-hairline-strong"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tambah</span>
              </button>
            </div>

            {errors.galleryUrls && (
              <p className="mt-2 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                {errors.galleryUrls}
              </p>
            )}

            {/* Preview Grid Galeri */}
            {form.galleryUrls.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {form.galleryUrls.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="overflow-hidden rounded-md border border-hairline bg-canvas"
                  >
                    <div className="relative aspect-[16/10] bg-surface">
                      <ResilientImage
                        src={url}
                        alt={`Galeri ${idx + 1}`}
                        fallbackLabel={`Galeri ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-2 top-2 rounded bg-canvas/85 px-1.5 py-0.5 font-mono text-[10px] text-ink">
                        #{idx + 1}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-1 border-t border-hairline px-2 py-1.5">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveGalleryItem(idx, -1)}
                          aria-label={`Geser gambar ${idx + 1} ke kiri`}
                          className="rounded border border-hairline p-1 text-ink-subtle hover:text-ink disabled:opacity-30"
                        >
                          <ArrowLeft className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === form.galleryUrls.length - 1}
                          onClick={() => moveGalleryItem(idx, 1)}
                          aria-label={`Geser gambar ${idx + 1} ke kanan`}
                          className="rounded border border-hairline p-1 text-ink-subtle hover:text-ink disabled:opacity-30"
                        >
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => updateField('coverUrl', url)}
                          title="Jadikan sebagai Cover Utama"
                          className="rounded border border-hairline px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary hover:border-hairline-strong hover:text-ink"
                        >
                          Cover
                        </button>
                        <button
                          type="button"
                          onClick={() => removeGalleryItem(idx)}
                          aria-label={`Hapus gambar galeri ${idx + 1}`}
                          className="rounded border border-hairline p-1 text-ink-subtle hover:border-hairline-strong hover:text-ink"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 3. Video Demo Produk */}
          <section className="rounded-lg border border-hairline bg-surface p-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-ink">
                  3. Video Demo Produk
                </h2>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  Unggah file MP4/WebM (maks. 25 MB) atau masukkan tautan
                  YouTube / Vimeo.
                </p>
              </div>
              {form.videoUrl && (
                <button
                  type="button"
                  onClick={() => updateField('videoUrl', '')}
                  className="inline-flex items-center gap-1 rounded border border-hairline bg-canvas px-2.5 py-1 text-[11px] text-ink-secondary hover:border-hairline-strong hover:text-ink"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Hapus Video</span>
                </button>
              )}
            </div>

            <div className="mt-4 space-y-3">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActiveTarget('video');
                }}
                onDragLeave={() => setDragActiveTarget(null)}
                onDrop={(e) => handleDrop(e, 'video')}
                className={`flex flex-col items-center justify-between gap-3 rounded-lg border border-dashed p-4 sm:flex-row ${
                  dragActiveTarget === 'video'
                    ? 'border-ink bg-elevated'
                    : 'border-hairline-strong bg-canvas'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Film
                    className="h-5 w-5 shrink-0 text-ink-subtle"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink">
                      {uploadingTarget === 'video'
                        ? 'Mengunggah video...'
                        : 'Unggah Video MP4 / WebM'}
                    </p>
                    <p className="text-[11px] text-ink-subtle">
                      Maksimal 25 MB · Terverifikasi signature biner
                    </p>
                  </div>
                </div>
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-hairline-strong">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{form.videoUrl ? 'Ganti Video' : 'Pilih Video'}</span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm"
                    className="sr-only"
                    disabled={uploadingTarget !== null}
                    onChange={(e) => {
                      if (e.target.files) {
                        void handleUploadFiles(e.target.files, 'video');
                        e.target.value = '';
                      }
                    }}
                  />
                </label>
              </div>

              <div>
                <label
                  htmlFor="editor-video-url"
                  className="block text-xs font-medium text-ink"
                >
                  URL Video (YouTube, Vimeo, atau MP4/WebM HTTPS)
                </label>
                <input
                  id="editor-video-url"
                  type="url"
                  value={form.videoUrl}
                  onChange={(e) => updateField('videoUrl', e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="mt-1.5 block min-h-[40px] w-full rounded-md border border-hairline bg-canvas px-3 text-xs text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
                {errors.videoUrl && (
                  <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                    {errors.videoUrl}
                  </p>
                )}
              </div>

              {/* Pratinjau Video */}
              {resolvedVideo.type === 'direct' && (
                <div className="overflow-hidden rounded-md border border-hairline bg-black">
                  <video
                    src={resolvedVideo.srcUrl}
                    controls
                    preload="metadata"
                    className="aspect-video w-full"
                  />
                </div>
              )}
              {(resolvedVideo.type === 'youtube' ||
                resolvedVideo.type === 'vimeo') && (
                <div className="overflow-hidden rounded-md border border-hairline bg-black">
                  <iframe
                    src={resolvedVideo.embedUrl}
                    title="Pratinjau video produk"
                    className="aspect-video w-full"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
          </section>

          {/* 4. Tautan Produk */}
          <section className="rounded-lg border border-hairline bg-surface p-6">
            <div className="flex items-center gap-2">
              <LinkIcon
                className="h-4 w-4 text-ink-subtle"
                aria-hidden="true"
              />
              <h2 className="text-sm font-semibold text-ink">
                4. Tautan Eksternal Produk
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Opsional. Hanya menerima URL HTTPS yang aman.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {(
                [
                  {
                    key: 'websiteUrl',
                    label: 'Website Resmi',
                    placeholder: 'https://produk.danipih.studio',
                  },
                  {
                    key: 'demoUrl',
                    label: 'Live Demo',
                    placeholder: 'https://demo.danipih.studio',
                  },
                  {
                    key: 'documentationUrl',
                    label: 'Dokumentasi',
                    placeholder: 'https://docs.danipih.studio',
                  },
                  {
                    key: 'downloadUrl',
                    label: 'Tautan Unduhan',
                    placeholder: 'https://releases.danipih.studio/...',
                  },
                ] as const
              ).map((field) => (
                <div key={field.key}>
                  <label
                    htmlFor={`editor-${field.key}`}
                    className="block text-xs font-medium text-ink"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`editor-${field.key}`}
                    type="url"
                    value={form[field.key]}
                    onChange={(e) => updateField(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="mt-1.5 block min-h-[40px] w-full rounded-md border border-hairline bg-canvas px-3 text-xs text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                  />
                  {errors[field.key] && (
                    <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                      {errors[field.key]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* SIDE COLUMN (4 cols — Sticky on Desktop) */}
        <div className="space-y-6 lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-20">
            {/* Pengaturan Publikasi */}
            <section className="rounded-lg border border-hairline bg-surface p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-ink">
                  Pengaturan Publikasi
                </h2>
                <span className="rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                  {form.status}
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="editor-category"
                    className="block text-xs font-medium text-ink"
                  >
                    Kategori Produk *
                  </label>
                  {categories.length === 0 ? (
                    <div className="mt-1.5 rounded-md border border-hairline bg-canvas p-3 text-xs text-ink-secondary">
                      Belum ada kategori.{' '}
                      <button
                        type="button"
                        onClick={onOpenCategories}
                        className="font-medium text-ink underline"
                      >
                        Buat kategori dulu
                      </button>
                    </div>
                  ) : (
                    <select
                      id="editor-category"
                      value={form.categoryId}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="mt-1.5 block min-h-[40px] w-full rounded-md border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
                    >
                      <option value="">Pilih Kategori...</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  )}
                  {errors.categoryId && (
                    <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                      {errors.categoryId}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="editor-order"
                      className="block text-xs font-medium text-ink"
                    >
                      Urutan Tampil
                    </label>
                    <input
                      id="editor-order"
                      type="number"
                      min={0}
                      max={9999}
                      value={form.displayOrder}
                      onChange={(e) =>
                        updateField('displayOrder', Number(e.target.value) || 0)
                      }
                      className="mt-1.5 block min-h-[38px] w-full rounded-md border border-hairline bg-canvas px-3 text-xs text-ink tabular-nums focus:border-ink focus:outline-none"
                    />
                    {errors.displayOrder && (
                      <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                        {errors.displayOrder}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col justify-end">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={form.featured}
                      onClick={() => updateField('featured', !form.featured)}
                      className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors ${
                        form.featured
                          ? 'border-ink bg-accent-solid text-accent-contrast'
                          : 'border-hairline bg-canvas text-ink-secondary hover:text-ink'
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${
                          form.featured ? 'fill-current' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span>Unggulan</span>
                    </button>
                  </div>
                </div>

                {/* Tombol Aksi Publikasi */}
                <div className="space-y-2 border-t border-hairline pt-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {submitting
                        ? 'Menyimpan...'
                        : editingProduct
                          ? 'Simpan Perubahan'
                          : 'Simpan Produk'}
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void submitWithStatus('draft')}
                      className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 text-xs font-medium text-ink-secondary hover:border-hairline-strong hover:text-ink disabled:opacity-50"
                    >
                      <span>Simpan Draft</span>
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void submitWithStatus('archived')}
                      className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 text-xs font-medium text-ink-secondary hover:border-hairline-strong hover:text-ink disabled:opacity-50"
                    >
                      <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Arsipkan</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Cover Produk */}
            <section className="rounded-lg border border-hairline bg-surface p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-ink">
                  Gambar Cover Produk
                </h2>
                <button
                  type="button"
                  onClick={() => setPickerTarget('cover')}
                  className="text-[11px] font-medium text-ink-secondary hover:text-ink"
                >
                  Media Library
                </button>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActiveTarget('cover');
                }}
                onDragLeave={() => setDragActiveTarget(null)}
                onDrop={(e) => handleDrop(e, 'cover')}
                className={`mt-3 overflow-hidden rounded-md border transition-colors ${
                  dragActiveTarget === 'cover'
                    ? 'border-ink'
                    : 'border-hairline'
                } bg-canvas`}
              >
                <div className="aspect-[16/10] w-full bg-canvas">
                  {form.coverUrl ? (
                    <ResilientImage
                      src={form.coverUrl}
                      alt="Pratinjau cover"
                      fallbackLabel="Cover Produk"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-xs text-ink-subtle">
                      <ImageIcon className="h-5 w-5" />
                      <span className="mt-1">Tarik gambar cover ke sini</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-hairline px-3 py-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink hover:opacity-80">
                    <Upload className="h-3.5 w-3.5" />
                    <span>
                      {uploadingTarget === 'cover'
                        ? 'Mengunggah...'
                        : form.coverUrl
                          ? 'Ganti Cover'
                          : 'Unggah Cover'}
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      disabled={uploadingTarget !== null}
                      onChange={(e) => {
                        if (e.target.files) {
                          void handleUploadFiles(e.target.files, 'cover');
                          e.target.value = '';
                        }
                      }}
                    />
                  </label>

                  {form.coverUrl && (
                    <button
                      type="button"
                      onClick={() => updateField('coverUrl', '')}
                      className="text-xs text-ink-subtle hover:text-ink"
                    >
                      Hapus
                    </button>
                  )}
                </div>
              </div>

              <input
                type="url"
                value={form.coverUrl}
                onChange={(e) => updateField('coverUrl', e.target.value)}
                placeholder="URL cover (https://... atau aset studio)"
                aria-label="URL gambar cover"
                className="mt-2.5 block min-h-[36px] w-full rounded-md border border-hairline bg-canvas px-3 text-xs text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
              />
              {errors.coverUrl && (
                <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                  {errors.coverUrl}
                </p>
              )}
            </section>

            {/* Logo Produk */}
            <section className="rounded-lg border border-hairline bg-surface p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-ink">Logo Produk</h2>
                <button
                  type="button"
                  onClick={() => setPickerTarget('logo')}
                  className="text-[11px] font-medium text-ink-secondary hover:text-ink"
                >
                  Media Library
                </button>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActiveTarget('logo');
                }}
                onDragLeave={() => setDragActiveTarget(null)}
                onDrop={(e) => handleDrop(e, 'logo')}
                className={`mt-3 flex items-center gap-3 rounded-md border p-3 ${
                  dragActiveTarget === 'logo'
                    ? 'border-ink bg-elevated'
                    : 'border-hairline bg-canvas'
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-hairline bg-surface p-1.5">
                  {form.logoUrl ? (
                    <ResilientImage
                      src={form.logoUrl}
                      alt="Pratinjau logo"
                      fallbackLabel="Logo"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <ImageIcon className="h-5 w-5 text-ink-subtle" />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded border border-hairline bg-surface px-2.5 py-1 text-[11px] font-medium text-ink hover:border-hairline-strong">
                      <Upload className="h-3 w-3" />
                      <span>
                        {uploadingTarget === 'logo'
                          ? 'Mengunggah...'
                          : form.logoUrl
                            ? 'Ganti'
                            : 'Unggah'}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only"
                        disabled={uploadingTarget !== null}
                        onChange={(e) => {
                          if (e.target.files) {
                            void handleUploadFiles(e.target.files, 'logo');
                            e.target.value = '';
                          }
                        }}
                      />
                    </label>
                    {form.logoUrl && (
                      <button
                        type="button"
                        onClick={() => updateField('logoUrl', '')}
                        className="text-[11px] text-ink-subtle hover:text-ink"
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                  <p className="text-[10px] text-ink-subtle">
                    Rasio 1:1 disarankan · PNG / WebP
                  </p>
                </div>
              </div>

              <input
                type="url"
                value={form.logoUrl}
                onChange={(e) => updateField('logoUrl', e.target.value)}
                placeholder="URL logo (https://... atau aset studio)"
                aria-label="URL logo produk"
                className="mt-2.5 block min-h-[36px] w-full rounded-md border border-hairline bg-canvas px-3 text-xs text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
              />
              {errors.logoUrl && (
                <p className="mt-1 border-l-2 border-ink pl-2 text-xs font-medium text-ink">
                  {errors.logoUrl}
                </p>
              )}
            </section>
          </div>
        </div>
      </form>

      {/* Modal Picker Media Library */}
      {pickerTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="presentation"
          onClick={() => setPickerTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pilih Media dari Media Library"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-hairline-strong bg-surface"
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
              <div>
                <h3 className="text-sm font-semibold text-ink">
                  Pilih Media untuk{' '}
                  {pickerTarget === 'logo'
                    ? 'Logo Produk'
                    : pickerTarget === 'cover'
                      ? 'Cover Produk'
                      : 'Galeri Produk'}
                </h3>
                <p className="text-[11px] text-ink-subtle">
                  Pilih aset yang telah diunggah atau aset resmi DaniPih Studio.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPickerTarget(null)}
                aria-label="Tutup pemilih media"
                className="rounded border border-hairline p-1.5 text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 overflow-y-auto p-5 sm:grid-cols-3">
              {imageAssets.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => handlePickFromLibrary(asset.url)}
                  className="group overflow-hidden rounded-md border border-hairline bg-canvas text-left transition-colors hover:border-ink"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-surface">
                    <ResilientImage
                      src={asset.url}
                      alt={asset.fileName}
                      fallbackLabel={asset.fileName}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-[11px] font-medium text-ink">
                      {asset.fileName}
                    </p>
                    <p className="mt-0.5 text-[10px] text-ink-subtle">
                      {asset.isBuiltIn ? 'Aset Studio' : asset.folder}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Perubahan Belum Disimpan */}
      {showLeaveModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="presentation"
          onClick={() => setShowLeaveModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Konfirmasi keluar dari editor"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-lg border border-hairline-strong bg-surface p-6"
          >
            <h3 className="text-base font-semibold text-ink">
              Perubahan Belum Disimpan
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Anda memiliki perubahan pada form produk yang belum disimpan.
              Apakah Anda yakin ingin keluar tanpa menyimpan?
            </p>
            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowLeaveModal(false)}
                className="rounded-md border border-hairline bg-canvas px-4 py-2 text-xs font-medium text-ink hover:border-hairline-strong"
              >
                Lanjut Mengedit
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLeaveModal(false);
                  onCancel();
                }}
                className="rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover"
              >
                Buang Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
