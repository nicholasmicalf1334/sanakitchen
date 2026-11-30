import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { shop } from "@/lib/shop";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Sana Kitchen collects, uses and protects your personal data when you shop with us online in Malta, including cookies, newsletter and your GDPR rights.",
  path: "/privacy",
});

// A plain-language starting point. Have it reviewed before going live.
const sections = [
  {
    title: "Who We Are",
    body: `${shop.legalName} (“Sana Kitchen”, “we”) is the controller of the personal data described in this policy. You can contact us at ${shop.email} or ${shop.phoneDisplay}.`,
  },
  {
    title: "What We Collect",
    body: "When you contact us or place an order, we collect the details you provide: your name, phone number, email address, delivery address and the products you order. We do not store card details; card payments are handled by our payment provider.",
  },
  {
    title: "How We Use It",
    body: "We use your details only to respond to enquiries, process and deliver orders, handle returns and meet our legal and accounting obligations. We do not sell your data or use it for marketing without your consent.",
  },
  {
    title: "Sharing",
    body: "We share data only where necessary to fulfil your order, for example with delivery or payment providers, or where required by law. Messages sent via WhatsApp are also subject to WhatsApp’s own privacy policy.",
  },
  {
    title: "Cookies",
    body: "We use essential cookies to operate the shop, such as remembering the contents of your bag. With your consent, we also use analytics cookies (Google Analytics and Meta) to understand how the site is used. You can change your choice at any time using “Cookie Settings” in the footer.",
  },
  {
    title: "Newsletter",
    body: "If you subscribe to our newsletter, we store your email address and send you news, offers and recipes. You can unsubscribe at any time using the link in every email.",
  },
  {
    title: "Retention",
    body: "We keep order records for as long as required by Maltese tax and accounting law, and enquiry correspondence for no longer than necessary.",
  },
  {
    title: "Your Rights",
    body: "Under the GDPR you may request access to, correction of or deletion of your personal data, and object to or restrict its processing. Contact us to exercise these rights. You may also lodge a complaint with the Information and Data Protection Commissioner (IDPC) in Malta.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-sage px-4 py-24 text-center sm:px-8">
        <p className="eyebrow animate-rise text-accent">Client Care</p>
        <h1 className="animate-rise mt-5 [--delay:120ms] font-display text-6xl font-light">Privacy Policy</h1>
      </section>

      <div className="mx-auto max-w-2xl space-y-12 px-4 py-24 sm:px-8">
        {sections.map((s) => (
          <div key={s.title} data-reveal>
            <h2 className="font-display text-3xl font-light">{s.title}</h2>
            <p className="mt-4 leading-8 text-nero/75">{s.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}
