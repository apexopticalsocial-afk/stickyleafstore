export type PageView = 'home' | 'catalog' | 'product' | 'checkout';

export type ProductCategory = 'flower' | 'gummies' | 'cbd' | 'merch' | 'gear';

export type CatalogFilter = 'all' | ProductCategory | 'merch-gear';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  sublabel?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
  accent?: boolean;
}

export interface Product {
  id: string;
  name: string;
  mobileName?: string;
  category: ProductCategory;
  badgeLabel: string;
  badgeStyle: 'primary' | 'secondary' | 'tertiary' | 'surface';
  tierTag: string;
  potencyLine: string;
  potencyColor: 'tertiary' | 'secondary' | 'muted';
  mobileSpecLine: string;
  shortDescription: string;
  fullDescription: string;
  priceDisplay: string;
  imageUrl: string;
  imageAlt: string;
  hasGramPicker: boolean;
  variantLabel: string;
  variants: ProductVariant[];
  defaultVariantId: string;
  specs: [ProductSpec, ProductSpec, ProductSpec];
  effects: string[];
  featured?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  variantLabel: string;
  subtitle: string;
  subtitleColor: 'tertiary' | 'secondary' | 'muted';
  unitPrice: number;
  quantity: number;
  imageUrl: string;
  imageAlt: string;
}

export type PaymentMethod = 'Debit' | 'Cashless ATM' | 'Cash at Drop-Off';

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  placedAt: string;
}
