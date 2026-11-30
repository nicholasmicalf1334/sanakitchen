"use client";

import { useEffect, useRef } from "react";

// Home page hero video in an arched frame. The muted loop pauses for visitors
// who prefer reduced motion, leaving the poster image.
export function HeroMedia({ video, poster }: { video: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const el = ref.current;
      if (!el) return;
      if (media.matches) el.pause();
      else el.play().catch(() => {});
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <div className="animate-scale-in relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-full bg-ivory shadow-2xl shadow-nero/10 [--delay:200ms]">
      <video
        ref={ref}
        src={video}
        poster={poster || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
