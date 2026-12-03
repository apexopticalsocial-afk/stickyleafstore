import { useEffect, useState } from 'react';
import { Product } from '../types';
import { SmartImage } from '../components/SmartImage';

interface ProductDetailPageProps {
  product: Product;
  onAddToBag: (product: Product, variantId: string) => void;
}

const BADGE_CLASSES: Record<Product['badgeStyle'], string> = {
  primary: 'bg-primary text-on-primary',
  secondary: 'bg-secondary text-on-secondary',
  tertiary: 'bg-tertiary-container text-on-tertiary-container',
  surface: 'bg-surface-variant text-on-surface-variant',
};

export function ProductDetailPage({ product, onAddToBag }: ProductDetailPageProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.defaultVariantId);

  useEffect(() => {
    setSelectedVariantId(product.defaultVariantId);
  }, [product.id, product.defaultVariantId]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const formattedPrice = activeVariant.price.toFixed(2);
  const readoutLabel = `${activeVariant.label} — $${formattedPrice}`;

  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-gutter-lg py-5 md:py-10 pb-24 md:pb-10 flex flex-col gap-5 md:gap-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
          {/* Left: Media Showcase + 3-Stat Spec Strip */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="w-full aspect-square bg-surface-container-lowest border-2 border-outline rounded-md overflow-hidden shadow-[4px_4px_0px_0px_#000000] md:shadow-[6px_6px_0px_0px_#000000]">
              <SmartImage
                src={product.imageUrl}
                alt={product.imageAlt}
                fallbackLabel={product.name}
              />
            </div>

            <div className="hidden md:grid grid-cols-3 gap-3">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-surface-container-low border-2 border-outline rounded p-3 flex flex-col gap-1"
                >
                  <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                    {spec.label}
                  </span>
                  <span
                    className={`font-mono text-title-lg tabular-nums ${
                      spec.accent ? 'text-tertiary' : 'text-on-surface'
                    }`}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Info + Gram/Variant Picker */}
          <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6 md:bg-surface-container-low md:border-2 md:border-outline md:rounded-md md:p-8 md:shadow-[6px_6px_0px_0px_#000000]">
            {/* Title & Badges */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`font-label text-label-md px-2.5 md:px-3 py-0.5 md:py-1 rounded-full uppercase ${BADGE_CLASSES[product.badgeStyle]}`}
                >
                  {product.badgeLabel}
                </span>
                <span className="hidden md:inline font-mono text-mono-sm bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full uppercase">
                  {product.tierTag}
                </span>
                <span className="md:hidden font-mono text-mono-sm text-tertiary tabular-nums">
                  {product.specs[0].value} {product.specs[0].label} • {product.specs[1].value}{' '}
                  {product.specs[1].label}
                </span>
              </div>

              <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
                {product.name}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
                {product.fullDescription}
              </p>
            </div>

            {/* Gram / Variant Picker */}
            <div className="bg-surface-container-low md:bg-transparent border-2 md:border-0 border-outline rounded-md p-4 md:p-0 flex flex-col gap-3 md:pt-4 md:border-t-2 md:border-outline-variant">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md sm:text-label-lg text-on-surface uppercase tracking-wider">
                  {product.variantLabel}
                </span>
                <span className="font-mono text-mono-md text-tertiary tabular-nums">
                  {readoutLabel}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2 md:gap-2.5">
                {product.variants.map((variant) => {
                  const isSelected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`border-2 rounded py-2.5 md:py-3 px-1 md:px-2 flex flex-col items-center gap-0.5 transition-colors duration-state-change cursor-pointer ${
                        isSelected
                          ? 'bg-tertiary text-on-tertiary border-on-tertiary'
                          : 'bg-surface-container-high text-on-surface border-outline hover:border-tertiary'
                      }`}
                    >
                      <span className="font-mono text-mono-sm md:text-mono-md tabular-nums whitespace-nowrap">
                        {variant.label}
                      </span>
                      <span
                        className={`font-mono text-mono-sm tabular-nums ${
                          isSelected ? '' : 'text-on-surface-variant'
                        }`}
                      >
                        {variant.sublabel ?? `$${variant.price}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terpene & Effects (Desktop) */}
            <div className="hidden md:flex flex-wrap gap-2">
              {product.effects.map((effect) => (
                <span
                  key={effect}
                  className="font-label text-label-md bg-surface-container-high text-on-surface border border-outline rounded-full px-3 py-1"
                >
                  {effect}
                </span>
              ))}
            </div>

            {/* Desktop Primary Add CTA */}
            <div className="hidden md:flex pt-2 flex-col gap-3">
              <button
                type="button"
                onClick={() => onAddToBag(product, activeVariant.id)}
                className="w-full inline-flex items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-4 sm:px-6 py-4 font-label text-label-md sm:text-label-lg uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:bg-on-tertiary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  add_shopping_cart
                </span>
                <span className="tabular-nums">Add {readoutLabel.replace(' — ', ' to Bag — ')}</span>
              </button>
              <span className="font-mono text-mono-sm text-on-surface-variant text-center">
                COA Lab Verified • Ships Discreetly Same Day
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom Add CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t-2 border-outline p-4">
        <button
          type="button"
          onClick={() => onAddToBag(product, activeVariant.id)}
          className="w-full inline-flex items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-4 py-3.5 font-label text-label-lg uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add_shopping_cart
          </span>
          <span className="tabular-nums">Add {readoutLabel.replace(' — ', ' to Bag — ')}</span>
        </button>
      </div>
    </>
  );
}
