"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Where the floating labels sit at full screen, clear of the bottom-left copy.
const CHIP_SPOTS = ["left-[7%] top-[24%]", "right-[7%] top-[20%]", "right-[11%] top-[60%]"];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Seconds of overlap when the footage loops: the next pass fades in over the
// end of the current one, so there is no visible cut or decoder stall.
const LOOP_FADE = 0.6;

// Home page hero. The section is taller than the screen and its content stays
// pinned while you scroll through it: the video grows from its frame to fill
// the whole viewport, the copy fades aside and the headline swells in the
// bottom-left corner. Visitors who prefer reduced motion get a still hero.
export function ScrollHero({
  video,
  poster,
  children,
  overlay,
  chips = [],
}: {
  video: string;
  poster?: string;
  children: ReactNode;
  // Shown bottom-left once the video fills the screen. Mark pieces with
  // `hero-reveal` (and `--i` for order) to have them rise in one by one.
  overlay: ReactNode;
  // Short labels that float around the pan at full screen.
  chips?: string[];
}) {
  const section = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const over = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLVideoElement>(null);
  const second = useRef<HTMLVideoElement>(null);

  // Scroll-driven expansion.
  useEffect(() => {
    const s = section.current;
    const sl = slot.current;
    if (!s || !sl) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        s.style.setProperty("--e", "0");
        s.style.setProperty("--h", "0");
        for (const k of ["--ft", "--fr", "--fb", "--fl"]) s.style.setProperty(k, "0px");
        if (over.current) over.current.inert = true;
        return;
      }
      const r = s.getBoundingClientRect();
      const vh = window.innerHeight;
      const vw = document.documentElement.clientWidth;
      const travel = Math.max(1, r.height - vh);
      const p = -r.top / travel;
      // Grow over the first 60% of the runway, then hold full screen while
      // the footage drifts slowly closer (--h).
      const e = easeInOut(clamp(p / 0.6));
      const h = clamp((p - 0.6) / 0.4);
      const box = sl.getBoundingClientRect();
      s.style.setProperty("--e", e.toFixed(4));
      s.style.setProperty("--h", h.toFixed(4));
      // The overlay's links only become reachable once it is on screen.
      if (over.current) over.current.inert = e < 0.85;
      s.style.setProperty("--ft", `${(-e * box.top).toFixed(1)}px`);
      s.style.setProperty("--fl", `${(-e * box.left).toFixed(1)}px`);
      s.style.setProperty("--fr", `${(-e * (vw - box.right)).toFixed(1)}px`);
      s.style.setProperty("--fb", `${(-e * (vh - box.bottom)).toFixed(1)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Seamless loop: two copies of the footage take turns. Shortly before the
  // playing copy ends, the other restarts on top and fades in over it.
  useEffect(() => {
    const a = first.current;
    const b = second.current;
    if (!a || !b) return;
    const vids = [a, b];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = 0;
    let fading = false;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const tick = () => {
      const cur = vids[active];
      if (!fading && cur.duration && cur.currentTime >= cur.duration - LOOP_FADE) {
        fading = true;
        const next = vids[1 - active];
        next.currentTime = 0;
        next.play().catch(() => {});
        next.style.zIndex = "2";
        cur.style.zIndex = "1";
        next.style.opacity = "1";
        timer = setTimeout(() => {
          cur.pause();
          cur.style.opacity = "0";
          active = 1 - active;
          fading = false;
        }, LOOP_FADE * 1000 + 60);
      }
      raf = requestAnimationFrame(tick);
    };

    const apply = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) {
        vids.forEach((v) => v.pause());
        return;
      }
      vids[active].play().catch(() => {});
      raf = requestAnimationFrame(tick);
    };

    apply();
    reduce.addEventListener("change", apply);
    return () => {
      reduce.removeEventListener("change", apply);
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  const videoProps = {
    src: video,
    muted: true,
    playsInline: true,
    preload: "auto" as const,
    "aria-hidden": true,
  };

  return (
    // Pulled up under the sticky header (~7rem) so the pinned view starts at
    // the very top of the page and the frame is fully visible on load.
    <section ref={section} className="scroll-hero relative -mt-28 h-[260svh] bg-sage motion-reduce:h-auto">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 pb-6 pt-32 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:pb-10">
          <div className="scroll-hero-copy text-center lg:text-left">{children}</div>

          {/* Same 16:9 shape as the footage, so the whole video shows. */}
          <div ref={slot} className="relative mx-auto aspect-video w-full">
            {/* Backdrop matches the footage's studio edges: #cecfcf above the
                picture, #d9d9d9 below, so letterboxing is seamless. */}
            <div className="scroll-hero-frame @container absolute z-10 overflow-hidden bg-[linear-gradient(#cecfcf_50%,#d9d9d9_50%)] shadow-2xl shadow-nero/15">
              {/* Landscape screens are close to 16:9, so the footage fills the
                  frame (trimming only a sliver). Portrait screens show it whole
                  and letterboxed, with its top and bottom edges feathered into
                  the backdrop below. */}
              <video
                ref={first}
                {...videoProps}
                autoPlay
                poster={poster || undefined}
                className="scroll-hero-media absolute inset-0 z-[1] h-full w-full object-cover opacity-100 transition-opacity duration-[600ms] ease-linear portrait:object-contain"
              />
              <video
                ref={second}
                {...videoProps}
                className="scroll-hero-media absolute inset-0 z-[1] h-full w-full object-cover opacity-0 transition-opacity duration-[600ms] ease-linear portrait:object-contain"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 top-[calc(50%-28.125cqw)] z-[2] hidden h-[7cqw] bg-linear-to-b from-[#cecfcf] to-transparent portrait:block"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 top-[calc(50%+21.125cqw)] z-[2] hidden h-[7cqw] bg-linear-to-t from-[#d9d9d9] to-transparent portrait:block"
              />
              <div aria-hidden className="scroll-hero-scrim absolute inset-0 z-[3]" />
              <div aria-hidden className="scroll-hero-hex absolute inset-0 z-[3]" />

              {/* Glass labels floating around the pan (wide screens). */}
              {chips.length > 0 && (
                <div aria-hidden className="absolute inset-0 z-[4] hidden md:block">
                  {chips.map((c, i) => (
                    <span
                      key={c}
                      style={{ "--i": i + 1 } as CSSProperties}
                      className={`hero-chip absolute ${CHIP_SPOTS[i % CHIP_SPOTS.length]}`}
                    >
                      <span className="hero-chip-inner eyebrow flex items-center gap-2.5 whitespace-nowrap rounded-full border border-ivory/70 bg-ivory/55 px-4 py-2.5 text-[10px] text-nero shadow-[0_10px_30px_-12px_rgba(26,26,26,0.35)] backdrop-blur-md">
                        <span className="size-1.5 rounded-full bg-ember shadow-[0_0_10px_var(--color-ember)]" />
                        {c}
                      </span>
                    </span>
                  ))}
                </div>
              )}

              <div
                ref={over}
                inert
                className="absolute inset-0 z-[5] flex items-end justify-start p-[clamp(1.5rem,5vw,5rem)] pb-[clamp(2rem,8vh,6rem)]"
              >
                <div className="max-w-3xl text-left text-nero">{overlay}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
