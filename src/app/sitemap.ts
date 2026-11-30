import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/journal";
import { getProducts } from "@/lib/products";
import { categories, shop, type Category } from "@/lib/shop";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const articles = await getArticles();
  const pages = ["", "/shop", "/why-pfas-free", "/journal", "/faq", "/trade", "/delivery", "/contact", "/privacy"];
  return [
    ...pages.map((path) => ({
      url: `${shop.url}${path}`,
      priority: path === "" ? 1 : 0.8,
    })),
    ...(Object.keys(categories) as Category[]).map((c) => ({
      url: `${shop.url}/collections/${categories[c].slug}`,
      priority: 0.9,
    })),
    ...products.map((p) => ({
      url: `${shop.url}/shop/${p.slug}`,
      priority: 0.9,
    })),
    ...articles.map((a) => ({
      url: `${shop.url}/journal/${a.slug}`,
      lastModified: a.date,
      priority: 0.7,
    })),
  ];
}
