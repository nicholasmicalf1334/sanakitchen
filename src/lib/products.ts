import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { localProducts, type Product } from "./shop";
import { fetchShopifyProducts, isShopifyConfigured } from "./shopify";

// The catalogue: Shopify when connected, otherwise the built-in products.
// Cached for an hour; the Shopify webhook (/api/revalidate) refreshes it sooner.
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return isShopifyConfigured() ? fetchShopifyProducts() : localProducts;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug);
}
