import { shop } from "@/lib/shop";
import { HeaderChrome } from "./header/HeaderChrome";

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

export function SiteHeader() {
  return (
    <HeaderChrome
      left={left}
      right={right}
      announcements={announcements}
      tagline={shop.tagline}
      contact={{
        phone: shop.phoneDisplay,
        tel: `+${shop.whatsapp}`,
        email: shop.email,
      }}
    />
  );
}
