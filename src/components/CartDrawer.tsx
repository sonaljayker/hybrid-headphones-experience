import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import type { StudioTheme } from '../engine/three/StudioEnvironment';
import { formatUSD } from '../products/headphones/store.config';
import { useCart } from '../store/CartContext';

interface CartDrawerProps {
  studioTheme: StudioTheme;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ studioTheme }) => {
  const {
    items,
    isOpen,
    promoCode,
    promoApplied,
    subtotal,
    discountAmount,
    total,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromoCode,
  } = useCart();

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const isLight = studioTheme === 'light';

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyPromoCode(promoInput);
    setPromoFeedback(ok ? 'HELIOS10 applied (10% off)' : 'Invalid code. Try HELIOS10');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `HLS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    clearCart();
    setCheckoutStep('confirmed');
  };

  const handleClose = () => {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('bag');
    }
    closeCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="HELIOS Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
    >
      <div
        className={`flex h-full w-full max-w-md flex-col border-l shadow-2xl transition-colors ${
          isLight
            ? 'border-black/10 bg-[#f5f5f7] text-zinc-950'
            : 'border-white/10 bg-[#0b0c10] text-white'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between border-b px-6 py-4 ${
            isLight ? 'border-black/10' : 'border-white/10'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-blue-500" />
            <h2 className="text-sm font-semibold tracking-tight">HELIOS Bag</h2>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={handleClose}
            className={`rounded-full p-1.5 transition ${
              isLight ? 'hover:bg-black/10' : 'hover:bg-white/10'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkoutStep === 'confirmed' ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
                Order Confirmed (Demo)
              </p>
              <h3 className="mt-2 text-2xl font-semibold">Thank you{customerName ? `, ${customerName}` : ''}.</h3>
              <p className={`mt-2 text-sm ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                Your HELIOS demonstration order <span className="font-mono font-semibold">{orderId}</span> has been recorded.
                {customerEmail ? ` Receipt preview for ${customerEmail}.` : ''}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className={`mt-6 rounded-full px-6 py-2.5 text-xs font-semibold transition ${
                  isLight ? 'bg-zinc-900 text-white' : 'bg-white text-black'
                }`}
              >
                Continue Exploring HELIOS
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-zinc-500" />
              <h3 className="mt-3 text-base font-semibold">Your HELIOS bag is empty</h3>
              <p className={`mt-1.5 max-w-xs text-xs ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                Configure your Studio One finish in the 3D Studio or browse the HELIOS lineup below.
              </p>
            </div>
          ) : checkoutStep === 'checkout' ? (
            <form id="helios-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <button
                type="button"
                onClick={() => setCheckoutStep('bag')}
                className="text-xs font-medium text-blue-500 hover:underline"
              >
                ← Back to Bag
              </button>
              <div>
                <h3 className="text-base font-semibold">Express Demo Checkout</h3>
                <p className={`mt-1 text-xs ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                  Simulated storefront checkout—no payment is processed.
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400">Full Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Mercer"
                  className={`mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 ${
                    isLight
                      ? 'border-black/15 bg-white text-zinc-900'
                      : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400">Email Address</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="alex@helios.audio"
                  className={`mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 ${
                    isLight
                      ? 'border-black/15 bg-white text-zinc-900'
                      : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400">Shipping Address</label>
                <input
                  type="text"
                  required
                  placeholder="100 Studio Way, San Francisco, CA"
                  className={`mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 ${
                    isLight
                      ? 'border-black/15 bg-white text-zinc-900'
                      : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className={`rounded-2xl border p-4 ${
                    isLight ? 'border-black/10 bg-white' : 'border-white/10 bg-white/5'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold">{item.name}</h4>
                      <p className={`mt-0.5 text-xs ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                        {item.subtitle}
                      </p>
                      {item.engraving && (
                        <p className="mt-1 text-[11px] text-blue-500">
                          Engraving: &ldquo;{item.engraving}&rdquo;
                        </p>
                      )}
                      {item.carePlus && (
                        <p className="mt-0.5 text-[11px] text-emerald-500">
                          + HELIOSCare+ 2-Year Protection
                        </p>
                      )}
                    </div>
                    <span className="text-sm font-semibold">
                      {formatUSD(item.unitPrice * item.quantity)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Decrease quantity for ${item.name}`}
                        onClick={() => updateQuantity(item.key, -1)}
                        className={`rounded-full border p-1 transition ${
                          isLight
                            ? 'border-black/15 hover:bg-black/5'
                            : 'border-white/15 hover:bg-white/10'
                        }`}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity for ${item.name}`}
                        onClick={() => updateQuantity(item.key, 1)}
                        className={`rounded-full border p-1 transition ${
                          isLight
                            ? 'border-black/15 hover:bg-black/5'
                            : 'border-white/15 hover:bg-white/10'
                        }`}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeItem(item.key)}
                      className="text-zinc-400 transition hover:text-rose-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <label className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                  <Tag className="h-3 w-3" />
                  Promo Code (Try HELIOS10)
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="HELIOS10"
                    className={`flex-1 rounded-xl border px-3 py-2 text-xs outline-none focus:border-blue-500 ${
                      isLight
                        ? 'border-black/15 bg-white text-zinc-900'
                        : 'border-white/15 bg-white/5 text-white'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                      isLight
                        ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={`mt-1 text-[11px] ${
                      promoApplied ? 'text-emerald-500' : 'text-amber-500'
                    }`}
                  >
                    {promoFeedback}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div
            className={`border-t px-6 py-4 ${
              isLight ? 'border-black/10 bg-white/70' : 'border-white/10 bg-black/40'
            }`}
          >
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span>{formatUSD(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Express Shipping</span>
                <span className="text-emerald-500">Free</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-500">
                  <span>Promo (HELIOS10)</span>
                  <span>-{formatUSD(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-semibold">
                <span>Total</span>
                <span>{formatUSD(total)}</span>
              </div>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('checkout')}
                className={`mt-4 w-full rounded-full py-3 text-xs font-semibold transition ${
                  isLight
                    ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                    : 'bg-white text-black hover:bg-zinc-200'
                }`}
              >
                Proceed to Checkout · {formatUSD(total)}
              </button>
            ) : (
              <button
                type="submit"
                form="helios-checkout-form"
                className="mt-4 w-full rounded-full bg-blue-600 py-3 text-xs font-semibold text-white transition hover:bg-blue-500"
              >
                Place Demo Order · {formatUSD(total)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
