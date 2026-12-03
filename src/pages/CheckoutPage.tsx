import { useState } from 'react';
import { CartItem, OrderReceipt, PaymentMethod } from '../types';
import { SmartImage } from '../components/SmartImage';

interface CheckoutPageProps {
  items: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (receipt: OrderReceipt) => void;
  onKeepShopping: () => void;
  onBackHome: () => void;
}

const PAYMENT_OPTIONS: PaymentMethod[] = ['Debit', 'Cashless ATM', 'Cash at Drop-Off'];

export function CheckoutPage({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onKeepShopping,
  onBackHome,
}: CheckoutPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Debit');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderReceipt | null>(null);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 10;
  const tax = Number((subtotal * 0.12).toFixed(2));
  const total = Number((subtotal + shipping + tax).toFixed(2));

  const handleLockInOrder = () => {
    if (items.length === 0) {
      setFormError('Your stash bag is empty. Add at least one item before locking in an order.');
      return;
    }
    if (!fullName.trim()) {
      setFormError('Enter your full legal name matching your 21+ ID.');
      return;
    }
    if (!address.trim()) {
      setFormError('Enter a valid street delivery address.');
      return;
    }

    setFormError(null);
    const orderNum = `SL-${Math.floor(4100 + Math.random() * 5800)}`;
    const receipt: OrderReceipt = {
      orderNumber: orderNum,
      customerName: fullName.trim(),
      phone: phone.trim() || '(323) 555-0194',
      address: address.trim(),
      paymentMethod,
      items: items.map((i) => ({ ...i })),
      subtotal,
      shipping,
      tax,
      total,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConfirmedOrder(receipt);
    onPlaceOrder(receipt);
  };

  if (confirmedOrder) {
    return (
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-gutter-lg py-8 md:py-12">
        <section className="bg-surface-container-low border-2 border-tertiary rounded-md p-6 md:p-8 flex flex-col gap-6 shadow-[6px_6px_0px_0px_#000000]">
          <div className="flex flex-col gap-2 border-b-2 border-outline-variant pb-5">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-mono-sm bg-tertiary text-on-tertiary px-3 py-1 rounded-full uppercase">
                Order #{confirmedOrder.orderNumber} Confirmed
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {confirmedOrder.placedAt}
              </span>
            </div>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase mt-2">
              Drop Locked In
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Dispatching from StickyLeaf Westside Hub. Estimated courier arrival in 35–45 mins. Keep your 21+ photo ID ready at drop-off.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container p-4 rounded border border-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Recipient
              </span>
              <span className="font-title text-title-md text-on-surface">
                {confirmedOrder.customerName}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {confirmedOrder.phone}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Drop-Off Address &amp; Payment
              </span>
              <span className="font-body text-body-md text-on-surface">
                {confirmedOrder.address}
              </span>
              <span className="font-mono text-mono-sm text-tertiary">
                {confirmedOrder.paymentMethod}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {confirmedOrder.items.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-2 border-b border-outline-variant font-mono text-mono-md"
              >
                <span className="text-on-surface">
                  {item.quantity}x {item.name} ({item.variantLabel})
                </span>
                <span className="text-on-surface tabular-nums">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2">
              <span className="font-headline text-headline-sm text-on-surface uppercase">
                Total Paid / Due
              </span>
              <span className="font-mono text-headline-md text-tertiary tabular-nums">
                ${confirmedOrder.total.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onKeepShopping}
              className="flex-1 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-6 py-3.5 font-label text-label-lg uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:bg-on-tertiary-container transition-colors cursor-pointer"
            >
              Shop More Drops
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="flex-1 bg-surface-container-high text-on-surface border-2 border-outline rounded px-6 py-3.5 font-label text-label-lg uppercase tracking-wider hover:border-tertiary hover:text-tertiary transition-colors cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-gutter-lg py-5 md:py-10 pb-24 md:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left: Stash Bag + Delivery Form */}
          <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
            {/* Bag Items */}
            <section className="flex flex-col gap-3 md:gap-4">
              <h1 className="font-headline text-headline-md md:text-headline-lg text-on-surface uppercase">
                <span className="md:hidden">Your Stash ({totalCount})</span>
                <span className="hidden md:inline">
                  Your Stash ({totalCount} {totalCount === 1 ? 'Item' : 'Items'})
                </span>
              </h1>

              {items.length === 0 ? (
                <div className="bg-surface-container-low border-2 border-outline rounded-md p-6 flex flex-col items-start gap-4">
                  <p className="font-body text-body-md text-on-surface-variant">
                    Your stash bag is empty. Pick flower by the gram or add a street drop to start your order.
                  </p>
                  <button
                    type="button"
                    onClick={onKeepShopping}
                    className="bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-5 py-2.5 font-label text-label-md uppercase tracking-wider cursor-pointer"
                  >
                    Browse Full Menu
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {items.map((item) => {
                    const subtitleColorClass =
                      item.subtitleColor === 'tertiary'
                        ? 'text-tertiary'
                        : item.subtitleColor === 'secondary'
                          ? 'text-secondary-container'
                          : 'text-on-surface-variant';

                    return (
                      <div
                        key={item.key}
                        className="bg-surface-container-low border-2 border-outline rounded md:rounded-md p-3 md:p-4 flex items-center justify-between gap-3 md:gap-4"
                      >
                        <div className="flex items-center gap-3 md:gap-4 min-w-0">
                          <div className="w-12 h-12 md:w-16 md:h-16 rounded border border-outline-variant overflow-hidden shrink-0 bg-surface-container-lowest">
                            <SmartImage
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              fallbackLabel={item.name}
                            />
                          </div>
                          <div className="min-w-0">
                            <h2 className="font-title text-title-md text-on-surface truncate">
                              {item.name} — {item.variantLabel}
                            </h2>
                            <p className={`font-mono text-mono-sm tabular-nums ${subtitleColorClass}`}>
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 md:gap-3 shrink-0">
                          <div className="inline-flex items-center bg-surface-container-high border border-outline rounded">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-tertiary cursor-pointer"
                            >
                              -
                            </button>
                            <span className="px-2 font-mono text-mono-sm tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-tertiary cursor-pointer"
                            >
                              +
                            </button>
                          </div>

                          <span className="font-mono text-mono-md text-on-surface tabular-nums min-w-[64px] text-right">
                            ${(item.unitPrice * item.quantity).toFixed(2)}
                          </span>

                          <button
                            type="button"
                            aria-label={`Remove ${item.name} from bag`}
                            onClick={() => onRemoveItem(item.key)}
                            className="hidden sm:inline-flex items-center justify-center w-7 h-7 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                              close
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Delivery Details */}
            <section className="bg-surface-container-low border-2 border-outline rounded md:rounded-md p-4 md:p-6 flex flex-col gap-3 md:gap-5">
              <h2 className="font-headline text-headline-sm text-on-surface uppercase">
                Drop-Off Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                <label className="flex flex-col gap-1 md:gap-1.5">
                  <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                    Full Name (Matches ID)
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Devon Carter"
                    className="w-full bg-surface-container-lowest text-on-surface placeholder-outline border-2 border-outline rounded px-3 md:px-4 py-2 md:py-2.5 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-tertiary"
                  />
                </label>

                <label className="flex flex-col gap-1 md:gap-1.5">
                  <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                    Mobile Phone
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(323) 555-0194"
                    className="w-full bg-surface-container-lowest text-on-surface placeholder-outline border-2 border-outline rounded px-3 md:px-4 py-2 md:py-2.5 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-tertiary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1 md:gap-1.5">
                <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                  <span className="md:hidden">Delivery Address</span>
                  <span className="hidden md:inline">Delivery Street Address</span>
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="420 Melrose Ave, Apt 4B, Los Angeles, CA 90046"
                  className="w-full bg-surface-container-lowest text-on-surface placeholder-outline border-2 border-outline rounded px-3 md:px-4 py-2 md:py-2.5 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-tertiary"
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                  Payment Method
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PAYMENT_OPTIONS.map((method) => {
                    const selected = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setPaymentMethod(method)}
                        className={`border-2 rounded px-2 py-2 font-label text-label-sm md:text-label-md uppercase transition-colors cursor-pointer ${
                          selected
                            ? 'bg-primary text-on-primary border-on-surface'
                            : 'bg-surface-container-high text-on-surface-variant border-outline hover:border-tertiary'
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="font-mono text-mono-sm text-error bg-error-container/40 border border-error rounded px-3 py-2"
                >
                  {formError}
                </p>
              )}
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-surface-container border-2 border-outline rounded md:rounded-md p-4 md:p-6 flex flex-col gap-4 md:gap-6 md:shadow-[6px_6px_0px_0px_#000000]">
            <h2 className="hidden md:block font-headline text-headline-md text-on-surface uppercase">
              Order Summary
            </h2>

            <div className="flex flex-col gap-2 md:gap-3 font-mono text-mono-md border-b border-outline-variant md:border-b-2 pb-2 md:pb-4">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Express Drop</span>
                <span className="text-tertiary tabular-nums">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">
                  <span className="md:hidden">Tax</span>
                  <span className="hidden md:inline">Excise &amp; Sales Tax</span>
                </span>
                <span className="tabular-nums">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 md:pt-0">
              <span className="font-headline text-title-lg md:text-headline-sm text-on-surface uppercase">
                Total
              </span>
              <span className="font-mono text-title-lg md:text-headline-md text-tertiary tabular-nums">
                ${total.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLockInOrder}
              className="hidden md:inline-flex w-full items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-6 py-4 font-label text-label-lg uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:bg-on-tertiary-container transition-colors duration-state-change cursor-pointer"
            >
              <span className="tabular-nums">Lock In Order — ${total.toFixed(2)}</span>
            </button>

            <p className="hidden md:block font-mono text-mono-sm text-on-surface-variant text-center">
              Pay via Debit, Cashless ATM, or Cash at Drop-Off. 21+ ID check required.
            </p>
          </aside>
        </div>
      </main>

      {/* Mobile Sticky Bottom Lock-In CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t-2 border-outline p-4">
        <button
          type="button"
          onClick={handleLockInOrder}
          className="w-full inline-flex items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-4 py-3.5 font-label text-label-lg uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] cursor-pointer"
        >
          <span className="tabular-nums">Lock In Order — ${total.toFixed(2)}</span>
        </button>
      </div>
    </>
  );
}
