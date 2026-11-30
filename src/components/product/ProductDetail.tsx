"use client";

import { useState } from "react";
import { AddToBag } from "@/components/cart/AddToBag";
import { ProductArt } from "@/components/ProductArt";
import { formatPrice, type Product, type ProductVariant } from "@/lib/shop";
import { FeatureIcons } from "./FeatureIcons";
import { ProductGallery } from "./ProductGallery";
import { Stars } from "./Stars";

// The top of a product page: image, title, price, size/colour choice and
// add to bag. Selecting options swaps the price, stock state and photo.
// Server-rendered content is passed in through the slots.
export function ProductDetail({
  product,
  breadcrumb,
  info,
  secondary,
  after,
}: {
  product: Product;
  breadcrumb: React.ReactNode;
  info: React.ReactNode;
  secondary: React.ReactNode;
  after: React.ReactNode;
}) {
  const firstChoice = product.variants.find((v) => v.available) ?? product.variants[0];
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(firstChoice?.selectedOptions.map((o) => [o.name, o.value]) ?? []),
  );

  const matches = (v: ProductVariant, choice: Record<string, string>) =>
    v.selectedOptions.every((o) => choice[o.name] === o.value);
  const variant = product.variants.find((v) => matches(v, selected));
  // Photos: the product's gallery, with the selected variant's photo first in view.
  const images = product.images.length ? product.images : product.image ? [product.image] : [];
  const variantImage = variant?.image?.url;
  const imageIndex = variantImage ? images.findIndex((i) => i.url === variantImage) : 0;
  const price = variant?.price ?? product.price;
  const isShop = product.variants.length > 0;

  // Whether picking `value` (keeping the other choices) leads to something in stock.
  const inStock = (name: string, value: string) =>
    product.variants.some((v) => v.available && matches(v, { ...selected, [name]: value }));

  return (
    <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
      <div className="flex items-center justify-center overflow-hidden bg-sage px-6 py-12 sm:px-10 lg:sticky lg:top-36 lg:h-[calc(100vh-9rem)] lg:self-start">
        <div className="animate-scale-in flex h-full w-full max-w-xl items-center [--delay:100ms]">
          <ProductGallery
            key={variantImage ?? "default"}
            images={images}
            initialIndex={imageIndex}
            transitionName={`product-${product.slug}`}
            fallback={
              <div className="animate-float">
                <ProductArt art={product.art} steam={product.category !== "cups"} className="w-full" />
              </div>
            }
          />
        </div>
      </div>

      <div className="px-4 py-14 sm:px-12 lg:py-20">
        {breadcrumb}

        <div className="animate-rise mt-12 flex flex-wrap items-center gap-4">
          {product.badge && (
            <span className="eyebrow rounded-full bg-nero px-3.5 py-1.5 text-[10px] text-ivory">{product.badge}</span>
          )}
          <p className="eyebrow text-accent">{product.brand} · Designed in Germany</p>
        </div>
        <h1 className="animate-rise mt-4 [--delay:120ms] font-display text-5xl font-light leading-tight">
          {product.name}
        </h1>
        <p className="mt-2 text-sm text-muted">{product.short}</p>
        {product.rating && (
          <a href="#reviews" className="mt-4 flex items-center gap-3 text-sm text-muted hover:text-nero">
            <Stars value={product.rating.value} />
            {product.rating.value.toFixed(1)} · {product.rating.count} review{product.rating.count === 1 ? "" : "s"}
          </a>
        )}
        <p className="mt-8 text-xl tracking-wide">{formatPrice(price)}</p>
        <p className="mt-1 text-xs text-muted">Price includes VAT</p>

        <div className="mt-8">
          <FeatureIcons product={product} />
        </div>

        <div className="my-10 h-px bg-linen" />

        {info}

        {product.options.map((option) => (
          <fieldset key={option.name} className="mt-10">
            <legend className="eyebrow">
              {option.name}
              <span className="ml-3 normal-case tracking-normal text-muted">{selected[option.name]}</span>
            </legend>
            <div className="mt-4 flex flex-wrap gap-3">
              {option.values.map((value) => {
                const active = selected[option.name] === value.name;
                const available = inStock(option.name, value.name);
                return value.swatch ? (
                  <button
                    key={value.name}
                    type="button"
                    title={value.name}
                    aria-label={value.name}
                    aria-pressed={active}
                    onClick={() => setSelected((s) => ({ ...s, [option.name]: value.name }))}
                    className={`relative h-10 w-10 rounded-full border-2 p-0.5 transition ${active ? "border-nero" : "border-transparent hover:border-linen"} ${available ? "" : "opacity-40"}`}
                  >
                    <span className="block h-full w-full rounded-full border border-nero/10" style={{ background: value.swatch }} />
                  </button>
                ) : (
                  <button
                    key={value.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelected((s) => ({ ...s, [option.name]: value.name }))}
                    className={`min-w-16 border px-5 py-3 text-sm transition-colors ${active ? "border-nero bg-nero text-ivory" : "border-linen hover:border-nero"} ${available ? "" : "text-muted line-through"}`}
                  >
                    {value.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}

        {isShop ? (
          <div className="mt-12 space-y-3">
            <AddToBag variantId={variant?.id} available={Boolean(variant?.available)} />
            {secondary}
          </div>
        ) : (
          secondary
        )}

        {after}
      </div>
    </div>
  );
}
