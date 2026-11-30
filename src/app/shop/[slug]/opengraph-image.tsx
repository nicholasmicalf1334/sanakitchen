import { ogSize, shareImage } from "@/lib/og";
import { getProduct, getProducts } from "@/lib/products";
import { formatPrice } from "@/lib/shop";

export const alt = "Sana Kitchen product";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  if (!product) return shareImage({ title: "The Collection" });
  return shareImage({ title: product.name, subtitle: `${product.short} · ${formatPrice(product.price)}` });
}
