"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ProductArt as Art } from "@/lib/shop";
import { ProductArt } from "./ProductArt";

export type LookSpot = { slug: string; x: number; y: number; name: string; price: string; art: Art };

// Lifestyle scene with product hotspots. Without a photo it composes the
// product drawings on a table at the hotspot positions.
export function ShopTheLookView({ image, alt, spots }: { image?: string; alt: string; spots: LookSpot[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-sage sm:aspect-[16/9]">
      {image ? (
        <Image src={image} alt={alt} fill sizes="100vw" className="object-cover" />
      ) : (
        <>
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-sage-deep" />
          {spots.map((s) => (
            <ProductArt
              key={s.slug}
              art={s.art}
              className="absolute w-[30%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            />
          ))}
        </>
      )}

      {spots.map((s, i) => {
        const open = active === s.slug;
        return (
          <div
            key={s.slug}
            className="absolute z-10"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            onMouseEnter={() => setActive(s.slug)}
            onMouseLeave={() => setActive(null)}
          >
            <button
              type="button"
              aria-expanded={open}
              aria-label={`${s.name}, ${s.price}`}
              onClick={() => setActive(open ? null : s.slug)}
              className="relative -ml-4 -mt-4 flex h-8 w-8 items-center justify-center"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-ivory/70" style={{ animationDelay: `${i * 400}ms` }} />
              <span className="relative h-4 w-4 rounded-full border-4 border-ivory bg-nero shadow" />
            </button>
            <div
              className={`absolute left-1/2 top-6 w-56 -translate-x-1/2 bg-ivory p-5 text-center shadow-xl transition-all duration-300 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
            >
              <p className="font-display text-xl font-light">{s.name}</p>
              <p className="mt-1 text-sm text-muted">{s.price}</p>
              <Link href={`/shop/${s.slug}`} className="eyebrow link-line mt-3 inline-block">
                View Piece
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
