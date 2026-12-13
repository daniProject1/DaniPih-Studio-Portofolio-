import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Package,
  RefreshCw,
  Search,
  Star,
} from 'lucide-react';
import {
  fetchPublicCategories,
  fetchPublishedProducts,
} from '../lib/productService';
import { extractFriendlyFirestoreMessage } from '../lib/firestoreError';
import type { ProductCategory, ProductItem } from '../types/product';
import {
  filterAndSortPublicProducts,
  isSafeOptionalUrl,
  type PublicCatalogSort,
} from '../utils/productValidation';
import { SplitHeading } from '../components/SplitHeading';
import { MotionCard } from '../components/MotionCard';
import { ResilientImage } from '../components/ResilientImage';

interface ProductCatalogSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

export function ProductCatalogSection({
  onSelectProduct,
}: ProductCatalogSectionProps) {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<PublicCatalogSort>('featured');

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const [fetchedProducts, fetchedCategories] = await Promise.all([
        fetchPublishedProducts(),
        fetchPublicCategories(),
      ]);
      setProducts(fetchedProducts);
      setCategories(fetchedCategories);
    } catch (error) {
      setErrorMessage(extractFriendlyFirestoreMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortPublicProducts(products, {
        categoryId: selectedCategory,
        search: searchQuery,
        sort: sortBy,
      }),
    [products, selectedCategory, searchQuery, sortBy]
  );

  const categoryTabs = useMemo(() => {
    if (categories.length > 0) {
      return categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        count: products.filter(
          (p) => p.status === 'published' && p.categoryId === cat.id
        ).length,
      }));
    }
    const map = new Map<string, { id: string; name: string; count: number }>();
    for (const p of products) {
      if (p.status !== 'published') continue;
      const existing = map.get(p.categoryId);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(p.categoryId, {
          id: p.categoryId,
          name: p.categoryName || 'Umum',
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [categories, products]);

  const publishedCount = useMemo(
    () => products.filter((p) => p.status === 'published').length,
    [products]
  );

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative border-b border-hairline bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Tajuk Seksi */}
        <div className="grid grid-cols-1 gap-6 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-ink-subtle">
              Katalog Produk Digital
            </p>
            <SplitHeading
              as="h2"
              id="products-heading"
              text="Produk, kit desain, dan kerangka kerja yang kami bangun."
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
            />
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary lg:col-span-5 lg:pl-6">
            Etalase produk digital resmi DaniPih Studio yang dikelola langsung
            secara terpusat. Hanya produk berstatus terpublikasi yang tampil di
            halaman publik ini.
          </p>
        </div>

        {/* Kontrol Filter Segmented, Pencarian & Urutan */}
        {!loading && !errorMessage && publishedCount > 0 && (
          <div className="mt-8 flex flex-col gap-4 border-b border-hairline pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter kategori produk"
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-hairline bg-canvas p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                  selectedCategory === 'all'
                    ? 'bg-accent-solid text-accent-contrast'
                    : 'text-ink-secondary hover:bg-surface hover:text-ink'
                }`}
              >
                Semua ({publishedCount})
              </button>
              {categoryTabs.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                      isActive
                        ? 'bg-accent-solid text-accent-contrast'
                        : 'text-ink-secondary hover:bg-surface hover:text-ink'
                    }`}
                  >
                    {cat.name} ({cat.count})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                  aria-hidden="true"
                />
                <label htmlFor="public-product-search" className="sr-only">
                  Cari produk
                </label>
                <input
                  id="public-product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Cari produk..."
                  className="min-h-[42px] w-full rounded-md border border-hairline bg-canvas pl-9 pr-3.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus:border-ink focus:outline-none sm:w-56"
                />
              </div>

              <div>
                <label htmlFor="public-product-sort" className="sr-only">
                  Urutkan produk
                </label>
                <select
                  id="public-product-sort"
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(event.target.value as PublicCatalogSort)
                  }
                  className="min-h-[42px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink transition-colors duration-150 focus:border-ink focus:outline-none sm:w-auto"
                >
                  <option value="featured">Urutkan: Unggulan</option>
                  <option value="newest">Urutkan: Terbaru</option>
                  <option value="name">Urutkan: A–Z</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* State: Loading Skeleton */}
        {loading && (
          <div
            aria-busy="true"
            aria-label="Memuat katalog produk"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="overflow-hidden rounded-lg border border-hairline bg-canvas"
              >
                <div className="aspect-[16/10] animate-pulse bg-elevated" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-24 animate-pulse rounded bg-elevated" />
                  <div className="h-5 w-3/4 animate-pulse rounded bg-elevated" />
                  <div className="h-4 w-full animate-pulse rounded bg-elevated" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-elevated" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* State: Error */}
        {!loading && errorMessage && (
          <div
            role="alert"
            className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-hairline bg-canvas p-6 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-semibold text-ink">
                Gagal memuat katalog produk
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {errorMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadCatalog()}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Coba Lagi</span>
            </button>
          </div>
        )}

        {/* State: Katalog Belum Memiliki Produk Terpublikasi */}
        {!loading && !errorMessage && publishedCount === 0 && (
          <div
            data-testid="catalog-empty-state"
            className="relative mt-10 overflow-hidden rounded-lg border border-hairline bg-canvas p-8 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px monolith-top-beam"
            />
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface text-ink">
                  <Package className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="max-w-xl">
                  <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                    Katalog Produk Sedang Dikurasi
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    Produk digital resmi DaniPih Studio akan segera tampil di
                    sini setelah dipublikasikan melalui panel manajemen studio.
                    Butuh produk atau kit khusus? Anda dapat berdiskusi langsung
                    dengan tim kami.
                  </p>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-md bg-accent-solid px-6 py-3 text-sm font-medium text-accent-contrast whitespace-nowrap transition-colors duration-150 hover:bg-accent-hover"
              >
                <span>Diskusikan Kebutuhan</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* State: Tidak Ada Hasil Filter / Pencarian */}
        {!loading &&
          !errorMessage &&
          publishedCount > 0 &&
          filteredProducts.length === 0 && (
            <div className="mt-10 rounded-lg border border-hairline bg-canvas p-8 text-center">
              <p className="text-sm font-medium text-ink">
                Tidak ada produk yang cocok dengan filter atau kata kunci Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-md border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-hairline-strong"
              >
                Atur Ulang Filter
              </button>
            </div>
          )}

        {/* Grid Produk Terpublikasi */}
        {!loading && !errorMessage && filteredProducts.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <MotionCard
                key={product.id}
                delay={index * 0.05}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-hairline bg-canvas transition-colors duration-200 hover:border-hairline-strong"
              >
                {product.featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px monolith-top-beam"
                  />
                )}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="flex h-full flex-col text-left focus-visible:outline-none"
                >
                  {/* Sampul Produk */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-surface">
                    {product.coverUrl && isSafeOptionalUrl(product.coverUrl) ? (
                      <>
                        <ResilientImage
                          src={product.coverUrl}
                          alt={`Sampul ${product.name}`}
                          fallbackLabel={product.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/55 via-transparent to-transparent"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-ink-subtle">
                        <Package className="h-8 w-8" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  {/* Isi Kartu */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          {product.logoUrl &&
                            isSafeOptionalUrl(product.logoUrl) && (
                              <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded border border-hairline bg-surface p-1">
                                <ResilientImage
                                  src={product.logoUrl}
                                  alt=""
                                  fallbackLabel={product.name}
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            )}
                          <span className="truncate text-xs font-medium text-ink-subtle">
                            {product.categoryName || 'Produk Digital'}
                          </span>
                        </div>

                        {product.featured && (
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-ink">
                            <Star
                              className="h-3 w-3 fill-current"
                              aria-hidden="true"
                            />
                            <span>Unggulan</span>
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3.5 text-xl font-semibold tracking-tight text-ink">
                        {product.name}
                      </h3>

                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4 text-xs font-medium text-ink">
                      <span>Lihat Detail Produk</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </MotionCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
