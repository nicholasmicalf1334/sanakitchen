"use client";

import { useEffect, useRef } from "react";

// Hexagon line pattern filling its parent, with an ember glow that follows
// the pointer: the hex lines near the cursor light up orange.
export function HexBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      el.dataset.glow = "on";
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const leave = () => {
      el.dataset.glow = "off";
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden data-glow="off" className="hex-backdrop pointer-events-none absolute inset-0">
      <div className="hex-lines absolute inset-0" />
      <div className="hex-haze absolute inset-0" />
      <div className="hex-lit absolute inset-0" />
    </div>
  );
}
