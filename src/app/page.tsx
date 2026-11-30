import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Faq } from "@/components/Faq";
import { ScrollHero } from "@/components/ScrollHero";
import { InstagramFeed } from "@/components/InstagramFeed";
import { ShopTheLook } from "@/components/ShopTheLook";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { ProductArt } from "@/components/ProductArt";
import { ProductCard } from "@/components/ProductCard";
import { getArticles } from "@/lib/journal";
import { getProducts } from "@/lib/products";
import { pageMeta } from "@/lib/seo";
import { categories, shop, type Category } from "@/lib/shop";

export const metadata: Metadata = pageMeta({
  title: "Ceramic Non-Stick Pots & Pans in Malta | Sana Kitchen",
  absoluteTitle: true,
  description:
    "Shop PFAS-free, Teflon-free ceramic frying pans, pots and casseroles, designed in Germany. Induction-ready and dishwasher-safe. Free delivery in Malta over €50.",
  path: "/",
});

const homeFaqs = [
  {
    q: "Where can I buy PFAS-free pans in Malta?",
    a: "Sana Kitchen is an online shop delivering PFAS-free ceramic and stainless steel pans and pots across Malta and Gozo, with complimentary delivery in Malta on orders over €50.",
  },
  {
    q: "Is ceramic cookware healthier than Teflon?",
    a: "Ceramic non-stick pans are made without PTFE (Teflon) or other PFAS, the long-lasting “forever chemicals” found in conventional non-stick coatings. Many cooks choose ceramic to avoid them.",
  },
  {
    q: "Do your pots and pans work on induction hobs?",
    a: "Yes. Every pan and pot in our collection works on induction, gas, electric and ceramic hobs, and all are dishwasher-safe.",
  },
  {
    q: "How long does delivery take in Malta and Gozo?",
    a: "Orders usually arrive within one to two working days in Malta and two to three working days in Gozo.",
  },
];

const pillars = [
  {
    n: "I",
    title: "Pure Ceramic",
    body: "A naturally smooth ceramic surface gives effortless release, made entirely without PTFE (Teflon) or PFAS.",
  },
  {
    n: "II",
    title: "German Design",
    body: "Precise proportions, five-layer steel construction and balanced handles, considered down to the last millimetre.",
  },
  {
    n: "III",
    title: "Made to Last",
    body: "Induction-ready, oven-safe and dishwasher-safe, built for years of daily use in a working kitchen.",
  },
];

const services = [
  ["Complimentary Delivery", "Across Malta on orders over €50, with delivery to Gozo available."],
  ["Secure Checkout", "Pay by card, Apple Pay, Google Pay or Revolut Pay, or choose cash on delivery."],
  ["Personal Service", "Expert advice on choosing and caring for your cookware, by phone, email or WhatsApp."],
];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default async function Home() {
  const featured = (await getProducts()).slice(0, 3);
  const latest = (await getArticles()).slice(0, 3);

  const heroCopy = (
    <>
      <h1 className="eyebrow animate-rise text-accent">PFAS-Free Ceramic Pots & Pans in Malta</h1>
      <p className="mt-6 font-display text-5xl font-light leading-[1.05] sm:text-7xl">
        <span className="line-mask">
          <span style={delay(150)}>The art of</span>
        </span>
        <span className="line-mask">
          <span style={delay(300)}>
            <em className="italic">healthier</em> cooking.
          </span>
        </span>
      </p>
      <p className="animate-rise mx-auto mt-6 max-w-md leading-7 text-muted lg:mx-0 lg:mt-8" style={delay(550)}>
        German-designed ceramic cookware, naturally non-stick without
        Teflon and entirely free from PFAS. Delivered across Malta and
        Gozo.
      </p>
      <div className="animate-rise mt-8 flex flex-wrap justify-center gap-3 lg:mt-10 lg:justify-start lg:gap-4" style={delay(700)}>
        <Link href="/shop" className="btn btn-solid">
          Discover the Collection
        </Link>
        <Link href="/why-pfas-free" className="btn btn-outline">
          Our Philosophy
        </Link>
      </div>
    </>
  );

  return (
    <>
      {shop.media.heroVideo ? (
        <ScrollHero
          video={shop.media.heroVideo}
          poster={shop.media.heroPoster}
          chips={["Designed in Germany", "Free from PTFE & PFAS", "Dishwasher-safe"]}
          overlay={
            <>
              <p
                aria-hidden
                className="hero-reveal eyebrow inline-flex items-center gap-3 rounded-full border border-ivory/70 bg-ivory/60 py-2 pl-3 pr-4 text-[10px] text-nero/80 backdrop-blur-md sm:text-[11px]"
                style={{ "--i": 0 } as CSSProperties}
              >
                <span className="h-px w-6 shrink-0 bg-ember shadow-[0_0_8px_var(--color-ember)]" />
                PFAS-Free Ceramic Pots & Pans in Malta
              </p>
              <p aria-hidden className="mt-5 font-display text-[clamp(2.75rem,6.6vw,6.75rem)] font-light leading-[0.98]">
                <span className="hero-mask">
                  <span className="hero-reveal" style={{ "--i": 1 } as CSSProperties}>
                    The art of
                  </span>
                </span>
                <span className="hero-mask">
                  <span className="hero-reveal" style={{ "--i": 2 } as CSSProperties}>
                    <em className="italic">healthier</em> cooking.
                  </span>
                </span>
              </p>
              <div className="hero-reveal mt-9 flex flex-wrap gap-3" style={{ "--i": 3 } as CSSProperties}>
                <Link href="/shop" className="btn btn-solid min-w-0 sm:min-w-[16rem]">
                  Discover the Collection
                </Link>
                <Link
                  href="/why-pfas-free"
                  className="btn btn-outline min-w-0 border-nero/30 bg-ivory/50 backdrop-blur-md sm:min-w-[16rem]"
                >
                  Our Philosophy
                </Link>
              </div>
            </>
          }
        >
          {heroCopy}
        </ScrollHero>
      ) : (
        <section className="relative overflow-hidden bg-sage">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-32">
            <div className="text-center lg:text-left">{heroCopy}</div>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="animate-scale-in absolute inset-[8%] rounded-full bg-ivory" style={delay(200)} />
              <div className="animate-rise relative" style={delay(450)}>
                <div className="animate-float">
                  <ProductArt art="honeycomb" steam className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-8">
        <p data-reveal className="eyebrow text-accent">Our Promise</p>
        <p data-reveal style={delay(120)} className="mt-8 font-display text-3xl font-light leading-snug sm:text-4xl">
          We believe the pan you cook with matters as much as the ingredients
          you put in it. Our collection brings ceramic and stainless steel
          cookware to Malta: <em>beautiful, enduring, and free from forever
          chemicals.</em>
        </p>
      </section>

      <section className="bg-sage">
        <div className="mx-auto grid max-w-7xl sm:grid-cols-3">
          {pillars.map((p, i) => (
            <div
              key={p.n}
              data-reveal
              style={delay(i * 150)}
              className={`px-8 py-20 text-center ${i > 0 ? "border-t border-nero/10 sm:border-l sm:border-t-0" : ""}`}
            >
              <p className="font-display text-xl italic text-accent">{p.n}</p>
              <h2 className="mt-4 font-display text-3xl font-light">{p.title}</h2>
              <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-8">
        <div data-reveal className="text-center">
          <p className="eyebrow text-accent">The Collection</p>
          <h2 className="mt-4 font-display text-5xl font-light">Signature Pieces</h2>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={i * 150} />
          ))}
        </div>
        <div data-reveal className="mt-16 text-center">
          <Link href="/shop" className="btn btn-outline">
            View All Pieces
          </Link>
        </div>
      </section>

      <section className="border-t border-linen">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
          <div data-reveal className="text-center">
            <p className="eyebrow text-accent">Shop by Category</p>
            <h2 className="mt-4 font-display text-5xl font-light">Pots, Pans & Tableware</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {(Object.keys(categories) as Category[]).map((c, i) => (
              <Link
                key={c}
                href={`/collections/${categories[c].slug}`}
                data-reveal
                style={delay(i * 150)}
                className="group flex flex-col items-center bg-sage px-8 py-12 text-center transition-colors duration-500 hover:bg-sage-deep"
              >
                <ProductArt
                  art={c === "pans" ? "honeycomb" : c === "pots" ? "casserole" : "cup"}
                  className="w-40 transition-transform duration-700 group-hover:scale-105"
                />
                <h3 className="mt-6 font-display text-3xl font-light">{categories[c].heading}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{categories[c].blurb}</p>
                <span className="eyebrow link-line mt-6 group-hover:bg-size-[100%_1px]">Shop Now</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ShopTheLook />

      <section className="overflow-hidden bg-nero text-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-8 lg:grid-cols-2">
          <div data-reveal className="mx-auto w-full max-w-md bg-ivory/5 p-12">
            <ProductArt art="casserole" steam className="w-full" />
          </div>
          <div data-reveal style={delay(150)} className="text-center lg:text-left">
            <p className="eyebrow text-accent">At the Maltese Table</p>
            <h2 className="mt-6 font-display text-5xl font-light leading-tight">
              Slow Sundays,
              <br />
              <em>made beautifully.</em>
            </h2>
            <p className="mx-auto mt-8 max-w-md leading-7 text-ivory/70 lg:mx-0">
              From a patient stuffat tal-fenek to autumn lampuki and a fresh
              ftira at noon, Maltese cooking deserves cookware that heats evenly,
              releases cleanly and keeps your family&apos;s table free from
              forever chemicals.
            </p>
            <Link href="/shop#pots" className="btn btn-outline-light mt-10">
              Explore Casseroles
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-8">
        <div className="grid gap-12 text-center sm:grid-cols-3">
          {services.map(([title, body], i) => (
            <div key={title} data-reveal style={delay(i * 150)}>
              <h3 className="font-display text-2xl font-light">{title}</h3>
              <div className="mx-auto my-5 h-px w-10 bg-accent" />
              <p className="mx-auto max-w-xs text-sm leading-7 text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="border-t border-linen">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-accent">The Journal</p>
              <h2 className="mt-4 font-display text-5xl font-light">Recipes & Guides</h2>
            </div>
            <Link href="/journal" className="eyebrow link-line">
              View All Articles
            </Link>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((a, i) => (
              <ArticleCard key={a.slug} article={a} delay={i * 150} />
            ))}
          </div>
        </div>
      </section>

      <InstagramFeed />

      <div className="border-t border-linen">
        <Faq items={homeFaqs} title="Healthier Cooking in Malta" />
      </div>
    </>
  );
}
