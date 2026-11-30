import { shop } from "@/lib/shop";
import { isNewsletterConfigured } from "@/lib/shopify";
import { NewsletterForm } from "./NewsletterForm";

// Shown above the footer on every page once the Shopify admin token is set.
export function NewsletterSection() {
  if (!isNewsletterConfigured()) return null;
  return (
    <section className="bg-sage-deep">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-8 lg:grid-cols-2">
        <div data-reveal>
          <p className="eyebrow text-accent">The Sana Kitchen Letter</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight sm:text-5xl">
            {shop.welcomeDiscount}% off your first order
          </h2>
          <p className="mt-4 max-w-md leading-7 text-muted">
            Subscribe for new arrivals, seasonal recipes and care advice, and
            receive {shop.welcomeDiscount}% off your first order.
          </p>
        </div>
        <div data-reveal className="[--delay:150ms]">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
