import { CatalogFilter } from '../types';

interface FooterProps {
  onNavigateCatalog: (filter: CatalogFilter) => void;
}

export function Footer({ onNavigateCatalog }: FooterProps) {
  return (
    <footer className="hidden md:block bg-surface-container-lowest border-t-2 border-outline mt-12">
      <div className="max-w-7xl mx-auto px-gutter-lg py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-headline-sm text-on-surface uppercase">
            StickyLeaf Dispensary
          </span>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            LICENSE #C10-0008421-LIC • 21+ ADULTS ONLY • LAB TESTED
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-6 font-label text-label-md text-on-surface-variant uppercase">
          <button
            type="button"
            onClick={() => onNavigateCatalog('flower')}
            className="hover:text-tertiary transition-colors duration-state-change cursor-pointer"
          >
            Flower
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('gummies')}
            className="hover:text-tertiary transition-colors duration-state-change cursor-pointer"
          >
            Gummies
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('cbd')}
            className="hover:text-tertiary transition-colors duration-state-change cursor-pointer"
          >
            CBD
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('merch')}
            className="hover:text-tertiary transition-colors duration-state-change cursor-pointer"
          >
            Merch
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('gear')}
            className="hover:text-tertiary transition-colors duration-state-change cursor-pointer"
          >
            Accessories
          </button>
        </div>
      </div>
    </footer>
  );
}
