import { getArticle, getArticles } from "@/lib/journal";
import { ogSize, shareImage } from "@/lib/og";

export const alt = "Sana Kitchen Journal";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticle((await params).slug);
  return shareImage({ title: article?.title ?? "The Journal", subtitle: "From the Journal" });
}
