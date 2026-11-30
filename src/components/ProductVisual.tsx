import Image from "next/image";
import type { Product } from "@/lib/shop";
import { ProductArt } from "./ProductArt";

// The product photo from Shopify, or the drawn placeholder when there is none.
export function ProductVisual({
  product,
  steam,
  priority,
}: {
  product: Product;
  steam?: boolean;
  priority?: boolean;
}) {
  if (product.image) {
    return (
      <Image
        src={product.image.url}
        alt={product.image.alt}
        width={product.image.width}
        height={product.image.height}
        sizes="(min-width: 1024px) 40vw, 90vw"
        priority={priority}
        className="h-auto w-full mix-blend-multiply"
      />
    );
  }
  return <ProductArt art={product.art} steam={steam} className="w-full" />;
}
