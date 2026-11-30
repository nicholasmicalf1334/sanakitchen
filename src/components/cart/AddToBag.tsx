"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export function AddToBag({ variantId, available }: { variantId?: string; available: boolean }) {
  const { add, pending, error } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!variantId || !available) {
    return (
      <button disabled className="btn btn-outline w-full min-w-0 cursor-not-allowed opacity-50">
        {variantId ? "Sold Out" : "Unavailable"}
      </button>
    );
  }

  return (
    <div>
      <div className="flex gap-3">
        <div className="flex items-center border border-nero">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="h-full w-11 hover:bg-sage"
          >
            −
          </button>
          <span className="w-8 text-center text-sm" aria-live="polite">{quantity}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            className="h-full w-11 hover:bg-sage"
          >
            +
          </button>
        </div>
        <button
          onClick={() => add(variantId, quantity)}
          disabled={pending}
          className="btn btn-solid min-w-0 flex-1 disabled:opacity-70"
        >
          {pending ? "Adding…" : "Add to Bag"}
        </button>
      </div>
      {error && <p className="mt-3 text-sm text-red-800">{error}</p>}
    </div>
  );
}
