import { HERO_IMAGE_URL, PRODUCTS } from '../data/products';
import { CatalogFilter, Product } from '../types';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onNavigateCatalog: (filter?: CatalogFilter) => void;
  onOpenProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

const BADGE_CLASSES: Record<Product['badgeStyle'], string> = {
  primary: 'bg-primary text-on-primary',
  secondary: 'bg-secondary text-on-secondary',
  tertiary: 'bg-tertiary-container text-on-tertiary-container',
  surface: 'bg-surface-variant text-on-surface-variant',
};

export function HomePage({
  onNavigateCatalog,
  onOpenProduct,
  onQuickAdd,
}: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-gutter-lg py-5 md:py-8 pb-24 md:pb-8 flex flex-col gap-6 md:gap-12">
      {/* Full-Bleed Poster Hero */}
      <section className="relative border-2 border-outline rounded-md overflow-hidden bg-surface-container-low shadow-[4px_4px_0px_0px_#000000] md:shadow-[6px_6px_0px_0px_#000000]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Mobile Hero Image Top */}
          <div className="lg:hidden h-48 w-full bg-surface-container-lowest border-b-2 border-outline">
            <SmartImage
              src={HERO_IMAGE_URL}
              alt="StickyLeaf street drop"
              fallbackLabel="Drop 04 Street Cut"
            />
          </div>

          <div className="lg:col-span-6 p-4 md:p-8 lg:p-10 flex flex-col justify-between gap-4 md:gap-6 bg-surface-container-low">
            <div className="flex flex-col gap-3 md:gap-4">
              <div className="flex items-center gap-2">
                <span className="bg-secondary-container text-on-secondary-container font-mono text-mono-sm uppercase px-2.5 md:px-3 py-0.5 md:py-1 rounded-full md:border md:border-on-surface whitespace-nowrap">
                  <span className="md:hidden">Drop 04</span>
                  <span className="hidden md:inline">Drop 04 • Live Now</span>
                </span>
                <span className="font-mono text-mono-sm text-tertiary tabular-nums whitespace-nowrap">
                  29.2% THC MAX
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
                <span className="md:hidden">Loud Gas. Street Cuts.</span>
                <span className="hidden md:inline">Loud Gas. Street Cuts. Zero Mids.</span>
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                <span className="md:hidden">
                  Flower by the gram, live-rosin gummies, CBD relief, hoodies &amp; glass rigs.
                </span>
                <span className="hidden md:inline">
                  Exotic flower weighed per gram, live-rosin sour gummies, full-spectrum CBD relief, heavyweight hoodies, and custom glass rigs.
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateCatalog('all')}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-4 md:px-6 py-3 md:py-3.5 font-label text-label-lg uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] md:shadow-[4px_4px_0px_0px_#000000] hover:bg-on-tertiary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Shop All Drops</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenProduct('purple-runtz')}
                className="hidden md:inline-flex items-center justify-center gap-2 bg-surface-container-high text-on-surface border-2 border-outline rounded px-6 py-3.5 font-label text-label-lg uppercase tracking-wider hover:border-tertiary hover:text-tertiary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Pick Flower by Gram</span>
              </button>
            </div>
          </div>

          {/* Desktop Hero Image Right */}
          <div className="hidden lg:block lg:col-span-6 relative min-h-[360px] bg-surface-container-lowest border-l-2 border-outline">
            <SmartImage
              src={HERO_IMAGE_URL}
              alt="StickyLeaf exotic flower jar, neon gummies, and black streetwear hoodie"
              fallbackLabel="Drop 04 Street Cut"
            />
          </div>
        </div>
      </section>

      {/* Bento Category Showcase */}
      <section className="flex flex-col gap-3 md:gap-6">
        <div className="flex items-center md:items-end justify-between gap-4 md:border-b-2 md:border-outline md:pb-3">
          <h2 className="font-headline text-headline-sm md:text-headline-lg text-on-surface uppercase">
            Shop By Stash
          </h2>
          <button
            type="button"
            onClick={() => onNavigateCatalog('all')}
            className="font-mono text-mono-sm md:text-mono-md text-tertiary uppercase hover:underline whitespace-nowrap cursor-pointer"
          >
            <span className="md:hidden">All →</span>
            <span className="hidden md:inline">View Full Menu →</span>
          </button>
        </div>

        {/* Mobile 2x2 Category Grid */}
        <div className="grid md:hidden grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onNavigateCatalog('flower')}
            className="text-left bg-primary text-on-primary border-2 border-on-surface rounded p-3.5 flex flex-col gap-1 cursor-pointer"
          >
            <span className="font-mono text-mono-sm text-tertiary">1G – 28G</span>
            <span className="font-headline text-title-md uppercase">Flower</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('gummies')}
            className="text-left bg-secondary text-on-secondary border-2 border-on-surface rounded p-3.5 flex flex-col gap-1 cursor-pointer"
          >
            <span className="font-mono text-mono-sm">100MG+</span>
            <span className="font-headline text-title-md uppercase">Gummies</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('cbd')}
            className="text-left bg-surface-container-high text-on-surface border-2 border-outline rounded p-3.5 flex flex-col gap-1 cursor-pointer"
          >
            <span className="font-mono text-mono-sm text-tertiary">0% THC</span>
            <span className="font-headline text-title-md uppercase">CBD Relief</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('merch-gear')}
            className="text-left bg-surface-container-high text-on-surface border-2 border-outline rounded p-3.5 flex flex-col gap-1 cursor-pointer"
          >
            <span className="font-mono text-mono-sm text-tertiary">GEAR &amp; FIT</span>
            <span className="font-headline text-title-md uppercase">Merch &amp; Rigs</span>
          </button>
        </div>

        {/* Desktop 12-Col Bento Grid */}
        <div className="hidden md:grid md:grid-cols-12 gap-4 items-stretch">
          <button
            type="button"
            onClick={() => onNavigateCatalog('flower')}
            className="text-left md:col-span-4 bg-primary text-on-primary border-2 border-on-surface rounded-md p-6 flex flex-col justify-between gap-4 shadow-[4px_4px_0px_0px_#000000] hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-mono text-mono-sm bg-surface text-tertiary px-2.5 py-1 rounded-full">
                1G – 28G
              </span>
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                arrow_outward
              </span>
            </div>
            <div>
              <h3 className="font-headline text-headline-md uppercase">Flower Per Gram</h3>
              <p className="font-body text-body-md text-on-primary/90">
                Exotic indoor nugs weighed fresh to order.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateCatalog('gummies')}
            className="text-left md:col-span-4 bg-secondary text-on-secondary border-2 border-on-surface rounded-md p-6 flex flex-col justify-between gap-4 shadow-[4px_4px_0px_0px_#000000] hover:bg-secondary-container hover:text-on-secondary-container transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-mono text-mono-sm bg-surface text-on-surface px-2.5 py-1 rounded-full">
                100MG – 200MG
              </span>
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                arrow_outward
              </span>
            </div>
            <div>
              <h3 className="font-headline text-headline-md uppercase">Live Rosin Gummies</h3>
              <p className="font-body text-body-md">
                Sour rings, cubes &amp; fast-acting chews.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateCatalog('cbd')}
            className="text-left md:col-span-4 bg-surface-container-high text-on-surface border-2 border-outline rounded-md p-6 flex flex-col justify-between gap-4 hover:border-tertiary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-mono text-mono-sm bg-tertiary-container text-on-tertiary-container px-2.5 py-1 rounded-full">
                0% THC
              </span>
              <span className="material-symbols-outlined text-headline-md text-tertiary" aria-hidden="true">
                arrow_outward
              </span>
            </div>
            <div>
              <h3 className="font-headline text-headline-md uppercase">CBD Relief</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Full-spectrum tinctures &amp; recovery balms.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateCatalog('merch')}
            className="text-left md:col-span-6 bg-surface-container border-2 border-outline rounded-md p-6 flex items-center justify-between gap-4 hover:border-tertiary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-tertiary uppercase">Drop 04 Capsule</span>
              <h3 className="font-headline text-headline-md text-on-surface uppercase">
                Shirts, Hoodies &amp; Hats
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                480gsm heavyweight fleece &amp; embroidered snapbacks.
              </p>
            </div>
            <span className="material-symbols-outlined text-display-md text-primary-container" aria-hidden="true">
              checkroom
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateCatalog('gear')}
            className="text-left md:col-span-6 bg-surface-container border-2 border-outline rounded-md p-6 flex items-center justify-between gap-4 hover:border-tertiary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-secondary-container uppercase">
                Precision Hardware
              </span>
              <h3 className="font-headline text-headline-md text-on-surface uppercase">
                Smoking Accessories
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Borosilicate glass rigs, grinders, trays &amp; wraps.
              </p>
            </div>
            <span className="material-symbols-outlined text-display-md text-tertiary" aria-hidden="true">
              local_fire_department
            </span>
          </button>
        </div>
      </section>

      {/* Bestsellers Grid */}
      <section className="flex flex-col gap-3 md:gap-6">
        <div className="flex items-end justify-between gap-4 md:border-b-2 md:border-outline md:pb-3">
          <h2 className="font-headline text-headline-sm md:text-headline-lg text-on-surface uppercase">
            Heavy Hitters
          </h2>
          <span className="hidden md:inline font-mono text-mono-sm text-on-surface-variant uppercase">
            4 Featured Drops
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 items-stretch">
          {featuredProducts.map((product, index) => {
            const hideOnMobile = index >= 2 ? 'hidden md:flex' : 'flex';
            const potencyTextClass =
              product.potencyColor === 'tertiary'
                ? 'text-tertiary'
                : product.potencyColor === 'secondary'
                  ? 'text-secondary-container'
                  : 'text-on-surface-variant';
            const desktopCtaPrice =
              product.hasGramPicker
                ? '$15/g'
                : `$${product.variants.find((v) => v.id === product.defaultVariantId)?.price.toFixed(2) ?? '0.00'}`;

            return (
              <article
                key={product.id}
                className={`${hideOnMobile} h-full bg-surface-container-low border-2 border-outline rounded md:rounded-md p-3 md:p-4 flex-col justify-between gap-2.5 md:gap-4 hover:border-tertiary transition-colors duration-state-change`}
              >
                <div className="flex flex-col gap-2 md:gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product.id)}
                    className="block w-full h-28 md:h-48 rounded border border-outline-variant overflow-hidden bg-surface-container-lowest cursor-pointer text-left"
                  >
                    <SmartImage
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fallbackLabel={product.name}
                    />
                  </button>

                  {/* Mobile Card Body */}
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

                  {/* Desktop Card Body */}
                  <header className="hidden md:flex items-start justify-between gap-2">
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="text-left font-title text-title-lg text-on-surface hover:text-tertiary transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className={`font-mono text-mono-sm tabular-nums ${potencyTextClass}`}>
                        {product.hasGramPicker ? '29.2% THC • Per Gram' : product.potencyLine}
                      </p>
                    </div>
                    <span
                      className={`font-label text-label-md px-2.5 py-0.5 rounded-full uppercase shrink-0 ${BADGE_CLASSES[product.badgeStyle]}`}
                    >
                      {product.badgeLabel}
                    </span>
                  </header>

                  <p className="hidden md:block font-body text-body-md text-on-surface-variant">
                    {product.shortDescription}
                  </p>
                </div>

                {/* Mobile Card Footer */}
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

                {/* Desktop Card Footer */}
                <footer className="hidden md:flex pt-3 border-t border-outline-variant items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-on-surface tabular-nums">
                    {desktopCtaPrice}
                  </span>
                  {product.hasGramPicker ? (
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="inline-flex items-center justify-center bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-3.5 py-2 font-label text-label-md uppercase hover:bg-on-tertiary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                    >
                      Pick Weight
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="inline-flex items-center justify-center bg-primary text-on-primary border-2 border-on-surface rounded px-3.5 py-2 font-label text-label-md uppercase hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
