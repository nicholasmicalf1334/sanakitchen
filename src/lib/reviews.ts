import "server-only";
import { cacheLife, cacheTag } from "next/cache";

// Customer reviews from the Judge.me Shopify app. Judge.me emails buyers after
// delivery asking for a review; published reviews show on the product page.
const token = process.env.JUDGEME_API_TOKEN;
const shopDomain = process.env.SHOPIFY_STORE_DOMAIN;

export type Review = {
  id: number;
  title: string;
  body: string;
  rating: number;
  author: string;
  date: string;
  verified: boolean;
  // Customer photos attached to the review.
  photos: string[];
};

type JudgeMeReview = {
  id: number;
  title: string | null;
  body: string | null;
  rating: number;
  reviewer?: { name?: string };
  created_at: string;
  verified?: string;
  published?: boolean;
  hidden?: boolean;
  pictures?: { hidden?: boolean; urls?: { original?: string; huge?: string; compact?: string } }[];
};

async function judgeMe<T>(path: string, params: Record<string, string>): Promise<T> {
  const query = new URLSearchParams({ api_token: token!, shop_domain: shopDomain!, ...params });
  const res = await fetch(`https://judge.me/api/v1/${path}?${query}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Judge.me request failed: ${res.status}`);
  return res.json();
}

export async function getReviews(handle: string): Promise<Review[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("reviews");
  if (!token || !shopDomain) return [];
  try {
    const { product } = await judgeMe<{ product: { id: number } }>("products/-1", { handle });
    const { reviews } = await judgeMe<{ reviews: JudgeMeReview[] }>("reviews", {
      product_id: String(product.id),
      per_page: "20",
    });
    return reviews
      .filter((r) => r.published !== false && !r.hidden)
      .map((r) => ({
        id: r.id,
        title: r.title ?? "",
        body: r.body ?? "",
        rating: r.rating,
        author: r.reviewer?.name ?? "Verified buyer",
        date: r.created_at,
        verified: r.verified === "buyer" || r.verified === "verified-purchase",
        photos: (r.pictures ?? [])
          .filter((p) => !p.hidden)
          .map((p) => p.urls?.huge ?? p.urls?.original ?? p.urls?.compact)
          .filter((u): u is string => Boolean(u)),
      }));
  } catch {
    // Reviews are a nice-to-have; never break the product page over them.
    return [];
  }
}
