import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductReviews } from "@/components/product/ProductReviews";
import { getArticles } from "@/lib/journal";
import { getProduct, getProducts } from "@/lib/products";
import { getReviews } from "@/lib/reviews";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { categories, formatPrice, productFaqs, shop, whatsappLink } from "@/lib/shop";

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return pageMeta({
    title: product.seoTitle ?? `${product.name} by ${product.brand}`,
    description:
      product.seoDescription ?? `${product.description.split(". ")[0]}. Delivered across Malta and Gozo.`,
    path: `/shop/${product.slug}`,
  });
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const related = (await getProducts())
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3);
  const reviews = await getReviews(product.slug);
  const articles = (await getArticles()).filter((a) => a.products.includes(product.slug)).slice(0, 3);

  // Structured data so search engines can show price and availability.
  const category = categories[product.category];
  const faqs = productFaqs(product);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.seoTitle ?? product.name,
    brand: { "@type": "Brand", name: product.brand },
    description: product.description,
    category: category.heading,
    url: `${shop.url}/shop/${product.slug}`,
    // Real photo when available, otherwise the branded share image.
    image: product.image?.url ?? `${shop.url}/shop/${product.slug}/opengraph-image`,
    offers: {
      "@type": "Offer",
      url: `${shop.url}/shop/${product.slug}`,
      // Lowest price when sizes/colours are priced differently.
      price: Math.min(product.price, ...product.variants.map((v) => v.price)).toFixed(2),
      priceCurrency: "EUR",
      itemCondition: "https://schema.org/NewCondition",
      availability: `https://schema.org/${product.available ? "InStock" : "OutOfStock"}`,
      seller: { "@id": `${shop.url}/#organization` },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "MT" },
        shippingRate: { "@type": "MonetaryAmount", value: product.price >= shop.freeDeliveryFrom ? 0 : 5, currency: "EUR" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 3, unitCode: "DAY" },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "MT",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
      },
    },
    ...(product.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating.value.toFixed(1),
        reviewCount: product.rating.count,
      },
    }),
  };

  const isShop = product.variants.length > 0;
  const emailButton = (
    <a
      href={`mailto:${shop.email}?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}`}
      className={`btn btn-outline min-w-0 ${isShop ? "w-full" : ""}`}
    >
      Enquire by Email
    </a>
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: category.heading, path: `/collections/${category.slug}` },
          { name: product.name, path: `/shop/${product.slug}` },
        ])}
      />
      <ProductDetail
        product={product}
        breadcrumb={
          <nav aria-label="Breadcrumb" className="eyebrow text-muted">
            <Link href="/shop" className="hover:text-accent">Shop</Link>
            <span className="mx-3">/</span>
            <Link href={`/collections/${category.slug}`} className="hover:text-accent">
              {category.label}
            </Link>
          </nav>
        }
        info={
          <>
            <p className="leading-8 text-nero/80">{product.description}</p>
            {product.category !== "cups" && (
              <p className="mt-4 text-sm">
                <Link href="/why-pfas-free" className="underline underline-offset-4 hover:text-accent">
                  Why choose PFAS-free cookware? Ceramic vs Teflon explained
                </Link>
              </p>
            )}
            <ul className="mt-8 space-y-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-center gap-4 text-sm">
                  <span className="h-px w-5 bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </>
        }
        secondary={
          isShop ? (
            // Online shop: add to bag (rendered by ProductDetail), email, WhatsApp for questions.
            <>
              {emailButton}
              <p className="pt-2 text-sm text-muted">
                Questions?{" "}
                <a
                  href={whatsappLink(`Hello Sana Kitchen, I have a question about the ${product.name}.`)}
                  className="underline underline-offset-4 hover:text-accent"
                >
                  Message us on WhatsApp
                </a>
              </p>
            </>
          ) : (
            // Before Shopify is connected: order by WhatsApp or email.
            <div className="mt-12 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappLink(`Hello Sana Kitchen, I would like to order the ${product.name} by ${product.brand} (${formatPrice(product.price)}).`)}
                className="btn btn-solid min-w-0"
              >
                Order via WhatsApp
              </a>
              {emailButton}
            </div>
          )
        }
        after={
          <>
            <p className="mt-5 text-xs leading-6 text-muted">
              Complimentary delivery across Malta on orders over €{shop.freeDeliveryFrom}.
              Delivery to Gozo available. <Link href="/delivery" className="underline underline-offset-4">Delivery & Returns</Link>
            </p>

            {product.perfectFor && (
              <div data-reveal className="mt-12 border-l-2 border-accent bg-sage px-6 py-6">
                <p className="eyebrow text-accent">At the Maltese Table</p>
                <p className="mt-3 font-display text-2xl font-light italic">{product.perfectFor}</p>
              </div>
            )}

            {product.specs.length > 0 && (
              <div data-reveal className="mt-12">
                <p className="eyebrow">Details</p>
                <dl className="mt-5 divide-y divide-linen border-y border-linen text-sm">
                  {product.specs.map((s) => (
                    <div key={s.label} className="flex justify-between gap-6 py-4">
                      <dt className="text-muted">{s.label}</dt>
                      <dd className="text-right">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </>
        }
      />

      {isShop && <ProductReviews product={product} reviews={reviews} />}

      <Faq items={faqs} title="Questions About This Piece" />

      {articles.length > 0 && (
        <section className="border-t border-linen">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
            <div data-reveal className="text-center">
              <p className="eyebrow text-accent">From the Journal</p>
              <h2 className="mt-4 font-display text-4xl font-light">Recipes & Guides</h2>
            </div>
            <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((a, i) => (
                <ArticleCard key={a.slug} article={a} delay={i * 150} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl border-t border-linen px-4 py-24 sm:px-8">
        <h2 data-reveal className="text-center font-display text-4xl font-light">Complete Your Collection</h2>
        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={i * 150} />
          ))}
        </div>
      </section>
    </>
  );
}
