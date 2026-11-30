import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { shop, whatsappLink } from "@/lib/shop";

export const metadata: Metadata = pageMeta({
  title: "Contact Us",
  description:
    "Contact Sana Kitchen by phone, email or WhatsApp for advice on choosing PFAS-free ceramic pans and pots, or for help with an order in Malta or Gozo.",
  path: "/contact",
});

export default function ContactPage() {
  const channels = [
    { label: "WhatsApp", value: shop.phoneDisplay, href: whatsappLink("Hello Sana Kitchen,") },
    { label: "Telephone", value: shop.phoneDisplay, href: `tel:+${shop.whatsapp}` },
    { label: "Email", value: shop.email, href: `mailto:${shop.email}` },
  ];

  return (
    <>
      <section className="bg-sage px-4 py-24 text-center sm:px-8">
        <p className="eyebrow animate-rise text-accent">Client Care</p>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-6xl font-light">Contact</h1>
        <p className="animate-rise mx-auto mt-6 max-w-lg [--delay:240ms] leading-7 text-muted">
          Whether you are choosing your first piece or have a question about
          an order, we are here to advise.
        </p>
      </section>

      <div className="mx-auto grid max-w-6xl gap-16 px-4 py-24 sm:px-8 lg:grid-cols-3">
        <div data-reveal>
          <p className="eyebrow text-accent">Enquiries</p>
          <ul className="mt-6 divide-y divide-linen border-y border-linen">
            {channels.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="flex justify-between gap-4 py-4 text-sm transition-colors hover:text-accent">
                  <span className="eyebrow">{c.label}</span>
                  <span className="text-muted">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="[--delay:150ms]">
          <p className="eyebrow text-accent">Client Care Hours</p>
          <dl className="mt-6 space-y-4 text-sm">
            {shop.hours.map((h) => (
              <div key={h.days}>
                <dt>{h.days}</dt>
                <dd className="text-muted">{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-7 text-muted">
            Messages received outside these hours are answered the next
            working day.
          </p>
        </div>

        <div data-reveal className="[--delay:300ms]">
          <p className="eyebrow text-accent">Further Help</p>
          <ul className="mt-6 space-y-4 text-sm">
            <li><Link href="/faq" className="link-line">Frequently Asked Questions</Link></li>
            <li><Link href="/delivery" className="link-line">Delivery & Returns</Link></li>
            <li><Link href="/trade" className="link-line">Trade & Hospitality Enquiries</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
}
