"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Home page hero. The section is taller than the screen and its content stays
// pinned while you scroll through it: the video grows from its rounded frame
// to fill the whole viewport, the copy fades aside and the headline swells
// over the footage. Visitors who prefer reduced motion get a still hero.
export function ScrollHero({
  video,
  poster,
  children,
  headline,
}: {
  video: string;
  poster?: string;
  children: ReactNode;
  headline: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLVideoElement>(null);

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
        for (const k of ["--ft", "--fr", "--fb", "--fl"]) s.style.setProperty(k, "0px");
        return;
      }
      const r = s.getBoundingClientRect();
      const vh = window.innerHeight;
      const vw = document.documentElement.clientWidth;
      const travel = Math.max(1, r.height - vh);
      // Grow over the first 60% of the runway, then hold full screen.
      const e = easeInOut(clamp(-r.top / travel / 0.6));
      const box = sl.getBoundingClientRect();
      s.style.setProperty("--e", e.toFixed(4));
      s.style.setProperty("--ft", `${(-e * box.top).toFixed(1)}px`);
      s.style.setProperty("--fl", `${(-e * box.left).toFixed(1)}px`);
      s.style.setProperty("--fr", `${(-e * (vw - box.right)).toFixed(1)}px`);
      s.style.setProperty("--fb", `${(-e * (vh - box.bottom)).toFixed(1)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const playback = () => {
      const v = media.current;
      if (!v) return;
      if (reduce.matches) v.pause();
      else v.play().catch(() => {});
    };

    update();
    playback();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    reduce.addEventListener("change", playback);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
      reduce.removeEventListener("change", playback);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    // Pulled up under the sticky header (~7rem) so the pinned view starts at
    // the very top of the page and the frame is fully visible on load.
    <section ref={section} className="scroll-hero relative -mt-28 h-[260svh] bg-sage motion-reduce:h-auto">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 pb-6 pt-32 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-10">
          <div className="scroll-hero-copy text-center lg:text-left">{children}</div>

          <div
            ref={slot}
            className="relative mx-auto aspect-[4/3] max-h-[30svh] w-full max-w-xl lg:aspect-[5/6] lg:max-h-[68svh]"
          >
            <div className="scroll-hero-frame absolute z-10 overflow-hidden bg-nero shadow-2xl shadow-nero/20">
              <video
                ref={media}
                src={video}
                poster={poster || undefined}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                className="scroll-hero-video h-full w-full object-cover"
              />
              <div aria-hidden className="scroll-hero-scrim absolute inset-0 bg-nero" />
              <div aria-hidden className="absolute inset-0 grid place-items-center px-6">
                <div className="scroll-hero-headline text-center text-ivory">{headline}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
