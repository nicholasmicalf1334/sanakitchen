# Sana Kitchen

Online shop for Sana Kitchen (sanakitchen.com): German-designed, PFAS-free
ceramic cookware, delivered across Malta and Gozo. Built with
[Next.js](https://nextjs.org) (App Router), TypeScript and Tailwind CSS v4,
with Shopify as the shop backend.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: fill in to connect Shopify
npm run dev
```

Open http://localhost:3000. Without Shopify settings the site runs on the
built-in catalogue, with ordering by WhatsApp and email.

## Scripts

| Command         | What it does               |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm start`     | Serve the production build |
| `npm run lint`  | Lint with ESLint           |

## How it fits together

- **Shopify** holds products, stock, orders, payments, customers and the
  Journal blog. `src/lib/shopify.ts` talks to its Storefront and Admin APIs;
  checkout happens on Shopify.
- `src/lib/shop.ts`: shop details (contact, VAT, delivery), categories and
  the built-in catalogue used until Shopify is connected.
- `src/lib/products.ts`, `src/lib/journal.ts`, `src/lib/reviews.ts`: cached
  data loaders. The Shopify webhook at `/api/revalidate` refreshes them.
- `src/app/`: pages (home, shop, product, Journal, FAQ, trade, delivery,
  contact, privacy), share images, sitemap and robots.
- `src/components/`: header, footer, bag, product detail, newsletter and
  cookie consent.

All settings and API keys are listed in `.env.example`.
