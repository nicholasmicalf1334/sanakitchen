"use client";

import { useCart } from "./CartProvider";

export function BagButton({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const { enabled, cart, setOpen } = useCart();
  if (!enabled) return null;
  const count = cart?.totalQuantity ?? 0;
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Bag (${count})`}
      className={`group/bag items-center gap-2.5 ${compact ? "-mr-2.5 grid size-11 place-items-center rounded-full transition-colors hover:bg-sage/60" : "inline-flex"} ${className}`}
    >
      <span className="relative block">
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-[22px] transition-transform duration-500 group-hover/bag:-translate-y-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
        >
          <path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z" />
          <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
        </svg>
        {count > 0 && (
          <span
            key={count}
            className="animate-pop absolute -right-1.5 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[9px] font-medium leading-none text-ivory"
          >
            {count}
          </span>
        )}
      </span>
      {!compact && (
        <span aria-hidden className="nav-link eyebrow">
          Bag
        </span>
      )}
    </button>
  );
}
