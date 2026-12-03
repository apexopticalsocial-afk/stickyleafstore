import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { getProductById, INITIAL_CART_ITEMS } from './data/products';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartItem, CatalogFilter, OrderReceipt, PageView, Product } from './types';

const CART_STORAGE_KEY = 'stickyleaf_bag_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_CART_ITEMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback to initial Stitch bag
  }
  return INITIAL_CART_ITEMS;
}

export default function App() {
  const [page, setPage] = useState<PageView>('home');
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shouldFocusSearch, setShouldFocusSearch] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string>('purple-runtz');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const selectedProduct = getProductById(selectedProductId);
  const bagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (page === 'home') {
      document.title = 'StickyLeaf — Top Shelf Dispensary & Street Drops';
    } else if (page === 'catalog') {
      document.title = 'Shop Catalog — StickyLeaf';
    } else if (page === 'product') {
      document.title = `${selectedProduct.name} — StickyLeaf`;
    } else {
      document.title = 'Cart & Checkout — StickyLeaf';
    }
  }, [page, selectedProduct.name]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateHome = useCallback(() => {
    setPage('home');
  }, []);

  const navigateCatalog = useCallback((filter: CatalogFilter = 'all', focusSearch = false) => {
    setActiveFilter(filter);
    setShouldFocusSearch(focusSearch);
    setPage('catalog');
  }, []);

  const openProduct = useCallback((productId: string) => {
    setSelectedProductId(productId);
    setPage('product');
  }, []);

  const navigateCheckout = useCallback(() => {
    setPage('checkout');
  }, []);

  const addItemToBag = useCallback((product: Product, variantId?: string) => {
    const chosenVariantId = variantId || product.defaultVariantId;
    const variant =
      product.variants.find((v) => v.id === chosenVariantId) ?? product.variants[0];
    const key = `${product.id}__${variant.id}`;

    const subtitle =
      product.category === 'flower'
        ? `${product.specs[0].value} THC • ${product.badgeLabel}`
        : `${product.specs[0].value} • ${product.tierTag}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          variantLabel: variant.label,
          subtitle,
          subtitleColor: product.potencyColor,
          unitPrice: variant.price,
          quantity: 1,
          imageUrl: product.imageUrl,
          imageAlt: product.name,
        },
      ];
    });

    setToastMessage(`Added ${product.name} (${variant.label}) to Bag`);
  }, []);

  const handleQuickAdd = useCallback(
    (product: Product) => {
      addItemToBag(product, product.defaultVariantId);
    },
    [addItemToBag],
  );

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handlePlaceOrder = useCallback((_receipt: OrderReceipt) => {
    setCartItems([]);
  }, []);

  const handleSearchFocused = useCallback(() => {
    setShouldFocusSearch(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        page={page}
        activeFilter={activeFilter}
        bagCount={bagCount}
        onNavigateHome={navigateHome}
        onNavigateCatalog={navigateCatalog}
        onNavigateCheckout={navigateCheckout}
      />

      {page === 'home' && (
        <HomePage
          onNavigateCatalog={(f) => navigateCatalog(f)}
          onOpenProduct={openProduct}
          onQuickAdd={handleQuickAdd}
        />
      )}

      {page === 'catalog' && (
        <CatalogPage
          activeFilter={activeFilter}
          searchQuery={searchQuery}
          shouldFocusSearch={shouldFocusSearch}
          onSearchFocused={handleSearchFocused}
          onChangeFilter={setActiveFilter}
          onChangeSearch={setSearchQuery}
          onOpenProduct={openProduct}
          onQuickAdd={handleQuickAdd}
        />
      )}

      {page === 'product' && (
        <ProductDetailPage
          product={selectedProduct}
          onAddToBag={addItemToBag}
        />
      )}

      {page === 'checkout' && (
        <CheckoutPage
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onPlaceOrder={handlePlaceOrder}
          onKeepShopping={() => navigateCatalog('all')}
          onBackHome={navigateHome}
        />
      )}

      {(page === 'home' || page === 'catalog' || page === 'product') && (
        <Footer onNavigateCatalog={(f) => navigateCatalog(f)} />
      )}

      <MobileBottomNav
        page={page}
        bagCount={bagCount}
        onNavigateHome={navigateHome}
        onNavigateCatalog={() => navigateCatalog('all')}
        onNavigateGrams={() => openProduct('purple-runtz')}
        onNavigateCheckout={navigateCheckout}
      />

      {/* Non-blocking Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 z-40 bg-surface-container-high text-on-surface border-2 border-tertiary rounded px-4 py-3 shadow-[4px_4px_0px_0px_#000000] flex items-center gap-3 max-w-[calc(100vw-2rem)]"
        >
          <span className="font-mono text-mono-sm text-tertiary truncate">
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              navigateCheckout();
            }}
            className="font-label text-label-md text-on-tertiary bg-tertiary px-2.5 py-1 rounded uppercase shrink-0 cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
