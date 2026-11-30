import { getArticles } from "@/lib/journal";
import { getProducts } from "@/lib/products";
import { shop } from "@/lib/shop";
import { HeaderChrome } from "./header/HeaderChrome";
import { CollectionPanel, ContactPanel, JournalPanel } from "./header/MenuPanels";

const left = [
  { href: "/shop", label: "Collection" },
  { href: "/why-pfas-free", label: "The Ceramic Difference" },
  { href: "/journal", label: "Journal" },
];

const right = [
  { href: "/trade", label: "Trade" },
  { href: "/contact", label: "Contact" },
  // Shopify's hosted customer account (order history, addresses), once set.
  ...(shop.accountUrl ? [{ href: shop.accountUrl, label: "Account" }] : []),
];

const announcements = [
  `Complimentary delivery across Malta on orders over €${shop.freeDeliveryFrom}`,
  "Designed in Germany",
  "Free from PTFE & PFAS",
  "Dishwasher-safe",
  "Delivery to Gozo available",
  "Secure online checkout",
];

export async function SiteHeader() {
  const [products, articles] = await Promise.all([getProducts(), getArticles()]);
  return (
    <HeaderChrome
      items={[...left, ...right]}
      panels={{
        "/shop": <CollectionPanel products={products} />,
        "/journal": <JournalPanel articles={articles.slice(0, 2)} />,
        "/contact": <ContactPanel />,
      }}
      announcements={announcements}
      contact={{
        phone: shop.phoneDisplay,
        tel: `+${shop.whatsapp}`,
        email: shop.email,
        whatsapp: shop.whatsapp,
      }}
    />
  );
}
