import Image from "next/image";
import type { Review } from "@/lib/reviews";
import type { Product } from "@/lib/shop";
import { Stars } from "./Stars";

const dateFormat = new Intl.DateTimeFormat("en-MT", { month: "long", year: "numeric" });

export function ProductReviews({ product, reviews }: { product: Product; reviews: Review[] }) {
  return (
    <section id="reviews" className="scroll-mt-36 bg-sage">
      <div className="mx-auto max-w-4xl px-4 py-24 sm:px-8">
        <div data-reveal className="text-center">
          <p className="eyebrow text-accent">Client Reviews</p>
          <h2 className="mt-4 font-display text-4xl font-light">What Our Clients Say</h2>
          {product.rating && (
            <p className="mt-5 flex items-center justify-center gap-3 text-sm text-muted">
              <Stars value={product.rating.value} />
              {product.rating.value.toFixed(1)} out of 5 · {product.rating.count} review
              {product.rating.count === 1 ? "" : "s"}
            </p>
          )}
        </div>

        {reviews.length > 0 ? (
          <ul className="mt-14 space-y-6">
            {reviews.map((r) => (
              <li key={r.id} data-reveal className="bg-ivory p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Stars value={r.rating} />
                  <span className="text-xs text-muted">{dateFormat.format(new Date(r.date))}</span>
                </div>
                {r.title && <h3 className="mt-4 font-display text-2xl font-light">{r.title}</h3>}
                <p className="mt-3 leading-7 text-nero/80">{r.body}</p>
                {r.photos.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {r.photos.map((src) => (
                      <li key={src}>
                        <a href={src} target="_blank" rel="noopener noreferrer" className="block h-24 w-24 overflow-hidden bg-sage">
                          {/* Judge.me hosts these; served as-is rather than through image optimisation. */}
                          <Image
                            src={src}
                            alt={`Photo from ${r.author}`}
                            width={96}
                            height={96}
                            unoptimized
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="eyebrow mt-5 text-muted">
                  {r.author}
                  {r.verified && <span className="ml-3 text-accent">Verified Buyer</span>}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p data-reveal className="mt-10 text-center font-display text-xl font-light italic text-muted">
            Reviews from verified buyers will appear here after their first orders.
          </p>
        )}
      </div>
    </section>
  );
}
