import { useMemo, useState, type DragEvent } from 'react';
import {
  Check,
  Copy,
  Eye,
  Film,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { ResilientImage } from '../../components/ResilientImage';
import { STUDIO_MEDIA_PRESETS } from '../../data/catalogSeed';
import { uploadProductMediaAdmin } from '../../lib/productService';
import type {
  MediaAssetItem,
  MediaFolder,
  ProductItem,
} from '../../types/product';

interface MediaLibrarySectionProps {
  user: User;
  mediaAssets: MediaAssetItem[];
  products: ProductItem[];
  loading: boolean;
  onAssetUploaded: (message: string) => void;
  onRequestDeleteAsset: (asset: MediaAssetItem) => void;
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return 'Bawaan';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(date?: Date | null): string {
  if (!date) return 'Aset Studio';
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

export function MediaLibrarySection({
  user,
  mediaAssets,
  products,
  loading,
  onAssetUploaded,
  onRequestDeleteAsset,
}: MediaLibrarySectionProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<
    'all' | 'image' | 'video' | 'studio'
  >('all');
  const [uploadFolder, setUploadFolder] =
    useState<MediaFolder>('product-covers');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewAsset, setPreviewAsset] = useState<MediaAssetItem | null>(null);

  const combinedAssets = useMemo<MediaAssetItem[]>(() => {
    const builtIn: MediaAssetItem[] = STUDIO_MEDIA_PRESETS.map((preset, idx) => ({
      id: `studio-asset-${idx}`,
      fileName: preset.label,
      folder: preset.kind === 'logo' ? 'product-logos' : 'product-covers',
      kind: 'image',
      mimeType: preset.url.endsWith('.jpg') ? 'image/jpeg' : 'image/png',
      sizeBytes: 0,
      url: preset.url,
      uploadedBy: 'danipih-studio',
      uploadedByEmail: 'DaniPih Studio',
      createdAt: null,
      isBuiltIn: true,
    }));
    return [...mediaAssets, ...builtIn];
  }, [mediaAssets]);

  const usageMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const product of products) {
      const urls = new Set<string>(
        [
          product.logoUrl,
          product.coverUrl,
          product.videoUrl,
          ...product.galleryUrls,
        ].filter(Boolean)
      );
      for (const url of urls) {
        map[url] = (map[url] ?? 0) + 1;
      }
    }
    return map;
  }, [products]);

  const filteredAssets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return combinedAssets.filter((item) => {
      if (typeFilter === 'image' && item.kind !== 'image') return false;
      if (typeFilter === 'video' && item.kind !== 'video') return false;
      if (typeFilter === 'studio' && !item.isBuiltIn) return false;
      if (!q) return true;
      return (
        item.fileName.toLowerCase().includes(q) ||
        item.folder.toLowerCase().includes(q)
      );
    });
  }, [combinedAssets, searchQuery, typeFilter]);

  const handleUpload = async (files: FileList | File[]) => {
    const list = Array.from(files);
    if (list.length === 0) return;

    setUploading(true);
    setUploadError(null);
    let uploadedCount = 0;

    try {
      for (const file of list.slice(0, 6)) {
        const isVideo =
          uploadFolder === 'product-videos' || file.type.startsWith('video/');
        const targetFolder: MediaFolder = isVideo
          ? 'product-videos'
          : uploadFolder;
        await uploadProductMediaAdmin(
          user,
          file,
          targetFolder,
          isVideo ? 'video' : 'image'
        );
        uploadedCount += 1;
      }
      onAssetUploaded(
        `${uploadedCount} file media berhasil diverifikasi dan ditambahkan ke Media Library.`
      );
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Gagal mengunggah media.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.length) {
      void handleUpload(e.dataTransfer.files);
    }
  };

  const handleCopyUrl = async (asset: MediaAssetItem) => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setCopiedId(asset.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === asset.id ? null : prev));
      }, 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-hairline pb-5">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
          Manajemen Aset Visual
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          Media Library
        </h1>
        <p className="mt-1 text-xs text-ink-secondary">
          Kelola logo, cover, galeri gambar, dan video produk. Seluruh unggahan
          diverifikasi ekstensi, ukuran, dan signature biner (magic bytes).
        </p>
      </div>

      {/* Upload Dropzone */}
      <section className="rounded-lg border border-hairline bg-surface p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-ink">
              Unggah Aset Media Baru
            </h2>
            <p className="text-[11px] text-ink-subtle">
              Gambar PNG/JPG/WebP maks. 5 MB · Video MP4/WebM maks. 25 MB ·
              SVG/skrip ditolak otomatis.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label
              htmlFor="media-upload-folder"
              className="text-xs text-ink-secondary"
            >
              Folder:
            </label>
            <select
              id="media-upload-folder"
              value={uploadFolder}
              onChange={(e) => setUploadFolder(e.target.value as MediaFolder)}
              className="min-h-[34px] rounded-md border border-hairline bg-canvas px-2.5 text-xs text-ink focus:border-ink focus:outline-none"
            >
              <option value="product-covers">Cover Produk</option>
              <option value="product-logos">Logo Produk</option>
              <option value="product-gallery">Galeri Produk</option>
              <option value="product-videos">Video Produk</option>
            </select>
          </div>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`mt-4 flex flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center transition-colors ${
            dragActive
              ? 'border-ink bg-elevated'
              : 'border-hairline-strong bg-canvas'
          }`}
        >
          <Upload className="h-5 w-5 text-ink-subtle" aria-hidden="true" />
          <p className="mt-2 text-xs font-medium text-ink">
            {uploading
              ? 'Memverifikasi & mengunggah file ke Firebase Storage...'
              : 'Tarik & lepas file di sini, atau klik untuk memilih'}
          </p>
          <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-accent-solid px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover">
            <span>Pilih File Media</span>
            <input
              type="file"
              multiple
              accept={
                uploadFolder === 'product-videos'
                  ? 'video/mp4,video/webm'
                  : 'image/png,image/jpeg,image/webp,video/mp4,video/webm'
              }
              className="sr-only"
              disabled={uploading}
              onChange={(e) => {
                if (e.target.files) {
                  void handleUpload(e.target.files);
                  e.target.value = '';
                }
              }}
            />
          </label>
        </div>

        {uploadError && (
          <p
            role="alert"
            className="mt-3 rounded-md border border-red-500/40 bg-canvas px-3.5 py-2.5 text-xs text-red-600 dark:text-red-300"
          >
            {uploadError}
          </p>
        )}
      </section>

      {/* Toolbar Filter */}
      <div className="flex flex-col gap-3 rounded-lg border border-hairline bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama file atau folder..."
            aria-label="Cari media"
            className="min-h-[38px] w-full rounded-md border border-hairline bg-canvas pl-9 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: 'Semua' },
              { id: 'image', label: 'Gambar' },
              { id: 'video', label: 'Video' },
              { id: 'studio', label: 'Aset Studio' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTypeFilter(item.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                typeFilter === item.id
                  ? 'border-ink bg-accent-solid text-accent-contrast'
                  : 'border-hairline bg-canvas text-ink-secondary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="inline-flex rounded-md border border-hairline bg-canvas p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Tampilan grid media"
              className={`inline-flex h-8 w-8 items-center justify-center rounded ${
                viewMode === 'grid'
                  ? 'bg-accent-solid text-accent-contrast'
                  : 'text-ink-subtle hover:text-ink'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="Tampilan daftar media"
              className={`inline-flex h-8 w-8 items-center justify-center rounded ${
                viewMode === 'list'
                  ? 'bg-accent-solid text-accent-contrast'
                  : 'text-ink-subtle hover:text-ink'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Asset List / Grid */}
      {loading ? (
        <div className="rounded-lg border border-hairline bg-surface p-8 text-center text-xs text-ink-secondary">
          Memuat daftar media...
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="rounded-lg border border-hairline bg-surface p-8 text-center text-xs text-ink-secondary">
          Tidak ada aset media yang cocok dengan filter saat ini.
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAssets.map((asset) => {
            const usedCount = usageMap[asset.url] ?? 0;
            return (
              <div
                key={asset.id}
                className="flex flex-col overflow-hidden rounded-lg border border-hairline bg-surface transition-colors hover:border-hairline-strong"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-canvas">
                  {asset.kind === 'video' ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-canvas text-ink-subtle">
                      <Film className="h-7 w-7" aria-hidden="true" />
                      <span className="mt-1 font-mono text-[10px] uppercase">
                        Video
                      </span>
                    </div>
                  ) : (
                    <ResilientImage
                      src={asset.url}
                      alt={asset.fileName}
                      fallbackLabel={asset.fileName}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span className="absolute left-2.5 top-2.5 rounded border border-hairline bg-canvas/90 px-2 py-0.5 font-mono text-[10px] text-ink backdrop-blur-xs">
                    {asset.isBuiltIn ? 'Studio' : asset.kind.toUpperCase()}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-3.5">
                  <p
                    className="truncate text-xs font-semibold text-ink"
                    title={asset.fileName}
                  >
                    {asset.fileName}
                  </p>
                  <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-ink-subtle tabular-nums">
                    <span>{formatBytes(asset.sizeBytes)}</span>
                    <span>{formatDate(asset.createdAt)}</span>
                  </div>
                  <p className="mt-2 text-[11px] text-ink-secondary">
                    Digunakan di {usedCount} produk
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-hairline pt-2.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewAsset(asset)}
                        aria-label={`Pratinjau ${asset.fileName}`}
                        className="rounded border border-hairline bg-canvas p-1.5 text-ink-secondary hover:border-hairline-strong hover:text-ink"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleCopyUrl(asset)}
                        aria-label={`Salin URL ${asset.fileName}`}
                        className="inline-flex items-center gap-1 rounded border border-hairline bg-canvas px-2 py-1 text-[11px] text-ink-secondary hover:border-hairline-strong hover:text-ink"
                      >
                        {copiedId === asset.id ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Salin URL</span>
                          </>
                        )}
                      </button>
                    </div>

                    {!asset.isBuiltIn && (
                      <button
                        type="button"
                        onClick={() => onRequestDeleteAsset(asset)}
                        aria-label={`Hapus ${asset.fileName}`}
                        className="rounded border border-hairline bg-canvas p-1.5 text-ink-subtle hover:border-red-500/60 hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-hairline text-[11px] font-medium uppercase tracking-wider text-ink-subtle">
                <th className="px-4 py-3">File</th>
                <th className="px-4 py-3">Folder</th>
                <th className="px-4 py-3">Ukuran</th>
                <th className="px-4 py-3">Pemakaian</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {filteredAssets.map((asset) => {
                const usedCount = usageMap[asset.url] ?? 0;
                return (
                  <tr
                    key={asset.id}
                    className="transition-colors hover:bg-elevated/40"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden rounded border border-hairline bg-canvas">
                          {asset.kind === 'video' ? (
                            <Film className="h-4 w-4 text-ink-subtle" />
                          ) : (
                            <ResilientImage
                              src={asset.url}
                              alt=""
                              fallbackLabel={asset.fileName}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <span className="truncate font-medium text-ink">
                          {asset.fileName}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-ink-subtle">
                      {asset.folder}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-ink-secondary tabular-nums">
                      {formatBytes(asset.sizeBytes)}
                    </td>
                    <td className="px-4 py-3 text-ink-secondary">
                      {usedCount} produk
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-ink-subtle">
                      {formatDate(asset.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewAsset(asset)}
                          aria-label={`Pratinjau ${asset.fileName}`}
                          className="rounded border border-hairline bg-canvas p-1.5 text-ink-secondary hover:text-ink"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleCopyUrl(asset)}
                          aria-label={`Salin URL ${asset.fileName}`}
                          className="rounded border border-hairline bg-canvas p-1.5 text-ink-secondary hover:text-ink"
                        >
                          {copiedId === asset.id ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                        {!asset.isBuiltIn && (
                          <button
                            type="button"
                            onClick={() => onRequestDeleteAsset(asset)}
                            aria-label={`Hapus ${asset.fileName}`}
                            className="rounded border border-hairline bg-canvas p-1.5 text-ink-subtle hover:border-red-500/60 hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Preview Media */}
      {previewAsset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="presentation"
          onClick={() => setPreviewAsset(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau ${previewAsset.fileName}`}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-lg border border-hairline-strong bg-surface"
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2">
                {previewAsset.kind === 'video' ? (
                  <Film className="h-4 w-4 shrink-0 text-ink-subtle" />
                ) : (
                  <ImageIcon className="h-4 w-4 shrink-0 text-ink-subtle" />
                )}
                <p className="truncate text-xs font-semibold text-ink">
                  {previewAsset.fileName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewAsset(null)}
                aria-label="Tutup pratinjau"
                className="rounded border border-hairline p-1.5 text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[65vh] items-center justify-center bg-black p-4">
              {previewAsset.kind === 'video' ? (
                <video
                  src={previewAsset.url}
                  controls
                  className="max-h-[60vh] w-full"
                />
              ) : (
                <ResilientImage
                  src={previewAsset.url}
                  alt={previewAsset.fileName}
                  fallbackLabel={previewAsset.fileName}
                  className="max-h-[60vh] max-w-full object-contain"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline px-5 py-3 text-[11px] text-ink-subtle">
              <span>
                {previewAsset.folder} · {formatBytes(previewAsset.sizeBytes)} ·{' '}
                {usageMap[previewAsset.url] ?? 0} produk
              </span>
              <button
                type="button"
                onClick={() => void handleCopyUrl(previewAsset)}
                className="inline-flex items-center gap-1.5 rounded border border-hairline bg-canvas px-3 py-1 text-xs font-medium text-ink hover:border-hairline-strong"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>
                  {copiedId === previewAsset.id ? 'URL Tersalin' : 'Salin URL'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
