import { CatalogFilter, PageView } from '../types';

interface HeaderProps {
  page: PageView;
  activeFilter: CatalogFilter;
  bagCount: number;
  onNavigateHome: () => void;
  onNavigateCatalog: (filter?: CatalogFilter, focusSearch?: boolean) => void;
  onNavigateCheckout: () => void;
}

export function Header({
  page,
  activeFilter,
  bagCount,
  onNavigateHome,
  onNavigateCatalog,
  onNavigateCheckout,
}: HeaderProps) {
  if (page === 'product') {
    return (
      <>
        <div className="bg-tertiary text-on-tertiary border-b-2 border-on-tertiary py-1.5 md:py-2 px-4 md:px-gutter-lg">
          <div className="hidden md:flex max-w-7xl mx-auto items-center justify-between gap-4 font-mono text-mono-sm uppercase tracking-wider">
            <span>FREE EXPRESS DROP OVER $75</span>
            <span aria-hidden="true">•</span>
            <span>SMALL-BATCH INDOOR FLOWER BY THE GRAM</span>
            <span aria-hidden="true">•</span>
            <span>LAB TESTED • 21+ VERIFIED</span>
          </div>
          <div className="md:hidden text-center font-mono text-mono-sm uppercase tracking-wider">
            FREE EXPRESS DROP OVER $75 • 21+ VERIFIED
          </div>
        </div>

        <header className="sticky top-0 z-30 bg-surface border-b-2 border-outline">
          <div className="max-w-7xl mx-auto px-4 md:px-gutter-lg py-3 md:py-4 flex items-center justify-between gap-3 md:gap-6">
            <button
              type="button"
              onClick={() => onNavigateCatalog(activeFilter)}
              className="inline-flex items-center gap-1.5 md:gap-2 font-label text-label-md md:text-label-lg text-on-surface uppercase hover:text-tertiary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
              <span className="md:hidden">Menu</span>
              <span className="hidden md:inline">Back to Menu</span>
            </button>

            <button
              type="button"
              onClick={onNavigateHome}
              className="font-headline text-headline-sm text-on-surface uppercase tracking-tight whitespace-nowrap shrink-0 hover:text-tertiary transition-colors duration-state-change cursor-pointer"
            >
              StickyLeaf
            </button>

            <button
              type="button"
              onClick={onNavigateCheckout}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 md:gap-2 bg-primary text-on-primary border-2 border-on-surface rounded px-2.5 md:px-4 py-1 md:py-2 font-label text-label-md uppercase tracking-wider md:shadow-[3px_3px_0px_0px_#000000] hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              <span className="hidden md:inline-block material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span className="tabular-nums">Bag ({bagCount})</span>
            </button>
          </div>
        </header>
      </>
    );
  }

  if (page === 'checkout') {
    return (
      <header className="sticky top-0 z-30 bg-surface border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-4 md:px-gutter-lg py-3 md:py-4 flex items-center justify-between gap-3 md:gap-6">
          <button
            type="button"
            onClick={() => onNavigateCatalog('all')}
            className="inline-flex items-center gap-1.5 md:gap-2 font-label text-label-md md:text-label-lg text-on-surface uppercase hover:text-tertiary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
            <span className="md:hidden">Menu</span>
            <span className="hidden md:inline">Keep Shopping</span>
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="font-headline text-headline-sm text-on-surface uppercase tracking-tight whitespace-nowrap shrink-0 hover:text-tertiary transition-colors duration-state-change cursor-pointer"
          >
            <span className="md:hidden">Checkout</span>
            <span className="hidden md:inline">StickyLeaf Checkout</span>
          </button>

          <span className="font-mono text-mono-sm bg-tertiary-container text-on-tertiary-container px-2.5 md:px-3 py-0.5 md:py-1 rounded-full uppercase whitespace-nowrap shrink-0">
            <span className="md:hidden">21+ ID</span>
            <span className="hidden md:inline">21+ ID Verified</span>
          </span>
        </div>
      </header>
    );
  }

  const isDropsActive = page === 'home';
  const isFlowerActive = page === 'catalog' && (activeFilter === 'flower' || activeFilter === 'all');
  const isGummiesActive = page === 'catalog' && activeFilter === 'gummies';
  const isCbdActive = page === 'catalog' && activeFilter === 'cbd';
  const isMerchGearActive =
    page === 'catalog' &&
    (activeFilter === 'merch' || activeFilter === 'gear' || activeFilter === 'merch-gear');

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-tertiary uppercase tracking-wider border-b-2 border-tertiary pb-0.5 whitespace-nowrap shrink-0 cursor-pointer'
      : 'font-label text-label-lg text-on-surface-variant uppercase tracking-wider hover:text-tertiary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <>
      <div className="bg-tertiary text-on-tertiary border-b-2 border-on-tertiary py-1.5 md:py-2 px-4 md:px-gutter-lg">
        <div className="hidden md:flex max-w-7xl mx-auto items-center justify-between gap-4 font-mono text-mono-sm uppercase tracking-wider">
          <span>FREE EXPRESS DROP OVER $75</span>
          <span aria-hidden="true">•</span>
          <span>SMALL-BATCH INDOOR FLOWER BY THE GRAM</span>
          <span aria-hidden="true">•</span>
          <span>LAB TESTED • 21+ VERIFIED</span>
        </div>
        <div className="md:hidden text-center font-mono text-mono-sm uppercase tracking-wider">
          FREE EXPRESS DROP OVER $75 • 21+ VERIFIED
        </div>
      </div>

      <header className="sticky top-0 z-30 bg-surface border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-4 md:px-gutter-lg py-3 md:py-4 flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2 md:gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 bg-primary text-on-primary border-2 border-on-surface rounded md:shadow-[2px_2px_0px_0px_#000000]">
              <span className="material-symbols-outlined text-title-md md:text-title-lg" aria-hidden="true">
                eco
              </span>
            </span>
            <span className="font-headline text-headline-sm text-on-surface uppercase tracking-tight">
              StickyLeaf
            </span>
          </button>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <button type="button" onClick={onNavigateHome} className={navLinkClass(isDropsActive)}>
              Drops
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('flower')}
              className={navLinkClass(isFlowerActive)}
            >
              Flower
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('gummies')}
              className={navLinkClass(isGummiesActive)}
            >
              Gummies
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('cbd')}
              className={navLinkClass(isCbdActive)}
            >
              CBD
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('merch-gear')}
              className={navLinkClass(isMerchGearActive)}
            >
              Merch &amp; Gear
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateCatalog('all', true)}
              aria-label="Search catalog"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 bg-surface-container-high text-on-surface border-2 border-outline rounded hover:border-tertiary hover:text-tertiary transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                search
              </span>
            </button>
            <button
              type="button"
              onClick={onNavigateCheckout}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 md:gap-2 bg-primary text-on-primary border-2 border-on-surface rounded px-3 md:px-4 py-1.5 md:py-2 font-label text-label-md uppercase tracking-wider md:shadow-[3px_3px_0px_0px_#000000] hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg md:text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span className="tabular-nums">Bag ({bagCount})</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
