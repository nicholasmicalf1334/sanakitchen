import { faqPage } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

// Accordion of questions plus matching FAQPage structured data.
export function Faq({
  items,
  title = "Frequently Asked Questions",
  eyebrow = "Good to Know",
}: {
  items: { q: string; a: string }[];
  title?: string;
  eyebrow?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 sm:px-8">
      <JsonLd data={faqPage(items)} />
      <div data-reveal className="text-center">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h2 className="mt-4 font-display text-4xl font-light">{title}</h2>
      </div>
      <div className="mt-12 divide-y divide-linen border-y border-linen">
        {items.map((i) => (
          <details key={i.q} data-reveal className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl font-light [&::-webkit-details-marker]:hidden">
              {i.q}
              <span className="font-display text-4xl font-light leading-none text-accent transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-4 max-w-2xl leading-8 text-nero/75">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
