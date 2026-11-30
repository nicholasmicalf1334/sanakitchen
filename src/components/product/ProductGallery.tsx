"use client";

import Image from "next/image";
import { useEffect, useRef, useState, ViewTransition } from "react";
import type { ProductImage } from "@/lib/shop";

// Product photos: hover to zoom, click for full screen, swipe on mobile.
// Without photos it shows `fallback` (the drawing). Remount with a new `key`
// to jump to a variant's photo.
export function ProductGallery({
  images,
  initialIndex = 0,
  fallback,
  transitionName,
}: {
  images: ProductImage[];
  initialIndex?: number;
  fallback: React.ReactNode;
  transitionName: string;
}) {
  const [index, setIndex] = useState(Math.max(0, initialIndex));
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, count]);

  if (count === 0) {
    return (
      <ViewTransition name={transitionName} share="morph" default="none">
        <div className="w-full">{fallback}</div>
      </ViewTransition>
    );
  }

  const current = images[index];

  return (
    <div className="flex h-full w-full flex-col">
      <ViewTransition name={transitionName} share="morph" default="none">
        <button
          type="button"
          aria-label="View full screen"
          onClick={() => setLightbox(true)}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onMouseLeave={() => setZoom(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null || count < 2) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
          className="relative flex flex-1 cursor-zoom-in items-center justify-center overflow-hidden"
        >
          <Image
            key={current.url}
            src={current.url}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={index === initialIndex}
            className="max-h-full w-auto animate-[rise_0.6s_ease-out] object-contain mix-blend-multiply transition-transform duration-300 ease-out"
            style={
              zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined
            }
          />
        </button>
      </ViewTransition>

      {count > 1 && (
        <div className="mt-6 flex justify-center gap-3" role="tablist" aria-label="Product photos">
          {images.map((img, i) => (
            <button
              key={img.url}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1} of ${count}`}
              onClick={() => setIndex(i)}
              className={`relative h-16 w-16 overflow-hidden border bg-ivory transition ${i === index ? "border-nero" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <Image src={img.url} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightbox && (
        <div
          role="dialog"
          aria-label="Product photos"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ivory/97 backdrop-blur"
          onClick={() => setLightbox(false)}
        >
          <Image
            src={current.url}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="100vw"
            className="max-h-[88vh] w-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button type="button" onClick={() => setLightbox(false)} className="eyebrow link-line absolute right-6 top-6">
            Close
          </button>
          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => (e.stopPropagation(), go(-1))}
                className="absolute left-4 top-1/2 h-12 w-12 -translate-y-1/2 font-display text-4xl font-light hover:text-accent"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => (e.stopPropagation(), go(1))}
                className="absolute right-4 top-1/2 h-12 w-12 -translate-y-1/2 font-display text-4xl font-light hover:text-accent"
              >
                ›
              </button>
              <p className="eyebrow absolute bottom-6 text-muted">
                {index + 1} / {count}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
