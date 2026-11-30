import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/ProductArt";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { formatDate, getArticle, getArticles } from "@/lib/journal";
import { getProducts } from "@/lib/products";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { shop } from "@/lib/shop";

// Text of each <li> in the first <ul> / <ol> of the article HTML.
function listItems(html: string, tag: "ul" | "ol") {
  const list = html.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? "";
  return [...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
}

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  return {
    ...pageMeta({
      title: article.seoTitle ?? article.title,
      description: article.excerpt,
      path: `/journal/${article.slug}`,
      type: "article",
    }),
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/journal/${article.slug}`,
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();

  const products = (await getProducts()).filter((p) => article.products.includes(p.slug));
  const url = `${shop.url}/journal/${article.slug}`;
  const image = article.image?.url ?? `${url}/opengraph-image`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    url,
    mainEntityOfPage: url,
    image,
    inLanguage: "en-MT",
    author: { "@type": "Organization", name: shop.name, url: shop.url },
    publisher: { "@id": `${shop.url}/#organization` },
  };
  const recipe = article.recipe && {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: article.title,
    description: article.excerpt,
    image,
    datePublished: article.date,
    author: { "@type": "Organization", name: shop.name },
    recipeCuisine: "Maltese",
    recipeCategory: article.recipe.category,
    recipeYield: article.recipe.yield,
    totalTime: article.recipe.totalTime,
    recipeIngredient: listItems(article.html, "ul"),
    recipeInstructions: listItems(article.html, "ol").map((text) => ({ "@type": "HowToStep", text })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      {recipe && <JsonLd data={recipe} />}
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
          { name: article.title, path: `/journal/${article.slug}` },
        ])}
      />
      <article>
        <header className="bg-sage px-4 pb-16 pt-24 text-center sm:px-8">
          <Link href="/journal" className="eyebrow animate-rise link-line text-accent">
            The Journal
          </Link>
          <h1 className="animate-rise mx-auto mt-6 max-w-3xl [--delay:120ms] font-display text-5xl font-light leading-tight sm:text-6xl">
            {article.title}
          </h1>
          <p className="eyebrow animate-rise mt-6 [--delay:240ms] text-muted">{formatDate(article.date)}</p>
        </header>

        <div className="bg-sage px-4 pb-16 sm:px-8">
          <div className="animate-scale-in mx-auto flex max-w-4xl items-center justify-center overflow-hidden bg-ivory [--delay:300ms]">
            {article.image ? (
              <Image
                src={article.image.url}
                alt={article.image.alt}
                width={article.image.width}
                height={article.image.height}
                sizes="(min-width: 1024px) 56rem, 100vw"
                priority
                className="h-auto w-full"
              />
            ) : (
              <ProductArt art={article.art} steam className="w-full max-w-md py-10" />
            )}
          </div>
        </div>

        {/* Article HTML is our own content, written here or in the Shopify admin. */}
        <div
          data-reveal
          className="article-body mx-auto max-w-2xl px-4 py-20 sm:px-8"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />
      </article>

      {products.length > 0 && (
        <section className="border-t border-linen">
          <div className="mx-auto max-w-5xl px-4 py-24 sm:px-8">
            <h2 data-reveal className="text-center font-display text-4xl font-light">
              {article.recipe ? "Cooked With" : "Featured in This Guide"}
            </h2>
            <div className="mx-auto mt-14 grid max-w-sm gap-8">
              {products.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
