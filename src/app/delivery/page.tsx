import type { Metadata } from "next";
import { links, RelatedLinks } from "@/components/RelatedLinks";
import { pageMeta } from "@/lib/seo";
import type { CSSProperties } from "react";
import { shop } from "@/lib/shop";

export const metadata: Metadata = pageMeta({
  title: "Delivery in Malta & Gozo and Returns",
  description:
    "Complimentary delivery across Malta on orders over €50, delivery to Gozo in two to three days, secure payment and 14-day returns.",
  path: "/delivery",
});

// Placeholder rates and timings: adjust to match how you actually deliver.
const options = [
  {
    title: "Malta",
    price: `Complimentary over €${shop.freeDeliveryFrom}`,
    body: "Hand-delivered to your door anywhere in Malta, usually within one to two working days. A €5 delivery charge applies to orders below this amount.",
  },
  {
    title: "Gozo",
    price: "€8",
    body: "Delivered anywhere in Gozo, usually within two to three working days.",
  },
  {
    title: "Returns",
    price: "Within 14 days",
    body: "Unused pieces in their original packaging may be returned within 14 days for a full refund.",
  },
];

export default function DeliveryPage() {
  return (
    <>
      <section className="bg-sage px-4 py-24 text-center sm:px-8">
        <p className="eyebrow animate-rise text-accent">Client Care</p>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-6xl font-light">Delivery & Returns</h1>
        <p className="animate-rise mx-auto mt-6 max-w-lg [--delay:240ms] leading-7 text-muted">
          Every order is prepared and delivered by us, here in Malta.
        </p>
      </section>

      <section className="bg-sage-deep/40">
      <div className="mx-auto grid max-w-6xl sm:grid-cols-3">
        {options.map((o, i) => (
          <div key={o.title} data-reveal style={{ "--delay": `${i * 150}ms` } as CSSProperties} className={`px-8 py-16 text-center ${i > 0 ? "border-t border-nero/10 sm:border-l sm:border-t-0" : ""}`}>
            <h2 className="font-display text-3xl font-light">{o.title}</h2>
            <p className="eyebrow mt-4 text-accent">{o.price}</p>
            <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-muted">{o.body}</p>
          </div>
        ))}
      </div>
      </section>

      <div className="mx-auto max-w-2xl space-y-14 px-4 py-24 sm:px-8">
        <div data-reveal>
          <h2 className="font-display text-3xl font-light">Payment</h2>
          <p className="mt-4 leading-8 text-nero/75">
            Pay securely at checkout by card, Apple Pay, Google Pay or Revolut
            Pay, or choose cash on delivery.
          </p>
        </div>
        <div data-reveal>
          <h2 className="font-display text-3xl font-light">Returns</h2>
          <p className="mt-4 leading-8 text-nero/75">
            Unused pieces in their original packaging may be returned within 14
            days for a full refund. Should anything arrive damaged or faulty,
            please contact us and we will arrange a replacement. Your statutory
            rights as a consumer in Malta are not affected.
          </p>
        </div>
      </div>
      <RelatedLinks links={[links.fryingPans, links.pots, links.faq]} />
    </>
  );
}
