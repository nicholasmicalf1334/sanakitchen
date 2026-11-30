"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { formatPrice, shop } from "@/lib/shop";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { cart, open, setOpen, setQuantity, pending, error } = useCart();
  const lines = cart?.lines ?? [];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-nero/40 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-linen px-6 py-6">
          <h2 className="font-display text-3xl font-light">Your Bag</h2>
          <button onClick={() => setOpen(false)} className="eyebrow link-line">
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-2xl font-light italic text-muted">Your bag is empty.</p>
            <Link href="/shop" onClick={() => setOpen(false)} className="btn btn-outline mt-8">
              Discover the Collection
            </Link>
          </div>
        ) : (
          <>
            <ul className={`flex-1 divide-y divide-linen overflow-y-auto px-6 ${pending ? "opacity-60" : ""}`}>
              {lines.map((line) => (
                <li key={line.id} className="flex gap-5 py-6">
                  <div className="flex h-24 w-20 shrink-0 items-center justify-center bg-sage">
                    {line.image && (
                      <Image src={line.image} alt={line.title} width={80} height={96} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link href={`/shop/${line.handle}`} onClick={() => setOpen(false)} className="font-display text-xl font-light">
                      {line.title}
                    </Link>
                    {line.variantTitle && <p className="mt-1 text-xs text-muted">{line.variantTitle}</p>}
                    <p className="mt-1 text-sm">{formatPrice(line.lineTotal)}</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-linen">
                        <button
                          aria-label="Decrease quantity"
                          disabled={pending}
                          onClick={() => setQuantity(line.id, line.quantity - 1)}
                          className="h-9 w-9 hover:bg-sage"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">{line.quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          disabled={pending}
                          onClick={() => setQuantity(line.id, line.quantity + 1)}
                          className="h-9 w-9 hover:bg-sage"
                        >
                          +
                        </button>
                      </div>
                      <button
                        disabled={pending}
                        onClick={() => setQuantity(line.id, 0)}
                        className="eyebrow link-line text-muted"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-linen bg-sage px-6 py-6">
              {error && <p className="mb-3 text-sm text-red-800">{error}</p>}
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Subtotal</span>
                <span className="text-lg">{formatPrice(cart!.subtotal)}</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">
                Prices include VAT. Delivery is calculated at checkout:
                complimentary across Malta on orders over €{shop.freeDeliveryFrom}.
              </p>
              <a href={cart!.checkoutUrl} className="btn btn-solid mt-5 w-full min-w-0">
                Proceed to Checkout
              </a>
              <p className="mt-3 text-center text-[11px] text-muted">
                Card · Apple Pay · Google Pay · Revolut Pay · Cash on delivery
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
