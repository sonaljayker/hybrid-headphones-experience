import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { CartItem } from '../products/headphones/store.config';

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  promoCode: string;
  promoApplied: boolean;
  totalCount: number;
  subtotal: number;
  discountAmount: number;
  total: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'quantity'>, openDrawer?: boolean) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, 'quantity'>, openDrawer = true) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.key === incoming.key);
        if (existing) {
          return prev.map((i) =>
            i.key === incoming.key ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { ...incoming, quantity: 1 }];
      });
      if (openDrawer) {
        setIsOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode('');
    setPromoApplied(false);
  }, []);

  const applyPromoCode = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    setPromoCode(normalized);
    if (normalized === 'HELIOS10') {
      setPromoApplied(true);
      return true;
    }
    setPromoApplied(false);
    return false;
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const discountAmount = useMemo(
    () => (promoApplied ? Math.round(subtotal * 0.1) : 0),
    [promoApplied, subtotal]
  );

  const total = Math.max(0, subtotal - discountAmount);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      promoCode,
      promoApplied,
      totalCount,
      subtotal,
      discountAmount,
      total,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromoCode,
    }),
    [
      items,
      isOpen,
      promoCode,
      promoApplied,
      totalCount,
      subtotal,
      discountAmount,
      total,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromoCode,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
