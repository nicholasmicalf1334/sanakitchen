import Image from "next/image";
import type { CSSProperties } from "react";
import { shop, type ProductArt as Art } from "@/lib/shop";
import { ProductArt } from "./ProductArt";

const placeholderArt: Art[] = ["honeycomb", "cup", "casserole", "pan", "steel", "cup"];

// Instagram section, shown once shop.instagram.handle is set. Shows the posts
// listed in shop.instagram.posts, or branded tiles until they are added.
export function InstagramFeed() {
  const { handle, posts } = shop.instagram;
  if (!handle) return null;
  const profile = `https://www.instagram.com/${handle}/`;
  const tiles = posts.length ? posts.slice(0, 6) : placeholderArt.map((art) => ({ art }));

  return (
    <section className="border-t border-linen">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
        <div data-reveal className="text-center">
          <p className="eyebrow text-accent">Instagram</p>
          <h2 className="mt-4 font-display text-5xl font-light">
            <a href={profile} target="_blank" rel="noopener noreferrer" className="link-line">
              @{handle}
            </a>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
            Recipes, new arrivals and kitchens across Malta. Share yours with #sanakitchen.
          </p>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map((tile, i) => (
            <li key={i} data-reveal style={{ "--delay": `${i * 80}ms` } as CSSProperties}>
              <a
                href={profile}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Sana Kitchen on Instagram, post ${i + 1}`}
                className="group relative block aspect-square overflow-hidden bg-sage"
              >
                {"image" in tile ? (
                  <Image
                    src={tile.image}
                    alt={tile.alt}
                    fill
                    sizes="(min-width: 1024px) 16vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <ProductArt
                    art={tile.art}
                    className="absolute inset-0 m-auto w-3/4 transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <span className="eyebrow absolute inset-0 flex items-center justify-center bg-nero/50 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  View
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
