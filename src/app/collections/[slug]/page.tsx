import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { categories, categoryBySlug, shop, type Category } from "@/lib/shop";

export function generateStaticParams() {
  return (Object.keys(categories) as Category[]).map((c) => ({ slug: categories[c].slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const category = categoryBySlug((await params).slug);
  if (!category) return {};
  const info = categories[category];
  return pageMeta({ title: info.seoTitle, description: info.seoDescription, path: `/collections/${info.slug}` });
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const category = categoryBySlug((await params).slug);
  if (!category) notFound();
  const info = categories[category];
  const products = (await getProducts()).filter((p) => p.category === category);
  const others = (Object.keys(categories) as Category[]).filter((c) => c !== category);
  const path = `/collections/${info.slug}`;

  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: info.heading,
    description: info.seoDescription,
    url: `${shop.url}${path}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${shop.url}/shop/${p.slug}`,
        name: p.name,
      })),
    },
  };

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: info.heading, path },
        ])}
      />

      <section className="bg-sage px-4 py-20 text-center sm:px-8">
        <nav aria-label="Breadcrumb" className="eyebrow animate-rise text-muted">
          <Link href="/shop" className="link-line">Shop</Link>
          <span className="mx-3">/</span>
          <span className="text-accent">{info.label}</span>
        </nav>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-5xl font-light sm:text-6xl">
          {info.heading}
        </h1>
        <div className="animate-rise mx-auto mt-6 max-w-2xl space-y-4 [--delay:240ms] leading-7 text-muted">
          {info.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={(i % 3) * 150} />
          ))}
        </div>
      </div>

      <section className="bg-sage-deep/40">
        <div data-reveal className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-8">
          <h2 className="font-display text-3xl font-light">Why PFAS-Free Cookware?</h2>
          <p className="mt-4 leading-7 text-muted">
            Conventional non-stick pans are coated with PTFE (Teflon), itself a
            PFAS &ldquo;forever chemical&rdquo;. Our ceramic and stainless steel
            cookware is made without it.
          </p>
          <Link href="/why-pfas-free" className="btn btn-outline mt-8">
            Ceramic vs Teflon
          </Link>
        </div>
      </section>

      <Faq items={info.faqs} title={`${info.label}: Your Questions`} />

      <section className="border-t border-linen px-4 py-16 text-center sm:px-8">
        <p className="eyebrow text-accent">Continue Shopping</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-3">
          {others.map((c) => (
            <li key={c}>
              <Link href={`/collections/${categories[c].slug}`} className="font-display text-2xl font-light link-line">
                {categories[c].heading}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
