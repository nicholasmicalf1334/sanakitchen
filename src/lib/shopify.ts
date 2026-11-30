import "server-only";
import {
  categories,
  type Category,
  type Product,
  type ProductArt,
  type ProductImage,
} from "./shop";

// Shopify Storefront API client. The shop switches from the built-in catalogue
// to Shopify as soon as both environment variables are set (see .env.example).
const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
const adminToken = process.env.SHOPIFY_ADMIN_TOKEN;
const API_VERSION = "2026-07";

export function isShopifyConfigured() {
  return Boolean(domain && token);
}

async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token!,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(`Shopify request failed: ${JSON.stringify(json.errors ?? res.status)}`);
  }
  return json.data as T;
}

/* ---------- Products ---------- */

// Editorial fields are stored as product metafields in the "sano" namespace,
// so they can be edited in the Shopify admin.
const PRODUCT_FIELDS = `
  handle
  title
  vendor
  productType
  description
  availableForSale
  seo { title description }
  featuredImage { url altText width height }
  images(first: 10) { nodes { url altText width height } }
  priceRange { minVariantPrice { amount } }
  options(first: 10) { name optionValues { name swatch { color } } }
  variants(first: 100) {
    nodes {
      id
      title
      availableForSale
      price { amount }
      selectedOptions { name value }
      image { url altText width height }
    }
  }
  metafields(identifiers: [
    { namespace: "sano", key: "short" }
    { namespace: "sano", key: "perfect_for" }
    { namespace: "sano", key: "features" }
    { namespace: "sano", key: "specs" }
    { namespace: "sano", key: "art" }
    { namespace: "sano", key: "badge" }
    { namespace: "reviews", key: "rating" }
    { namespace: "reviews", key: "rating_count" }
  ]) { namespace key value }
`;

type ShopifyImage = { url: string; altText: string | null; width: number; height: number };

type ShopifyProduct = {
  handle: string;
  title: string;
  vendor: string;
  productType: string;
  description: string;
  availableForSale: boolean;
  seo: { title: string | null; description: string | null };
  featuredImage: ShopifyImage | null;
  images: { nodes: ShopifyImage[] };
  priceRange: { minVariantPrice: { amount: string } };
  options: { name: string; optionValues: { name: string; swatch: { color: string | null } | null }[] }[];
  variants: {
    nodes: {
      id: string;
      title: string;
      availableForSale: boolean;
      price: { amount: string };
      selectedOptions: { name: string; value: string }[];
      image: ShopifyImage | null;
    }[];
  };
  metafields: ({ namespace: string; key: string; value: string } | null)[];
};

function toImage(image: ShopifyImage | null, fallbackAlt: string): ProductImage | undefined {
  return image
    ? { url: image.url, alt: image.altText ?? fallbackAlt, width: image.width, height: image.height }
    : undefined;
}

function parseJson<T>(value: string | undefined, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function toCategory(productType: string): Category {
  const type = productType.trim().toLowerCase();
  const match = (Object.keys(categories) as Category[]).find(
    (c) => c === type || categories[c].label.toLowerCase() === type,
  );
  return match ?? "pans";
}

const defaultArt: Record<Category, ProductArt> = { pans: "pan", pots: "casserole", cups: "cup" };

function toProduct(p: ShopifyProduct): Product {
  const meta = Object.fromEntries(
    p.metafields.filter((m) => m !== null).map((m) => [`${m.namespace}.${m.key}`, m.value]),
  );
  const category = toCategory(p.productType);
  const rating = parseJson<{ value?: string } | null>(meta["reviews.rating"], null);
  const ratingCount = Number(meta["reviews.rating_count"] ?? 0);
  return {
    slug: p.handle,
    name: p.title,
    brand: p.vendor,
    category,
    art: (meta["sano.art"] as ProductArt) || defaultArt[category],
    price: Number(p.priceRange.minVariantPrice.amount),
    short: meta["sano.short"] ?? "",
    description: p.description,
    specs: parseJson(meta["sano.specs"], []),
    features: parseJson(meta["sano.features"], []),
    perfectFor: meta["sano.perfect_for"] ?? "",
    badge: meta["sano.badge"] || undefined,
    seoTitle: p.seo.title ?? undefined,
    seoDescription: p.seo.description ?? undefined,
    available: p.availableForSale,
    image: toImage(p.featuredImage, p.title),
    images: p.images.nodes.map((img) => toImage(img, p.title)!),
    // Shopify gives single-variant products a "Title / Default Title" option; skip it.
    options: p.options
      .filter((o) => o.optionValues.length > 1)
      .map((o) => ({
        name: o.name,
        values: o.optionValues.map((v) => ({ name: v.name, swatch: v.swatch?.color ?? undefined })),
      })),
    variants: p.variants.nodes.map((v) => ({
      id: v.id,
      title: v.title,
      price: Number(v.price.amount),
      available: v.availableForSale,
      selectedOptions: v.selectedOptions,
      image: toImage(v.image, p.title),
    })),
    rating:
      rating?.value && ratingCount > 0 ? { value: Number(rating.value), count: ratingCount } : undefined,
  };
}

export async function fetchShopifyProducts(): Promise<Product[]> {
  const data = await storefront<{ products: { nodes: ShopifyProduct[] } }>(
    `query Products { products(first: 100, sortKey: CREATED_AT) { nodes { ${PRODUCT_FIELDS} } } }`,
  );
  return data.products.nodes.map(toProduct);
}

/* ---------- Journal (Shopify blog with the handle "journal") ---------- */

export type ShopifyArticle = {
  handle: string;
  title: string;
  excerpt: string | null;
  contentHtml: string;
  publishedAt: string;
  image: ShopifyImage | null;
};

export async function fetchShopifyArticles(): Promise<ShopifyArticle[]> {
  const data = await storefront<{ blog: { articles: { nodes: ShopifyArticle[] } } | null }>(
    `query Journal {
      blog(handle: "journal") {
        articles(first: 100, sortKey: PUBLISHED_AT, reverse: true) {
          nodes { handle title excerpt contentHtml publishedAt image { url altText width height } }
        }
      }
    }`,
  );
  return data.blog?.articles.nodes ?? [];
}

/* ---------- Newsletter (Shopify Admin API) ---------- */

export function isNewsletterConfigured() {
  return Boolean(domain && adminToken);
}

async function admin<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`https://${domain}/admin/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": adminToken! },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(`Shopify admin request failed: ${JSON.stringify(json.errors ?? res.status)}`);
  }
  return json.data as T;
}

const SUBSCRIBED = { marketingState: "SUBSCRIBED", marketingOptInLevel: "SINGLE_OPT_IN" };

// Adds the email to Shopify's customer list as subscribed to marketing. Shopify
// Email's welcome automation then sends the welcome discount code.
export async function subscribeToNewsletter(email: string) {
  const created = await admin<{
    customerCreate: { customer: { id: string } | null; userErrors: { field: string[] | null; message: string }[] };
  }>(
    `mutation Subscribe($input: CustomerInput!) {
      customerCreate(input: $input) { customer { id } userErrors { field message } }
    }`,
    { input: { email, emailMarketingConsent: SUBSCRIBED, tags: ["newsletter"] } },
  );
  if (created.customerCreate.customer) return;

  // Existing customer: update their marketing consent instead.
  const found = await admin<{ customers: { nodes: { id: string }[] } }>(
    `query Find($query: String!) { customers(first: 1, query: $query) { nodes { id } } }`,
    { query: `email:${JSON.stringify(email)}` },
  );
  const customerId = found.customers.nodes[0]?.id;
  if (!customerId) {
    throw new Error(created.customerCreate.userErrors.map((e) => e.message).join(", "));
  }
  await admin(
    `mutation Consent($input: CustomerEmailMarketingConsentUpdateInput!) {
      customerEmailMarketingConsentUpdate(input: $input) { userErrors { message } }
    }`,
    { input: { customerId, emailMarketingConsent: SUBSCRIBED } },
  );
}

/* ---------- Cart ---------- */

export type CartLine = {
  id: string;
  quantity: number;
  title: string;
  variantTitle?: string;
  handle: string;
  image?: string;
  lineTotal: number;
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  subtotal: number;
  lines: CartLine[];
};

const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost { subtotalAmount { amount } }
  lines(first: 50) {
    nodes {
      id
      quantity
      cost { totalAmount { amount } }
      merchandise {
        ... on ProductVariant {
          title
          image { url }
          product { title handle featuredImage { url } }
        }
      }
    }
  }
`;

type ShopifyCart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: { amount: string } };
  lines: {
    nodes: {
      id: string;
      quantity: number;
      cost: { totalAmount: { amount: string } };
      merchandise: {
        title: string;
        image: { url: string } | null;
        product: { title: string; handle: string; featuredImage: { url: string } | null };
      };
    }[];
  };
};

function toCart(c: ShopifyCart): Cart {
  return {
    id: c.id,
    checkoutUrl: c.checkoutUrl,
    totalQuantity: c.totalQuantity,
    subtotal: Number(c.cost.subtotalAmount.amount),
    lines: c.lines.nodes.map((l) => ({
      id: l.id,
      quantity: l.quantity,
      title: l.merchandise.product.title,
      variantTitle: l.merchandise.title === "Default Title" ? undefined : l.merchandise.title,
      handle: l.merchandise.product.handle,
      image: l.merchandise.image?.url ?? l.merchandise.product.featuredImage?.url,
      lineTotal: Number(l.cost.totalAmount.amount),
    })),
  };
}

type CartPayload = { cart: ShopifyCart | null; userErrors: { message: string }[] };

function unwrap(payload: CartPayload): Cart {
  if (payload.userErrors.length || !payload.cart) {
    throw new Error(payload.userErrors.map((e) => e.message).join(", ") || "Cart error");
  }
  return toCart(payload.cart);
}

export async function fetchCart(cartId: string): Promise<Cart | null> {
  const data = await storefront<{ cart: ShopifyCart | null }>(
    `query Cart($id: ID!) { cart(id: $id) { ${CART_FIELDS} } }`,
    { id: cartId },
  );
  return data.cart ? toCart(data.cart) : null;
}

export async function createCart(variantId: string, quantity: number): Promise<Cart> {
  const data = await storefront<{ cartCreate: CartPayload }>(
    `mutation Create($lines: [CartLineInput!]!) {
      cartCreate(input: { lines: $lines }) { cart { ${CART_FIELDS} } userErrors { message } }
    }`,
    { lines: [{ merchandiseId: variantId, quantity }] },
  );
  return unwrap(data.cartCreate);
}

export async function addCartLine(cartId: string, variantId: string, quantity: number): Promise<Cart> {
  const data = await storefront<{ cartLinesAdd: CartPayload }>(
    `mutation Add($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { message } }
    }`,
    { cartId, lines: [{ merchandiseId: variantId, quantity }] },
  );
  return unwrap(data.cartLinesAdd);
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
  const data = await storefront<{ cartLinesUpdate: CartPayload }>(
    `mutation Update($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { message } }
    }`,
    { cartId, lines: [{ id: lineId, quantity }] },
  );
  return unwrap(data.cartLinesUpdate);
}

export async function removeCartLine(cartId: string, lineId: string): Promise<Cart> {
  const data = await storefront<{ cartLinesRemove: CartPayload }>(
    `mutation Remove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ${CART_FIELDS} } userErrors { message } }
    }`,
    { cartId, lineIds: [lineId] },
  );
  return unwrap(data.cartLinesRemove);
}
