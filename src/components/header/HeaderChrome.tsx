"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { BagButton } from "../cart/BagButton";

type NavItem = { href: string; label: string };
type Panels = Partial<Record<string, ReactNode>>;

type Props = {
  items: NavItem[];
  panels: Panels;
  announcements: string[];
  contact: { phone: string; tel: string; email: string; whatsapp: string };
};

function isActive(pathname: string | null, href: string) {
  if (!pathname || !href.startsWith("/")) return false;
  if (href === "/shop" && pathname.startsWith("/collections")) return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}

type LinksProps = {
  items: NavItem[];
  panels: Panels;
  openKey: string | null;
  onOpen: (key: string | null) => void;
};

// Desktop links inside the bubble. A soft sage pill glides to whichever link
// is hovered and stays on it while its panel is open.
function LinksBar({ items, panels, openKey, onOpen, pathname }: LinksProps & { pathname: string | null }) {
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false, snap: true });

  const point = (e: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>, href: string) => {
    const el = e.currentTarget;
    setPill((p) => ({ left: el.offsetLeft, width: el.offsetWidth, visible: true, snap: !p.visible && !openKey }));
    onOpen(panels[href] ? href : null);
  };

  const visible = pill.visible || openKey !== null;

  return (
    <div
      className="relative flex items-center"
      onMouseLeave={() => setPill((p) => ({ ...p, visible: false }))}
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 rounded-full bg-sage/80"
        style={{
          width: pill.width,
          transform: `translateX(${pill.left}px)`,
          opacity: visible ? 1 : 0,
          transition: pill.snap
            ? "opacity 0.3s"
            : "transform 0.5s cubic-bezier(0.2,0.7,0.2,1), width 0.5s cubic-bezier(0.2,0.7,0.2,1), opacity 0.3s",
        }}
      />
      {items.map((l) => {
        const hasPanel = Boolean(panels[l.href]);
        const expanded = openKey === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            onMouseEnter={(e) => point(e, l.href)}
            onFocus={(e) => point(e, l.href)}
            onClick={() => onOpen(null)}
            aria-current={isActive(pathname, l.href) ? "page" : undefined}
            aria-expanded={hasPanel ? expanded : undefined}
            className="bubble-link eyebrow relative z-10 flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-3 lg:tracking-[0.2em] xl:px-4 xl:tracking-[0.26em]"
          >
            {l.label}
            {hasPanel && (
              <svg
                aria-hidden
                viewBox="0 0 10 6"
                className={`w-2 text-accent transition-transform duration-500 ${expanded ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <path d="m1 1 4 4 4-4" />
              </svg>
            )}
          </Link>
        );
      })}
    </div>
  );
}

// usePathname can suspend on routes with unknown params (Cache Components),
// so the active state lives in its own Suspense boundary.
function ActiveLinksBar(props: LinksProps) {
  return <LinksBar {...props} pathname={usePathname()} />;
}

// Folds the ticker away and shrinks the logo once the page scrolls. The
// bubble itself always stays on screen.
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // Hysteresis stops the bar flickering around the threshold.
      setScrolled((prev) => (prev ? y > 8 : y > 48));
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

  return scrolled;
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm.01 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.67.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export function HeaderChrome({ items, panels, announcements, contact }: Props) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  // Last panel shown, kept so the panel can fade out with its content.
  const [shownKey, setShownKey] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openPanel = (key: string | null) => {
    clearTimeout(closeTimer.current);
    setOpenKey(key);
    if (key) setShownKey(key);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenKey(null), 140);
  };

  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenKey(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openKey]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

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
  const linksProps = { items, panels, openKey, onOpen: openPanel };

  return (
    <>
      <header
        data-scrolled={scrolled || open}
        className="group/header pointer-events-none sticky top-0 z-30"
      >
        {/* Announcement ticker, folded away once the page scrolls. */}
        <div className="pointer-events-auto grid grid-rows-[1fr] bg-nero transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-data-[scrolled=true]/header:grid-rows-[0fr]">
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

        <div className="px-3 pt-3 transition-[padding] duration-500 sm:px-6 group-data-[scrolled=true]/header:pt-2.5">
          <div
            className="pointer-events-auto relative mx-auto max-w-6xl"
            onMouseEnter={() => clearTimeout(closeTimer.current)}
            onMouseLeave={scheduleClose}
          >
            <nav
              aria-label="Main"
              className="bubble grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-full border border-linen/90 bg-ivory/80 py-1.5 pl-2 pr-2 shadow-[0_14px_44px_-20px_rgba(26,26,26,0.3)] backdrop-blur-xl backdrop-saturate-150 transition-[box-shadow,background-color] duration-500 group-data-[scrolled=true]/header:bg-ivory/85 group-data-[scrolled=true]/header:shadow-[0_18px_50px_-18px_rgba(26,26,26,0.38)] lg:pl-7"
            >
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="col-start-1 row-start-1 grid size-11 place-items-center justify-self-start rounded-full transition-colors hover:bg-sage/70 lg:hidden"
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={`absolute left-0 top-0 h-px w-full bg-nero transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "translate-y-[5.5px] rotate-45" : ""}`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-nero transition-[transform,width] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "w-full -translate-y-[5.5px] -rotate-45" : "w-3"}`}
                  />
                </span>
              </button>

              <Link
                href="/"
                onClick={close}
                aria-label="Sana Kitchen – home"
                className="group/logo col-start-2 row-start-1 justify-self-center lg:col-start-1 lg:justify-self-start"
              >
                <Image
                  src="/brand/sana-logo-dark.png"
                  alt="Sana Kitchen"
                  width={1223}
                  height={553}
                  priority
                  sizes="120px"
                  className="h-12 w-auto transition-[height,transform] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/logo:-rotate-2 group-hover/logo:scale-[1.04] group-data-[scrolled=true]/header:h-10"
                />
              </Link>

              <div className="col-start-2 row-start-1 hidden lg:block">
                <Suspense fallback={<LinksBar {...linksProps} pathname={null} />}>
                  <ActiveLinksBar {...linksProps} />
                </Suspense>
              </div>

              <div className="col-start-3 row-start-1 flex items-center justify-end gap-1.5 lg:pl-4">
                <BagButton className="hidden shrink-0 rounded-full px-4 py-2.5 transition-colors hover:bg-sage/70 lg:inline-flex" />
                <BagButton compact className="lg:hidden" />
                {/* WhatsApp fills whatever room the right side of the bubble has. */}
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp"
                  className="group/wa relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-nero text-ivory transition-[background-color,color,box-shadow] duration-500 hover:bg-[#25d366] hover:text-nero hover:shadow-[0_8px_24px_-8px_rgba(37,211,102,0.8)] lg:flex lg:h-12 lg:size-auto lg:flex-1 lg:items-center lg:justify-center lg:gap-2.5 lg:px-5"
                >
                  <span className="relative grid place-items-center">
                    <WhatsAppIcon className="size-[1.15rem] text-[#25d366] transition-colors duration-500 group-hover/wa:text-nero" />
                    {/* Small "online" pulse. */}
                    <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-[#25d366] ring-2 ring-nero transition-[box-shadow] duration-500 group-hover/wa:ring-[#25d366] motion-safe:animate-pulse" />
                  </span>
                  <span className="eyebrow hidden whitespace-nowrap lg:inline">WhatsApp</span>
                </a>
              </div>
            </nav>

            {/* Hover panel, dropping out of the bubble. */}
            <div className="absolute inset-x-0 top-full hidden pt-3 lg:block" inert={!openKey}>
              <div
                data-open={Boolean(openKey)}
                onClick={(e) => (e.target as Element).closest("a") && setOpenKey(null)}
                className="origin-top rounded-[2.25rem] border border-linen/90 bg-ivory/[0.97] p-3 shadow-[0_30px_80px_-30px_rgba(26,26,26,0.4)] backdrop-blur-2xl backdrop-saturate-150 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[open=false]:pointer-events-none data-[open=false]:-translate-y-2 data-[open=false]:scale-[0.98] data-[open=false]:opacity-0"
              >
                {shownKey && (
                  <div key={shownKey} className="animate-panel">
                    {panels[shownKey]}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu. Lives outside <header>: its transform and backdrop blur
          would otherwise become the containing block for this fixed panel. */}
      <div
        id="mobile-menu"
        data-open={open}
        inert={!open}
        className="mobile-menu fixed inset-0 z-20 flex flex-col overflow-y-auto bg-ivory px-6 pb-10 pt-36 transition-[opacity,visibility] duration-500 data-[open=false]:invisible data-[open=false]:opacity-0 sm:px-10 lg:hidden"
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
