import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ProductArt } from "@/components/ProductArt";
import { formatDate, type Article } from "@/lib/journal";

export function ArticleCard({ article, delay = 0 }: { article: Article; delay?: number }) {
  return (
    <Link
      href={`/journal/${article.slug}`}
      data-reveal
      style={{ "--delay": `${delay}ms` } as CSSProperties}
      className="group block"
    >
      <div className="flex aspect-4/3 items-center justify-center overflow-hidden bg-sage">
        {article.image ? (
          <Image
            src={article.image.url}
            alt={article.image.alt}
            width={article.image.width}
            height={article.image.height}
            sizes="(min-width: 1024px) 33vw, 90vw"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <ProductArt
            art={article.art}
            className="w-2/3 transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <p className="eyebrow mt-6 text-muted">{formatDate(article.date)}</p>
      <h3 className="mt-3 font-display text-2xl font-light leading-snug">
        <span className="link-line group-hover:bg-size-[100%_1px]">{article.title}</span>
      </h3>
      <p className="mt-3 text-sm leading-7 text-muted">{article.excerpt}</p>
    </Link>
  );
}
