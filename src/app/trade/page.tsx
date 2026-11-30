import type { Metadata } from "next";
import { links, RelatedLinks } from "@/components/RelatedLinks";
import { pageMeta } from "@/lib/seo";
import type { CSSProperties } from "react";
import { TradeForm } from "./TradeForm";

export const metadata: Metadata = pageMeta({
  title: "Trade Cookware for Restaurants & Hotels in Malta",
  description:
    "PFAS-free ceramic and stainless steel cookware for restaurants, hotels, cafés and caterers in Malta and Gozo. Request trade pricing on volume orders.",
  path: "/trade",
});

const benefits = [
  ["Trade Pricing", "Preferential pricing on volume orders for your kitchen or business."],
  ["Built for Service", "Induction-ready, oven-safe and dishwasher-safe cookware for busy kitchens."],
  ["Local Delivery", "Delivered directly to your business anywhere in Malta and Gozo."],
];

const sectors = ["Restaurants", "Hotels", "Cafés & Bars", "Caterers", "Retailers"];

export default function TradePage() {
  return (
    <>
      <section className="bg-sage px-4 py-24 text-center sm:px-8">
        <p className="eyebrow animate-rise text-accent">For Professionals</p>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-6xl font-light">Trade & Hospitality</h1>
        <p className="animate-rise mx-auto mt-6 max-w-xl [--delay:240ms] leading-7 text-muted">
          Equip your kitchen with German-designed ceramic and stainless steel
          cookware, free from PTFE and PFAS. Preferential pricing for Malta&apos;s
          restaurants, hotels and caterers.
        </p>
        <ul className="animate-rise mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 [--delay:360ms]">
          {sectors.map((s) => (
            <li key={s} className="eyebrow text-nero/70">{s}</li>
          ))}
        </ul>
      </section>

      <section className="border-b border-linen">
        <div className="mx-auto grid max-w-6xl sm:grid-cols-3">
          {benefits.map(([title, body], i) => (
            <div
              key={title}
              data-reveal
              style={{ "--delay": `${i * 150}ms` } as CSSProperties}
              className={`px-8 py-16 text-center ${i > 0 ? "border-t border-linen sm:border-l sm:border-t-0" : ""}`}
            >
              <h2 className="font-display text-3xl font-light">{title}</h2>
              <div className="mx-auto my-5 h-px w-10 bg-accent" />
              <p className="mx-auto max-w-xs text-sm leading-7 text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-24 sm:px-8">
        <div data-reveal className="text-center">
          <p className="eyebrow text-accent">Enquire</p>
          <h2 className="mt-4 font-display text-4xl font-light">Request Trade Pricing</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted">
            Tell us about your business and the pieces you are interested in.
            We reply to every enquiry within two working days.
          </p>
        </div>
        <div data-reveal className="mt-14">
          <TradeForm />
        </div>
      </section>
      <RelatedLinks title="Explore the Collection" links={[links.fryingPans, links.pots, links.ceramic]} />
    </>
  );
}
