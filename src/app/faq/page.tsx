import type { Metadata } from "next";
import { links, RelatedLinks } from "@/components/RelatedLinks";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { shop } from "@/lib/shop";

export const metadata: Metadata = pageMeta({
  title: "Cookware FAQ: Ceramic Pans, Care & Delivery",
  description:
    "Answers about PFAS-free ceramic pans and pots: induction, oven and dishwasher use, care, payment, delivery across Malta and Gozo, and returns.",
  path: "/faq",
});

const groups: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Our Cookware",
    items: [
      {
        q: "Is your cookware really free from PFAS and Teflon?",
        a: "Yes. Our ceramic pieces use a ceramic non-stick surface made without PTFE (Teflon) or any other PFAS, and our stainless steel pans are uncoated.",
      },
      {
        q: "Does it work on induction hobs?",
        a: "Every piece in the collection is suitable for induction, as well as gas, electric and ceramic hobs.",
      },
      {
        q: "Can I put it in the oven?",
        a: "Yes. Our ceramic frying pan is oven-safe up to 250 °C and our stainless steel pan up to 400 °C. Please check the details on each product page.",
      },
      {
        q: "Is it dishwasher-safe?",
        a: "All of our pots and pans are dishwasher-safe. To keep a ceramic surface at its best for longer, we recommend washing by hand with a soft sponge.",
      },
      {
        q: "Can I use metal utensils?",
        a: "Our honeycomb pieces and uncoated stainless steel pan are suitable for metal utensils. For smooth ceramic surfaces, we recommend wooden or silicone utensils.",
      },
      {
        q: "Who designs your cookware?",
        a: "Our cookware is designed in Germany. Sana Kitchen is a Maltese retailer bringing these pieces to Malta and Gozo.",
      },
    ],
  },
  {
    title: "Care",
    items: [
      {
        q: "How do I care for a ceramic pan?",
        a: "Cook on low to medium heat, use a little oil or butter, avoid aerosol cooking sprays, and allow the pan to cool before washing.",
      },
      {
        q: "Why is food starting to stick?",
        a: "Usually this is a thin layer of residue. Soak the pan in warm water, clean it gently with a soft sponge and a little bicarbonate of soda, then wipe with a drop of oil.",
      },
    ],
  },
  {
    title: "Orders & Payment",
    items: [
      {
        q: "How can I pay?",
        a: "Pay securely at checkout by card, Apple Pay, Google Pay or Revolut Pay, or choose cash on delivery.",
      },
      {
        q: "Are prices inclusive of VAT?",
        a: "Yes. All prices are in euro and include Maltese VAT.",
      },
      {
        q: "Do you have a shop I can visit?",
        a: "Sana Kitchen is currently an online shop. If you would like advice before ordering, contact us by phone, email or WhatsApp.",
      },
      {
        q: "Do you offer trade pricing?",
        a: "Yes, for restaurants, hotels, cafés, caterers and retailers. Please send us a trade enquiry.",
      },
    ],
  },
  {
    title: "Delivery & Returns",
    items: [
      {
        q: "Where do you deliver?",
        a: `We deliver across Malta and Gozo. Delivery in Malta is complimentary on orders over €${shop.freeDeliveryFrom}.`,
      },
      {
        q: "How long does delivery take?",
        a: "Usually one to two working days in Malta and two to three working days to Gozo.",
      },
      {
        q: "Can I return an item?",
        a: "Unused pieces in their original packaging may be returned within 14 days for a full refund. If anything arrives damaged or faulty, contact us and we will arrange a replacement.",
      },
    ],
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a },
      })),
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="bg-sage px-4 py-24 text-center sm:px-8">
        <p className="eyebrow animate-rise text-accent">Client Care</p>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-6xl font-light">
          Frequently Asked Questions
        </h1>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-8">
        {groups.map((g) => (
          <section key={g.title} className="mb-16 last:mb-0">
            <h2 data-reveal className="eyebrow text-accent">{g.title}</h2>
            <div className="mt-6 divide-y divide-linen border-y border-linen">
              {g.items.map((i) => (
                <details key={i.q} data-reveal className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl font-light [&::-webkit-details-marker]:hidden">
                    {i.q}
                    <span className="font-display text-4xl font-light leading-none text-accent transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl leading-8 text-nero/75">{i.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <div data-reveal className="mt-20 bg-sage p-10 text-center">
          <h2 className="font-display text-3xl font-light">Still have a question?</h2>
          <p className="mt-3 text-muted">We are happy to help by phone, email or WhatsApp.</p>
          <Link href="/contact" className="btn btn-solid mt-8">
            Contact Us
          </Link>
        </div>
      </div>

      <RelatedLinks links={[links.fryingPans, links.pots, links.ceramic, links.burntPan, links.delivery, links.trade]} />
    </>
  );
}
