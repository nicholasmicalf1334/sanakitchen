import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { getArticles } from "@/lib/journal";

export const metadata: Metadata = pageMeta({
  title: "Journal: Maltese Recipes & Cookware Guides",
  description:
    "Maltese recipes, cookware buying guides and care advice: how to choose a non-stick pan, cook on induction and keep your pans like new.",
  path: "/journal",
});

export default async function JournalPage() {
  const articles = await getArticles();
  return (
    <>
      <section className="bg-sage px-4 py-24 text-center sm:px-8">
        <p className="eyebrow animate-rise text-accent">The Journal</p>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-5xl font-light sm:text-6xl">Recipes & Cookware Guides</h1>
        <p className="animate-rise mx-auto mt-6 max-w-lg [--delay:240ms] leading-7 text-muted">
          Maltese recipes, seasonal cooking and advice on caring for your
          cookware.
        </p>
      </section>

      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-16 px-4 py-24 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {articles.map((a, i) => (
          <ArticleCard key={a.slug} article={a} delay={(i % 3) * 150} />
        ))}
      </div>
    </>
  );
}
