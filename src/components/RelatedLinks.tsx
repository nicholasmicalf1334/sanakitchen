import Link from "next/link";

export type RelatedLink = { href: string; label: string; text: string };

// "Explore further" strip of contextual internal links between pages.
export function RelatedLinks({ links, title = "Explore Further" }: { links: RelatedLink[]; title?: string }) {
  return (
    <section className="border-t border-linen">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
        <h2 data-reveal className="text-center font-display text-4xl font-light">{title}</h2>
        <ul className="mt-12 grid gap-px bg-linen sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href} data-reveal className="bg-ivory">
              <Link href={l.href} className="group block h-full p-8 transition-colors hover:bg-sage">
                <span className="font-display text-2xl font-light">
                  <span className="link-line group-hover:bg-size-[100%_1px]">{l.label}</span>
                </span>
                <span className="mt-3 block text-sm leading-6 text-muted">{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Commonly used destinations, so wording stays consistent across pages.
export const links = {
  fryingPans: {
    href: "/collections/frying-pans",
    label: "Non-Stick Frying Pans",
    text: "Ceramic and stainless steel frying pans, free from PTFE and PFAS.",
  },
  pots: {
    href: "/collections/pots-casseroles",
    label: "Cooking Pots & Casseroles",
    text: "Ceramic casseroles for stews, soups and slow Sunday braises.",
  },
  tableware: {
    href: "/collections/tableware",
    label: "Ceramic Cups & Tableware",
    text: "Thick-walled ceramic cappuccino cups with saucers.",
  },
  ceramic: {
    href: "/why-pfas-free",
    label: "Ceramic vs Teflon",
    text: "What PFAS are and how ceramic cookware compares with Teflon.",
  },
  nonStickGuide: {
    href: "/journal/non-stick-pans-without-teflon-guide",
    label: "Non-Stick Pans Without Teflon",
    text: "Our buyer's guide to ceramic, honeycomb and stainless steel pans.",
  },
  inductionGuide: {
    href: "/journal/best-cookware-for-induction-hobs",
    label: "Cookware for Induction Hobs",
    text: "What makes a pan induction-ready, and what to look for.",
  },
  burntPan: {
    href: "/journal/how-to-clean-a-burnt-pan",
    label: "How to Clean a Burnt Pan",
    text: "Restore ceramic and stainless steel pans safely.",
  },
  faq: {
    href: "/faq",
    label: "Frequently Asked Questions",
    text: "Induction, oven use, care, payment, delivery and returns.",
  },
  delivery: {
    href: "/delivery",
    label: "Delivery & Returns",
    text: "Complimentary delivery in Malta over €50, Gozo delivery and 14-day returns.",
  },
  trade: {
    href: "/trade",
    label: "Trade & Hospitality",
    text: "Preferential pricing for restaurants, hotels and caterers in Malta.",
  },
} satisfies Record<string, RelatedLink>;
