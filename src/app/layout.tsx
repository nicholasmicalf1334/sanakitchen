import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import { ViewTransition } from "react";
import { CartProvider } from "@/components/cart/CartProvider";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { NewsletterSection } from "@/components/newsletter/NewsletterSection";
import { JsonLd } from "@/components/JsonLd";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { shop } from "@/lib/shop";
import { isShopifyConfigured } from "@/lib/shopify";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(shop.url),
  title: {
    default: "Ceramic Non-Stick Pots & Pans in Malta | Sana Kitchen",
    template: "%s | Sana Kitchen",
  },
  description:
    "Shop PFAS-free, Teflon-free ceramic frying pans, pots and casseroles, designed in Germany. Induction-ready and dishwasher-safe. Free delivery in Malta over €50.",
  openGraph: {
    siteName: shop.name,
    locale: "en_MT",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// Business identity for search engines and AI assistants.
const organization = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": `${shop.url}/#organization`,
  name: shop.name,
  legalName: shop.legalName,
  url: shop.url,
  logo: `${shop.url}/icon.svg`,
  slogan: shop.tagline,
  description:
    "Online shop for German-designed, PFAS-free ceramic and stainless steel cookware, delivering across Malta and Gozo.",
  email: shop.email,
  telephone: `+${shop.whatsapp}`,
  vatID: shop.vatNumber,
  areaServed: [
    { "@type": "Country", name: "Malta" },
    { "@type": "Place", name: "Gozo" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: shop.email,
    telephone: `+${shop.whatsapp}`,
    areaServed: "MT",
    availableLanguage: ["English", "Maltese"],
  },
  hasMerchantReturnPolicy: {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "MT",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 14,
    returnMethod: "https://schema.org/ReturnByMail",
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${shop.url}/#website`,
  name: shop.name,
  url: shop.url,
  inLanguage: "en-MT",
  publisher: { "@id": `${shop.url}/#organization` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-MT"
      className={`${geistSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={organization} />
        <JsonLd data={website} />
        <CartProvider enabled={isShopifyConfigured()}>
          <SiteHeader />
          <main className="flex-1">
            {/* Crossfades page content on navigation; product images morph (see ProductCard). */}
            <ViewTransition>{children}</ViewTransition>
          </main>
          <NewsletterSection />
          <SiteFooter />
        </CartProvider>
        <RevealOnScroll />
        <CookieConsent
          gaId={process.env.NEXT_PUBLIC_GA_ID}
          pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID}
        />
      </body>
    </html>
  );
}
