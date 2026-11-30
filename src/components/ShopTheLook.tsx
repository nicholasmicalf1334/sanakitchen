import { getProducts } from "@/lib/products";
import { formatPrice, shop } from "@/lib/shop";
import { ShopTheLookView, type LookSpot } from "./ShopTheLookView";

// Home page "Shop the Look" section, configured in shop.media.look.
export async function ShopTheLook() {
  const products = await getProducts();
  const spots = shop.media.look.hotspots
    .map((h): LookSpot | null => {
      const p = products.find((x) => x.slug === h.slug);
      return p ? { ...h, name: p.name, price: formatPrice(p.price), art: p.art } : null;
    })
    .filter((s): s is LookSpot => s !== null);
  if (spots.length === 0) return null;

  return (
    <section className="border-t border-linen">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
        <div data-reveal className="text-center">
          <p className="eyebrow text-accent">Shop the Look</p>
          <h2 className="mt-4 font-display text-5xl font-light">Set for Sunday Lunch</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
            Tap a piece to discover it.
          </p>
        </div>
        <div data-reveal className="mt-14">
          <ShopTheLookView image={shop.media.look.image || undefined} alt={shop.media.look.alt} spots={spots} />
        </div>
      </div>
    </section>
  );
}
