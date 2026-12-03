import { useEffect, useRef } from 'react';
import { PRODUCTS } from '../data/products';
import { CatalogFilter, Product } from '../types';
import { SmartImage } from '../components/SmartImage';

interface CatalogPageProps {
  activeFilter: CatalogFilter;
  searchQuery: string;
  shouldFocusSearch: boolean;
  onSearchFocused: () => void;
  onChangeFilter: (filter: CatalogFilter) => void;
  onChangeSearch: (query: string) => void;
  onOpenProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

interface FilterOption {
  id: CatalogFilter;
  desktopLabel: string;
  mobileLabel: string;
}

const FILTER_OPTIONS: FilterOption[] = [
  { id: 'all', desktopLabel: 'All Drops (8)', mobileLabel: 'All' },
  { id: 'flower', desktopLabel: 'Flower / Gram', mobileLabel: 'Flower/g' },
  { id: 'gummies', desktopLabel: 'Gummies', mobileLabel: 'Gummies' },
  { id: 'cbd', desktopLabel: 'CBD Relief', mobileLabel: 'CBD' },
  { id: 'merch', desktopLabel: 'Shirts, Hoodies & Hats', mobileLabel: 'Merch' },
  { id: 'gear', desktopLabel: 'Accessories', mobileLabel: 'Gear' },
];

const CATALOG_BADGE_CLASSES: Record<Product['badgeStyle'], string> = {
  primary: 'bg-primary text-on-primary',
  secondary: 'bg-secondary text-on-secondary',
  tertiary: 'bg-tertiary-container text-on-tertiary-container',
  surface: 'bg-surface-variant text-on-surface-variant',
};

export function CatalogPage({
  activeFilter,
  searchQuery,
  shouldFocusSearch,
  onSearchFocused,
  onChangeFilter,
  onChangeSearch,
  onOpenProduct,
  onQuickAdd,
}: CatalogPageProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (shouldFocusSearch && searchInputRef.current) {
      searchInputRef.current.focus();
      onSearchFocused();
    }
  }, [shouldFocusSearch, onSearchFocused]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeFilter === 'all'
        ? true
        : activeFilter === 'merch-gear'
          ? product.category === 'merch' || product.category === 'gear'
          : product.category === activeFilter;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery) ||
      product.badgeLabel.toLowerCase().includes(normalizedQuery) ||
      product.potencyLine.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-gutter-lg py-5 md:py-8 pb-24 md:pb-8 flex flex-col gap-5 md:gap-8">
      {/* Page Header & Search */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 md:border-b-2 md:border-outline md:pb-6">
        <div className="flex flex-col gap-1 md:gap-2">
          <span className="font-mono text-mono-sm text-tertiary uppercase tracking-wider">
            <span className="md:hidden">Full Menu</span>
            <span className="hidden md:inline">Full Dispensary &amp; Street Menu</span>
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
            The Stash Catalog
          </h1>
        </div>

        <label className="w-full md:w-80">
          <span className="sr-only">Search catalog</span>
          <div className="relative flex items-center">
            <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-on-surface-variant">
              search
            </span>
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="Search strains, gummies, hoodies..."
              className="w-full bg-surface-container-lowest text-on-surface placeholder-outline border-2 border-outline rounded pl-11 pr-4 py-2.5 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-tertiary"
            />
          </div>
        </label>
      </section>

      {/* Category Filter Chips */}
      <section aria-label="Category filters" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex md:flex-wrap items-center gap-2 md:gap-2.5 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto">
          {FILTER_OPTIONS.map((option) => {
            const isSelected =
              activeFilter === option.id ||
              (activeFilter === 'merch-gear' && (option.id === 'merch' || option.id === 'gear'));

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChangeFilter(option.id)}
                className={`shrink-0 inline-flex items-center gap-2 border-2 rounded-full px-3.5 md:px-4 py-1.5 md:py-2 font-label text-label-md uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-tertiary text-on-tertiary border-on-tertiary'
                    : 'bg-surface-container-high text-on-surface border-outline hover:border-tertiary'
                }`}
              >
                <span className="md:hidden">{option.mobileLabel}</span>
                <span className="hidden md:inline">{option.desktopLabel}</span>
              </button>
            );
          })}
        </div>

        <span className="hidden md:inline font-mono text-mono-sm text-on-surface-variant tabular-nums">
          SHOWING {filteredProducts.length} {filteredProducts.length === 1 ? 'ITEM' : 'ITEMS'}
        </span>
      </section>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <section className="bg-surface-container-low border-2 border-outline rounded-md p-8 text-center flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-4xl text-tertiary" aria-hidden="true">
            search_off
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-sm text-on-surface uppercase">
              No Drops Matched
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Try clearing your search or switching stash categories.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onChangeFilter('all');
              onChangeSearch('');
            }}
            className="bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-5 py-2.5 font-label text-label-md uppercase tracking-wider cursor-pointer"
          >
            Show All Drops
          </button>
        </section>
      ) : (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 items-stretch">
          {filteredProducts.map((product) => {
            const potencyTextClass =
              product.potencyColor === 'tertiary'
                ? 'text-tertiary'
                : product.potencyColor === 'secondary'
                  ? 'text-secondary-container'
                  : 'text-on-surface-variant';
            const badgeText =
              product.category === 'gummies'
                ? 'Gummies'
                : product.id === 'drop-04-hoodie'
                  ? 'Hoodie'
                  : product.badgeLabel;

            return (
              <article
                key={product.id}
                className="h-full bg-surface-container-low border-2 border-outline rounded md:rounded-md p-3 md:p-4 flex flex-col justify-between gap-2.5 md:gap-4 hover:border-tertiary transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-2 md:gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product.id)}
                    className="block w-full h-28 md:h-44 rounded border border-outline-variant overflow-hidden bg-surface-container-lowest cursor-pointer text-left"
                  >
                    <SmartImage
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fallbackLabel={product.name}
                    />
                  </button>

                  {/* Mobile Compact Metadata */}
                  <div className="md:hidden flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="text-left font-title text-title-md text-on-surface hover:text-tertiary transition-colors cursor-pointer"
                    >
                      {product.mobileName || product.name}
                    </button>
                    <span className={`font-mono text-mono-sm tabular-nums ${potencyTextClass}`}>
                      {product.mobileSpecLine}
                    </span>
                  </div>

                  {/* Desktop Full Metadata */}
                  <header className="hidden md:flex items-start justify-between gap-2">
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="text-left font-title text-title-md text-on-surface hover:text-tertiary transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className={`font-mono text-mono-sm tabular-nums ${potencyTextClass}`}>
                        {product.potencyLine}
                      </p>
                    </div>
                    <span
                      className={`font-label text-label-md px-2.5 py-0.5 rounded-full uppercase shrink-0 ${CATALOG_BADGE_CLASSES[product.badgeStyle]}`}
                    >
                      {badgeText}
                    </span>
                  </header>

                  <p className="hidden md:block font-body text-body-md text-on-surface-variant">
                    {product.shortDescription}
                  </p>
                </div>

                {/* Mobile Action */}
                <div className="md:hidden">
                  {product.hasGramPicker ? (
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="w-full text-center bg-tertiary text-on-tertiary border border-on-tertiary rounded py-2 font-label text-label-md uppercase cursor-pointer"
                    >
                      Pick Grams
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="w-full text-center bg-primary text-on-primary border border-on-surface rounded py-2 font-label text-label-md uppercase cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  )}
                </div>

                {/* Desktop Footer */}
                <footer className="hidden md:flex pt-3 border-t border-outline-variant items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-on-surface tabular-nums">
                    {product.priceDisplay}
                  </span>
                  {product.hasGramPicker ? (
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-3 py-1.5 font-label text-label-md uppercase hover:bg-on-tertiary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                    >
                      Pick Grams
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="bg-primary text-on-primary border-2 border-on-surface rounded px-3 py-1.5 font-label text-label-md uppercase hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  )}
                </footer>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
