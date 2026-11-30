import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { formatPrice, type Product } from "@/lib/shop";
import { Stars } from "./product/Stars";
import { ProductVisual } from "./ProductVisual";

// `delay` (ms) staggers the scroll-in animation when cards sit in a row.
export function ProductCard({ product, delay = 0 }: { product: Product; delay?: number }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      data-reveal
      style={{ "--delay": `${delay}ms` } as CSSProperties}
      className="group block"
    >
      <div className="relative flex aspect-4/5 items-center justify-center overflow-hidden bg-sage px-8 transition-colors duration-500 group-hover:bg-sage-deep">
        <ViewTransition name={`product-${product.slug}`} share="morph" default="none">
          <div className="w-full transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.06]">
            <ProductVisual product={product} />
          </div>
        </ViewTransition>
        {/* Second photo (lifestyle) fades in on hover. */}
        {product.images[1] && (
          <Image
            src={product.images[1].url}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}
        {product.badge && (
          <span className="eyebrow absolute left-4 top-4 z-10 rounded-full bg-ivory px-3.5 py-1.5 text-[10px] text-nero shadow-sm">
            {product.badge}
          </span>
        )}
        <span className="eyebrow absolute inset-x-0 bottom-0 translate-y-full bg-nero py-4 text-center text-ivory transition-transform duration-500 ease-out group-hover:translate-y-0">
          Discover
        </span>
      </div>
      <div className="mt-5 text-center">
        <p className="eyebrow text-muted">{product.brand}</p>
        <h3 className="mt-2 font-display text-2xl font-light">{product.name}</h3>
        <p className="mt-1 text-xs text-muted">{product.short}</p>
        {product.rating && (
          <p className="mt-2 flex items-center justify-center gap-2 text-xs text-muted">
            <Stars value={product.rating.value} /> ({product.rating.count})
          </p>
        )}
        <p className="mt-3 text-sm tracking-wide">
          {!product.available
            ? "Sold Out"
            : new Set(product.variants.map((v) => v.price)).size > 1
              ? `From ${formatPrice(Math.min(...product.variants.map((v) => v.price)))}`
              : formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
