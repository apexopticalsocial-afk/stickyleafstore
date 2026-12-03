import { PageView } from '../types';

interface MobileBottomNavProps {
  page: PageView;
  bagCount: number;
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onNavigateGrams: () => void;
  onNavigateCheckout: () => void;
}

export function MobileBottomNav({
  page,
  bagCount,
  onNavigateHome,
  onNavigateCatalog,
  onNavigateGrams,
  onNavigateCheckout,
}: MobileBottomNavProps) {
  if (page !== 'home' && page !== 'catalog') {
    return null;
  }

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest border-t-2 border-outline grid grid-cols-4 py-1.5 px-2"
    >
      <button
        type="button"
        onClick={onNavigateHome}
        className={`flex flex-col items-center gap-0.5 cursor-pointer ${
          page === 'home' ? 'text-tertiary' : 'text-on-surface-variant'
        }`}
      >
        <span
          className="material-symbols-outlined text-title-lg"
          style={page === 'home' ? { fontVariationSettings: "'FILL' 1" } : undefined}
          aria-hidden="true"
        >
          home
        </span>
        <span className="font-label text-label-sm uppercase whitespace-nowrap">Drops</span>
      </button>

      <button
        type="button"
        onClick={onNavigateCatalog}
        className={`flex flex-col items-center gap-0.5 cursor-pointer ${
          page === 'catalog' ? 'text-tertiary' : 'text-on-surface-variant'
        }`}
      >
        <span
          className="material-symbols-outlined text-title-lg"
          style={page === 'catalog' ? { fontVariationSettings: "'FILL' 1" } : undefined}
          aria-hidden="true"
        >
          grid_view
        </span>
        <span className="font-label text-label-sm uppercase whitespace-nowrap">Menu</span>
      </button>

      <button
        type="button"
        onClick={onNavigateGrams}
        className="flex flex-col items-center gap-0.5 text-on-surface-variant cursor-pointer"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          scale
        </span>
        <span className="font-label text-label-sm uppercase whitespace-nowrap">Grams</span>
      </button>

      <button
        type="button"
        onClick={onNavigateCheckout}
        className="flex flex-col items-center gap-0.5 text-on-surface-variant cursor-pointer"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          shopping_bag
        </span>
        <span className="font-label text-label-sm uppercase tabular-nums whitespace-nowrap">
          Bag ({bagCount})
        </span>
      </button>
    </nav>
  );
}
