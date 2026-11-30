"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState, type CSSProperties } from "react";
import { BagButton } from "../cart/BagButton";

type NavItem = { href: string; label: string };

type Props = {
  left: NavItem[];
  right: NavItem[];
  announcements: string[];
  tagline: string;
  contact: { phone: string; tel: string; email: string };
};

function isActive(pathname: string | null, href: string) {
  if (!pathname || !href.startsWith("/")) return false;
  if (href === "/shop" && pathname.startsWith("/collections")) return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopLinks({ items, pathname }: { items: NavItem[]; pathname: string | null }) {
  return items.map((l) => {
    const active = isActive(pathname, l.href);
    return (
      <Link
        key={l.href}
        href={l.href}
        aria-current={active ? "page" : undefined}
        className="nav-link eyebrow whitespace-nowrap"
      >
        {l.label}
      </Link>
    );
  });
}

// usePathname can suspend on routes with unknown params (Cache Components),
// so the active state lives in its own Suspense boundary.
function ActiveDesktopLinks({ items }: { items: NavItem[] }) {
  return <DesktopLinks items={items} pathname={usePathname()} />;
}

function NavGroup({ items }: { items: NavItem[] }) {
  return (
    <Suspense fallback={<DesktopLinks items={items} pathname={null} />}>
      <ActiveDesktopLinks items={items} />
    </Suspense>
  );
}

// Collapses the bar once the page scrolls, and tucks the header away while
// scrolling down, bringing it back on the way up.
function useScrollState() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // Hysteresis stops the bar flickering around the threshold.
      setScrolled((prev) => (prev ? y > 8 : y > 48));
      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 320);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return { scrolled, hidden };
}

export function HeaderChrome({ left, right, announcements, tagline, contact }: Props) {
  const { scrolled, hidden } = useScrollState();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);
  const items = [...left, ...right];

  return (
    <>
      <header
        data-scrolled={scrolled || open}
        data-hidden={hidden && !open}
        className="group/header sticky top-0 z-30 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[hidden=true]:-translate-y-full"
      >
        {/* Announcement ticker, folded away once the page scrolls. */}
        <div className="grid grid-rows-[1fr] bg-nero transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-data-[scrolled=true]/header:grid-rows-[0fr]">
          <div className="overflow-hidden">
            <div className="marquee-track py-2.5 text-[10px] uppercase tracking-[0.3em] text-ivory/75">
              {/* Two identical copies so the loop is seamless. */}
              <div className="marquee">
                {[0, 1].map((copy) => (
                  <div key={copy} aria-hidden={copy === 1} className="flex shrink-0">
                    {announcements.map((a) => (
                      <span key={a} className="flex items-center whitespace-nowrap px-8">
                        {a}
                        <span className="ml-16 text-accent">✦</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-b border-transparent bg-ivory/85 backdrop-blur-xl backdrop-saturate-150 transition-[border-color,box-shadow,background-color] duration-500 group-data-[scrolled=true]/header:border-linen/80 group-data-[scrolled=true]/header:bg-ivory/90 group-data-[scrolled=true]/header:shadow-[0_12px_40px_-20px_rgba(26,26,26,0.25)]">
          <nav
            aria-label="Main"
            className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-4 transition-[padding] duration-500 sm:px-8 lg:py-5 group-data-[scrolled=true]/header:lg:py-3"
          >
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="-ml-2.5 grid size-11 place-items-center rounded-full transition-colors hover:bg-sage/60 lg:hidden"
              >
                <span className="relative block h-3 w-6">
                  <span
                    className={`absolute left-0 top-0 h-px w-full bg-nero transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "translate-y-[5.5px] rotate-45" : ""}`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-nero transition-[transform,width] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "w-full -translate-y-[5.5px] -rotate-45" : "w-4"}`}
                  />
                </span>
              </button>
              <div className="hidden items-center gap-8 lg:flex">
                <NavGroup items={left} />
              </div>
            </div>

            <Link href="/" onClick={close} className="group/logo col-start-2 text-center">
              <span className="block font-display text-[1.75rem] font-light uppercase leading-none tracking-[0.18em] transition-[letter-spacing,font-size] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/logo:tracking-[0.26em] sm:text-3xl group-data-[scrolled=true]/header:text-2xl">
                Sana
              </span>
              <span className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 group-data-[scrolled=true]/header:grid-rows-[0fr] group-data-[scrolled=true]/header:opacity-0">
                <span className="overflow-hidden">
                  <span className="mt-1.5 block font-display text-[0.95rem] font-medium italic text-nero/80 sm:text-lg">
                    {tagline}
                  </span>
                </span>
              </span>
            </Link>

            <div className="flex items-center justify-end gap-8">
              <div className="hidden items-center gap-8 lg:flex">
                <NavGroup items={right} />
              </div>
              <BagButton className="hidden lg:inline-flex" />
              <BagButton compact className="lg:hidden" />
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile menu. Lives outside <header>: its transform and backdrop blur
          would otherwise become the containing block for this fixed panel. */}
      <div
        id="mobile-menu"
        data-open={open}
        inert={!open}
        className="mobile-menu fixed inset-0 z-20 flex flex-col overflow-y-auto bg-ivory px-6 pb-10 pt-32 transition-[opacity,visibility] duration-500 data-[open=false]:invisible data-[open=false]:opacity-0 sm:px-10 lg:hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-24 size-80 rounded-full bg-sage/70 blur-3xl"
        />
        <nav aria-label="Mobile" className="relative">
          <ul>
            {items.map((l, i) => (
              <li key={l.href} className="overflow-hidden border-b border-linen">
                <Link
                  href={l.href}
                  onClick={close}
                  style={{ "--delay": `${120 + i * 60}ms` } as CSSProperties}
                  className="menu-item group flex items-center justify-between py-5 font-display text-[2.1rem] font-light leading-tight"
                >
                  {l.label}
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="size-5 shrink-0 text-accent transition-transform duration-500 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  >
                    <path d="M4 12h16m-6-6 6 6-6 6" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div
          className="menu-item relative mt-auto pt-12 text-sm"
          style={{ "--delay": `${160 + items.length * 60}ms` } as CSSProperties}
        >
          <p className="eyebrow text-accent">Enquiries</p>
          <a href={`tel:${contact.tel}`} className="link-line mt-4 block w-fit">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="link-line mt-2 block w-fit">
            {contact.email}
          </a>
        </div>
      </div>
    </>
  );
}
