import type { Metadata } from "next";
import { links, RelatedLinks } from "@/components/RelatedLinks";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import type { CSSProperties } from "react";

export const metadata: Metadata = pageMeta({
  title: "PFAS-Free Cookware: Ceramic vs Teflon",
  description:
    "What PFAS and PTFE (Teflon) are, how ceramic non-stick pans compare with Teflon, and how to cook healthier with PFAS-free cookware. Your guide from Malta.",
  path: "/why-pfas-free",
});

const chapters = [
  {
    q: "What Are PFAS?",
    a: "PFAS (per- and polyfluoroalkyl substances) are a large family of man-made chemicals, often called “forever chemicals” because they break down extremely slowly and can accumulate in the environment and in the body. The European Union is moving to restrict many of them.",
  },
  {
    q: "Where Does Teflon Fit In?",
    a: "Conventional non-stick pans are coated with PTFE, best known as Teflon, which is itself a PFAS. When such coatings are overheated, scratched or worn, they can release fumes or particles that many cooks would rather avoid.",
  },
  {
    q: "How Ceramic Achieves Non-Stick",
    a: "Our coated pieces use a ceramic surface made without PTFE or PFAS. It is naturally smooth, distributes heat evenly and tolerates high temperatures. On our honeycomb pieces, a raised stainless steel pattern protects the ceramic from scratches.",
  },
  {
    q: "Ceramic or Stainless Steel?",
    a: "Ceramic is ideal for everyday cooking where effortless release matters: eggs, fish, delicate vegetables. Uncoated stainless steel has nothing to wear away, browns beautifully and withstands a very hot oven. Many cooks choose to keep one of each.",
  },
  {
    q: "Caring for Ceramic",
    a: "Cook on low to medium heat, as ceramic conducts efficiently. Use a little oil or butter, avoid aerosol sprays, and allow the pan to cool before washing. Although dishwasher-safe, washing by hand with a soft sponge will keep the surface in the best condition for longer.",
  },
];

// Comparison with conventional PTFE (Teflon) non-stick. Ceramic and steel
// values describe our own pieces; check them against each product's details.
const comparison: { label: string; ceramic: string; steel: string; ptfe: string }[] = [
  { label: "Made with PFAS", ceramic: "No", steel: "No", ptfe: "Yes. PTFE is itself a PFAS" },
  { label: "Non-stick", ceramic: "Yes, naturally smooth", steel: "No, ideal for searing", ptfe: "Yes" },
  { label: "At high heat", ceramic: "Stable", steel: "Stable", ptfe: "Can break down if overheated" },
  { label: "Oven-safe", ceramic: "Up to 250 °C", steel: "Up to 400 °C", ptfe: "Often limited" },
  { label: "Metal utensils", ceramic: "Honeycomb pieces", steel: "Yes", ptfe: "Not recommended" },
  { label: "Dishwasher", ceramic: "Yes", steel: "Yes", ptfe: "Often hand-wash only" },
  { label: "Induction", ceramic: "Yes", steel: "Yes", ptfe: "Varies" },
];

export default function CeramicDifferencePage() {
  return (
    <>
      <section className="bg-sage px-4 py-24 text-center sm:px-8">
        <p className="eyebrow animate-rise text-accent">The Ceramic Difference</p>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-5xl font-light sm:text-6xl">PFAS-Free Cookware, Explained</h1>
        <p className="animate-rise mx-auto mt-8 max-w-xl [--delay:240ms] font-display text-2xl font-light italic leading-snug text-muted">
          Genuinely non-stick, built to endure, and made without Teflon or
          forever chemicals.
        </p>
      </section>

      <section className="bg-sage-deep/40">
        <div className="mx-auto grid max-w-5xl sm:grid-cols-3">
          {[
            ["Free from", "PTFE (Teflon)"],
            ["Free from", "PFAS"],
            ["Suitable for", "Induction"],
          ].map(([label, value], i) => (
            <div key={value} data-reveal style={{ "--delay": `${i * 150}ms` } as CSSProperties} className={`px-6 py-12 text-center ${i > 0 ? "border-t border-nero/10 sm:border-l sm:border-t-0" : ""}`}>
              <p className="eyebrow text-muted">{label}</p>
              <p className="mt-3 font-display text-3xl font-light">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-24 sm:px-8">
        <div data-reveal className="text-center">
          <p className="eyebrow text-accent">At a Glance</p>
          <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">Ceramic vs Teflon</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted">
            How our ceramic and stainless steel cookware compares with
            conventional PTFE (Teflon) non-stick pans.
          </p>
        </div>
        <div data-reveal className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-nero">
                <th className="w-1/4 py-4 pr-4 font-normal" />
                <th className="bg-sage px-4 py-4 font-display text-xl font-light">Sana Kitchen Ceramic</th>
                <th className="px-4 py-4 font-display text-xl font-light">Sana Kitchen Stainless Steel</th>
                <th className="px-4 py-4 font-display text-xl font-light text-muted">Conventional Teflon</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-linen">
                  <th scope="row" className="eyebrow py-4 pr-4 font-normal text-muted">{row.label}</th>
                  <td className="bg-sage px-4 py-4">{row.ceramic}</td>
                  <td className="px-4 py-4">{row.steel}</td>
                  <td className="px-4 py-4 text-muted">{row.ptfe}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-8">
        {chapters.map((c, i) => (
          <article key={c.q} data-reveal className="grid gap-4 border-b border-linen py-12 first:pt-0 last:border-0 sm:grid-cols-[4rem_1fr]">
            <p className="font-display text-2xl italic text-accent">
              {String(i + 1).padStart(2, "0")}
            </p>
            <div>
              <h2 className="font-display text-3xl font-light">{c.q}</h2>
              <p className="mt-4 leading-8 text-nero/75">{c.a}</p>
            </div>
          </article>
        ))}
      </div>

      <RelatedLinks
        title="Shop PFAS-Free Cookware"
        links={[links.fryingPans, links.pots, links.nonStickGuide, links.inductionGuide, links.burntPan, links.faq]}
      />

      <section className="bg-nero px-4 py-24 text-center text-ivory sm:px-8">
        <h2 data-reveal className="font-display text-5xl font-light">Begin Your Collection</h2>
        <p className="mx-auto mt-6 max-w-md leading-7 text-ivory/70">
          Ceramic and stainless steel cookware, delivered across Malta and Gozo.
        </p>
        <Link href="/shop" className="btn btn-outline-light mt-10">
          Discover the Collection
        </Link>
      </section>
    </>
  );
}
