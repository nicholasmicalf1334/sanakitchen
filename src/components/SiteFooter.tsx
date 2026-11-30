import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { categories, shop, type Category } from "@/lib/shop";
import { BackToTop } from "./BackToTop";
import { CookieSettingsLink } from "./consent/CookieSettingsLink";
import { HexBackdrop } from "./HexBackdrop";

// Static so pages can be fully prerendered; bump when the year rolls over.
const YEAR = 2026;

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
      <HexBackdrop />
      {/* Soft bronze glow behind the top edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-56 left-1/2 h-96 w-[70rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 sm:px-8 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Sana Kitchen – home" className="group/logo inline-block">
              <Image
                src="/brand/sana-logo-light.png"
                alt="Sana Kitchen"
                width={1223}
                height={553}
                sizes="200px"
                className="h-20 w-auto opacity-90 transition-[opacity,filter,transform] duration-500 group-hover/logo:-rotate-2 group-hover/logo:opacity-100 group-hover/logo:drop-shadow-[0_0_18px_rgba(232,134,58,0.55)]"
              />
            </Link>
            <p className="mt-4 font-display text-lg italic text-ivory/80">{shop.tagline}</p>

            <p className="eyebrow mt-8 text-accent">Enquiries</p>
            <a
              href={`mailto:${shop.email}`}
              className="group mt-3 flex w-fit items-center gap-2.5 font-display text-2xl font-light leading-tight text-ivory"
            >
              <span className="footer-big">{shop.email}</span>
              <Arrow className="size-5 shrink-0 text-accent transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <a
              href={`tel:+${shop.whatsapp}`}
              className="group mt-1.5 flex w-fit items-center gap-2.5 font-display text-xl font-light text-ivory/80 transition-colors hover:text-ivory"
            >
              <span className="footer-big">{shop.phoneDisplay}</span>
              <Arrow className="size-4 shrink-0 text-accent transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid gap-10 text-sm sm:grid-cols-3 lg:col-span-7 lg:pt-3">
            <div>
              <p className="eyebrow text-accent">Collection</p>
              <ul className="mt-5 space-y-2.5">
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
              <ul className="mt-5 space-y-2.5">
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
              <p className="mt-5 leading-7">
                <span className="block text-ivory/85">{shop.legalName}</span>
                {shop.registeredAddress.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
                <span className="block">VAT {shop.vatNumber}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-4 border-t border-ivory/10 py-5 text-center text-[10px] uppercase tracking-[0.25em] text-ivory/40 sm:grid-cols-[1fr_auto_1fr] sm:text-left">
          <span>© {YEAR} {shop.legalName} · Malta · VAT {shop.vatNumber}</span>
          <BackToTop />
          <span className="sm:text-right">Designed in Germany · Prices include VAT</span>
        </div>
      </div>
    </footer>
  );
}
