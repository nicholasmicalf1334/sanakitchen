"use client";

import { createContext, useContext, useEffect, useState, useTransition } from "react";
import { addToCart, getCart, setLineQuantity } from "@/app/cart/actions";
import type { Cart } from "@/lib/shopify";
import { CartDrawer } from "./CartDrawer";

type CartContextValue = {
  enabled: boolean;
  cart: Cart | null;
  open: boolean;
  pending: boolean;
  error: string | null;
  setOpen: (open: boolean) => void;
  add: (variantId: string, quantity: number) => void;
  setQuantity: (lineId: string, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

// `enabled` is false until Shopify is connected; the bag UI then stays hidden.
export function CartProvider({ enabled, children }: { enabled: boolean; children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (enabled) getCart().then(setCart, () => setCart(null));
  }, [enabled]);

  const run = (action: () => Promise<Cart | null>, openAfter = false) =>
    startTransition(async () => {
      try {
        setError(null);
        setCart(await action());
        if (openAfter) setOpen(true);
      } catch {
        setError("Something went wrong. Please try again.");
      }
    });

  const value: CartContextValue = {
    enabled,
    cart,
    open,
    pending,
    error,
    setOpen,
    add: (variantId, quantity) => run(() => addToCart(variantId, quantity), true),
    setQuantity: (lineId, quantity) => run(() => setLineQuantity(lineId, quantity)),
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      {enabled && <CartDrawer />}
    </CartContext.Provider>
  );
}
