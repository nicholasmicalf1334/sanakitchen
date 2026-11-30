import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { categories, shop, type Category } from "@/lib/shop";

export const metadata: Metadata = pageMeta({
  title: "Shop Pots, Pans & Cookware in Malta",
  description:
    "Shop PFAS-free ceramic frying pans, stainless steel pans, casserole pots and ceramic cups, designed in Germany. Induction-ready, delivered across Malta and Gozo.",
  path: "/shop",
});

export default async function ShopPage() {
  const products = await getProducts();
  const groups = (Object.keys(categories) as Category[])
    .map((c) => ({ key: c, ...categories[c], items: products.filter((p) => p.category === c) }))
    .filter((g) => g.items.length > 0);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pots, Pans & Cookware",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${shop.url}/shop/${p.slug}`,
      name: p.name,
    })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }])} />
      <section className="bg-sage px-4 py-20 text-center sm:px-8">
        <p className="eyebrow animate-rise text-accent">The Collection</p>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-5xl font-light sm:text-6xl">
          Pots, Pans & Cookware
        </h1>
        <p className="animate-rise mx-auto mt-6 max-w-2xl [--delay:240ms] leading-7 text-muted">
          Non-stick ceramic frying pans, uncoated stainless steel pans, casserole
          pots and ceramic cups, all designed in Germany and made without PTFE
          (Teflon) or PFAS. Induction-ready, dishwasher-safe and delivered across
          Malta and Gozo.
        </p>
        <div className="animate-rise mt-10 flex flex-wrap justify-center gap-x-10 gap-y-3 [--delay:360ms]">
          {groups.map((g) => (
            <Link key={g.key} href={`/collections/${g.slug}`} className="eyebrow link-line">
              {g.heading}
            </Link>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {groups.map((g) => (
          <section key={g.key} id={g.key} className="scroll-mt-36 border-b border-linen py-24 last:border-0">
            <div data-reveal className="text-center">
              <h2 className="font-display text-4xl font-light">
                <Link href={`/collections/${g.slug}`} className="link-line">{g.heading}</Link>
              </h2>
              <p className="mt-3 font-display text-lg italic text-muted">{g.blurb}</p>
            </div>
            <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((p, i) => (
                <ProductCard key={p.slug} product={p} delay={(i % 3) * 150} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
