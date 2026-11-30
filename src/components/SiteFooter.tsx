import Link from "next/link";
import type { ReactNode } from "react";
import { categories, shop, type Category } from "@/lib/shop";
import { BackToTop } from "./BackToTop";
import { CookieSettingsLink } from "./consent/CookieSettingsLink";

// Static so pages can be fully prerendered; bump when the year rolls over.
const YEAR = 2026;
const WORDMARK = "Sana";

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="footer-link">
        {children}
      </Link>
    </li>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function SiteFooter() {
  const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID);
  return (
    <footer className="relative mt-auto overflow-hidden bg-nero text-ivory/60">
      {/* Soft bronze glow behind the top edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-56 left-1/2 h-96 w-[70rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-8 lg:pt-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent">Enquiries</p>
            <a
              href={`mailto:${shop.email}`}
              className="group mt-6 flex w-fit items-center gap-3 font-display text-[clamp(1.75rem,4.2vw,2.75rem)] font-light leading-tight text-ivory"
            >
              <span className="footer-big">{shop.email}</span>
              <Arrow className="size-6 shrink-0 text-accent transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <a
              href={`tel:+${shop.whatsapp}`}
              className="group mt-3 flex w-fit items-center gap-3 font-display text-[clamp(1.4rem,3vw,2rem)] font-light text-ivory/80 transition-colors hover:text-ivory"
            >
              <span className="footer-big">{shop.phoneDisplay}</span>
              <Arrow className="size-5 shrink-0 text-accent transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid gap-12 text-sm sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow text-accent">Collection</p>
              <ul className="mt-6 space-y-3.5">
                {(Object.keys(categories) as Category[]).map((c) => (
                  <FooterLink key={c} href={`/collections/${categories[c].slug}`}>
                    {categories[c].label}
                  </FooterLink>
                ))}
                <FooterLink href="/journal">The Journal</FooterLink>
                <FooterLink href="/trade">Trade & Hospitality</FooterLink>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-accent">Client Care</p>
              <ul className="mt-6 space-y-3.5">
                <FooterLink href="/why-pfas-free">The Ceramic Difference</FooterLink>
                <FooterLink href="/faq">FAQ</FooterLink>
                <FooterLink href="/delivery">Delivery & Returns</FooterLink>
                <FooterLink href="/contact">Contact</FooterLink>
                <FooterLink href="/privacy">Privacy Policy</FooterLink>
                {analytics && (
                  <li>
                    <CookieSettingsLink className="footer-link" />
                  </li>
                )}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-accent">Company</p>
              <p className="mt-6 leading-7">
                <span className="block text-ivory/85">{shop.legalName}</span>
                {shop.registeredAddress.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
                <span className="block">VAT {shop.vatNumber}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Oversized wordmark; letters lift one after another on hover. */}
        <div className="group/mark mt-24 border-t border-ivory/10 pt-10 text-center sm:pt-14">
          <p
            aria-label={WORDMARK}
            className="flex select-none justify-center font-display text-[clamp(6rem,27vw,23rem)] font-light uppercase leading-[0.78] tracking-[0.04em]"
          >
            {WORDMARK.split("").map((ch, i) => (
              <span
                key={i}
                aria-hidden
                style={{ transitionDelay: `${i * 70}ms` }}
                className="wordmark-letter inline-block transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/mark:-translate-y-[0.06em]"
              >
                {ch}
              </span>
            ))}
          </p>
          <p className="mt-6 font-display text-xl italic text-ivory/80 sm:text-2xl">{shop.tagline}</p>
        </div>

        <div className="mt-16 grid grid-cols-1 items-center gap-6 border-t border-ivory/10 py-8 text-center text-[10px] uppercase tracking-[0.25em] text-ivory/40 sm:grid-cols-[1fr_auto_1fr] sm:text-left">
          <span>© {YEAR} {shop.legalName} · Malta · VAT {shop.vatNumber}</span>
          <BackToTop />
          <span className="sm:text-right">Designed in Germany · Prices include VAT</span>
        </div>
      </div>
    </footer>
  );
}
