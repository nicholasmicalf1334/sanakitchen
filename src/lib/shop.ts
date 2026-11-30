// Shop details shown across the site. Replace the placeholder contact
// details below with the real ones before going live.
export const shop = {
  name: "Sana Kitchen",
  url: "https://sanakitchen.com",
  tagline: "Quality cookware. Healthier cooking.",
  // International format without "+" or spaces, used for WhatsApp links.
  whatsapp: "35699000000",
  phoneDisplay: "+356 9900 0000",
  email: "hello@sanakitchen.com",
  // Legal entity and VAT number, shown in the footer as Maltese e-commerce law requires.
  legalName: "Sana Kitchen Ltd",
  vatNumber: "MT00000000",
  // Online-only for now: this is the company's registered address, not a shop.
  registeredAddress: ["Registered office address", "Malta"],
  // When enquiries by phone, WhatsApp and email are answered.
  hours: [
    { days: "Monday – Friday", time: "9:00 – 18:00" },
    { days: "Saturday", time: "9:00 – 13:00" },
  ],
  freeDeliveryFrom: 50,
  // Welcome discount for newsletter subscribers. Create the matching code in
  // Shopify (Discounts) and send it with a Shopify Email welcome automation.
  welcomeDiscount: 10,
  // Optional media, added once you have photos and video. Put files in
  // public/media/ and set the paths here; until then the drawings are shown.
  media: {
    // Short muted loop for the home page hero (MP4), with a still poster image.
    heroVideo: "/media/sana-hero.mp4",
    heroPoster: "/media/sana-hero-poster.jpg",
    // "Shop the Look": a lifestyle photo with product hotspots. x and y are
    // percentages from the top-left corner of the photo.
    look: {
      image: "",
      alt: "Sana Kitchen ceramic cookware on a Maltese kitchen table",
      hotspots: [
        { slug: "honeycomb-frying-pan-26cm", x: 30, y: 58 },
        { slug: "honeycomb-casserole-3l", x: 66, y: 40 },
        { slug: "cappuccino-cups-set-of-4", x: 82, y: 72 },
      ],
    },
  },
  // Instagram username without "@", e.g. "sanakitchen.mt". Posts are image
  // files in public/media/instagram/ listed here; the section shows once set.
  instagram: {
    handle: "",
    posts: [] as { image: string; alt: string }[],
  },
  // Shopify customer account page (Settings → Customer accounts), e.g.
  // https://shopify.com/12345678/account. The Account link appears once set.
  accountUrl: process.env.NEXT_PUBLIC_SHOPIFY_ACCOUNT_URL ?? "",
};

export type Category = "pans" | "pots" | "cups";

type CategoryInfo = {
  label: string;
  blurb: string;
  // Landing page at /collections/[slug], written for search.
  slug: string;
  seoTitle: string;
  seoDescription: string;
  heading: string;
  intro: string[];
  faqs: { q: string; a: string }[];
};

export const categories: Record<Category, CategoryInfo> = {
  pans: {
    label: "Frying Pans",
    blurb: "Ceramic and pure stainless steel, made without PTFE or PFAS.",
    slug: "frying-pans",
    seoTitle: "Non-Stick & Stainless Frying Pans in Malta",
    seoDescription:
      "Shop non-stick ceramic and uncoated stainless steel frying pans in Malta. PFAS-free, Teflon-free, induction-ready and dishwasher-safe. Free delivery over €50.",
    heading: "Non-Stick Frying Pans",
    intro: [
      "Our frying pans are designed in Germany for everyday cooking without compromise. Choose a ceramic non-stick frying pan for effortless release, made entirely without PTFE (Teflon) or PFAS, or an uncoated stainless steel pan for searing and high-heat cooking with nothing to wear away.",
      "Every pan works on induction, gas, electric and ceramic hobs, is dishwasher-safe and is delivered across Malta and Gozo, with complimentary delivery in Malta on orders over €50.",
    ],
    faqs: [
      {
        q: "Which frying pan is best for a healthier kitchen?",
        a: "A ceramic non-stick frying pan gives easy release without PTFE (Teflon) or PFAS. If you prefer no coating at all, an uncoated stainless steel pan is an excellent choice for searing and sauces.",
      },
      {
        q: "Do your frying pans work on induction?",
        a: "Yes. All of our frying pans are suitable for induction, gas, electric and ceramic hobs.",
      },
      {
        q: "Are the frying pans dishwasher-safe?",
        a: "Yes, every frying pan is dishwasher-safe. Washing ceramic pans by hand with a soft sponge keeps the surface at its best for longer.",
      },
      {
        q: "What size frying pan should I choose?",
        a: "A 24 cm pan suits eggs and meals for one or two, a 26 cm pan is the most versatile everyday size, and a 32 cm pan with a high rim is ideal for family portions and sauces.",
      },
    ],
  },
  pots: {
    label: "Casseroles",
    blurb: "For slow braises and long Sunday lunches.",
    slug: "pots-casseroles",
    seoTitle: "Cooking Pots & Casseroles in Malta, PFAS-Free",
    seoDescription:
      "Ceramic casserole pots for stews, soups and slow braises. PFAS-free and Teflon-free, induction-ready, oven- and dishwasher-safe. Delivered across Malta and Gozo.",
    heading: "Cooking Pots & Casseroles",
    intro: [
      "From a slow stuffat tal-fenek to a pot of kawlata, a good casserole is the heart of the Maltese kitchen. Our cooking pots combine a multi-layer base for even, energy-efficient heat with a scratch-resistant ceramic surface made without PTFE or PFAS.",
      "Each pot is suitable for induction and every other hob, comes with a glass lid and is dishwasher-safe. We deliver across Malta and Gozo.",
    ],
    faqs: [
      {
        q: "Can I use the casserole on induction?",
        a: "Yes. Our casseroles have a five-layer base that works on induction, gas, electric and ceramic hobs.",
      },
      {
        q: "Is the ceramic coating free from PFAS?",
        a: "Yes. The honeycomb ceramic surface is made without PTFE (Teflon) or any other PFAS.",
      },
      {
        q: "What can I cook in a 3-litre casserole?",
        a: "A 3-litre casserole is ideal for stews, soups, sauces and braises for around four people.",
      },
    ],
  },
  cups: {
    label: "Tableware",
    blurb: "Thick-walled ceramic, made for the daily coffee ritual.",
    slug: "tableware",
    seoTitle: "Ceramic Coffee & Cappuccino Cups in Malta",
    seoDescription:
      "Thick-walled ceramic cappuccino and coffee cups with saucers, designed in Germany. Dishwasher-safe, delivered across Malta and Gozo.",
    heading: "Ceramic Cups & Tableware",
    intro: [
      "Thick-walled ceramic cups that keep your coffee warm for longer, finished in a soft matte glaze and designed in Germany. Each set comes with matching saucers and is dishwasher-safe.",
      "Delivered across Malta and Gozo, with complimentary delivery in Malta on orders over €50.",
    ],
    faqs: [
      {
        q: "Why choose thick-walled ceramic cups?",
        a: "Thick ceramic walls retain heat, so your cappuccino or coffee stays at its ideal temperature for longer.",
      },
      {
        q: "Are the cups dishwasher-safe?",
        a: "Yes, both the cups and saucers are dishwasher-safe.",
      },
    ],
  },
};

export function categoryBySlug(slug: string) {
  return (Object.keys(categories) as Category[]).find((c) => categories[c].slug === slug);
}

export type ProductArt = "pan" | "honeycomb" | "steel" | "casserole" | "cup";

export type ProductImage = { url: string; alt: string; width: number; height: number };

// One purchasable combination of options, e.g. "24 cm / Black".
export type ProductVariant = {
  id: string;
  title: string;
  price: number;
  available: boolean;
  selectedOptions: { name: string; value: string }[];
  image?: ProductImage;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: Category;
  art: ProductArt;
  // Prices in EUR including Maltese VAT.
  price: number;
  short: string;
  description: string;
  specs: { label: string; value: string }[];
  features: string[];
  perfectFor: string;
  // Search title/description; from Shopify's SEO fields when connected.
  seoTitle?: string;
  seoDescription?: string;
  // Small label on the product image, e.g. "Best Seller" or "New".
  badge?: string;
  available: boolean;
  // The fields below come from Shopify; the built-in catalogue leaves them empty.
  image?: ProductImage;
  // All product photos, in Shopify's order. The second is used as the hover
  // image on product cards, so make it a lifestyle shot.
  images: ProductImage[];
  // Options with more than one value, e.g. Size or Colour (swatch is a CSS colour).
  options: { name: string; values: { name: string; swatch?: string }[] }[];
  variants: ProductVariant[];
  // Average star rating, synced into Shopify by the reviews app.
  rating?: { value: number; count: number };
};

// Built-in catalogue, used until a Shopify store is connected (see src/lib/shopify.ts).
export const localProducts: Product[] = [
  {
    slug: "ceramic-frying-pan-24cm",
    seoTitle: "Ceramic Non-Stick Frying Pan 24 cm, PFAS-Free",
    seoDescription:
      "Ceramic non-stick frying pan, 24 cm, free from PTFE (Teflon) and PFAS. Induction-ready, oven-safe to 250 °C and dishwasher-safe. Delivered across Malta.",
    name: "Ceramic Frying Pan",
    brand: "Morleos",
    category: "pans",
    art: "pan",
    price: 49.9,
    short: "24 cm · PFAS-free ceramic",
    description:
      "An everyday pan with a smooth ceramic surface. It is naturally non-stick without PTFE (Teflon) or any PFAS, so delicate food releases cleanly. Suitable for every hob, including induction, oven-safe up to 250 °C and dishwasher-safe.",
    specs: [
      { label: "Diameter", value: "24 cm" },
      { label: "Surface", value: "Ceramic, free from PTFE and PFAS" },
      { label: "Hobs", value: "Induction, gas, electric, ceramic" },
      { label: "Oven", value: "Up to 250 °C" },
      { label: "Care", value: "Dishwasher-safe" },
    ],
    features: [
      "Ceramic non-stick surface",
      "Free from PTFE and PFAS",
      "Every hob, including induction",
      "Oven-safe to 250 °C",
      "Dishwasher-safe",
    ],
    perfectFor: "Delicate eggs, omelettes and fresh ftira fillings.",
    available: true,
    options: [],
    variants: [],
    images: [],
  },
  {
    slug: "honeycomb-frying-pan-26cm",
    badge: "Best Seller",
    seoTitle: "Honeycomb Non-Stick Frying Pan 26 cm",
    seoDescription:
      "Scratch-resistant honeycomb frying pan, 26 cm, with a PFAS-free ceramic surface. Metal-utensil safe, induction-ready and dishwasher-safe. Delivered in Malta.",
    name: "Honeycomb Ceramic Pan",
    brand: "Morleos",
    category: "pans",
    art: "honeycomb",
    price: 54.9,
    short: "26 cm · Stainless honeycomb over ceramic",
    description:
      "A raised stainless steel honeycomb protects the ceramic surface beneath it, making it suitable for metal utensils and ideal for high-heat searing. Non-stick, free from PTFE and PFAS, and suitable for every hob.",
    specs: [
      { label: "Diameter", value: "26 cm" },
      { label: "Surface", value: "Stainless steel honeycomb over ceramic" },
      { label: "Free from", value: "PTFE and PFAS" },
      { label: "Hobs", value: "Induction, gas, electric, ceramic" },
      { label: "Care", value: "Dishwasher-safe" },
    ],
    features: [
      "Scratch-resistant honeycomb",
      "Ceramic non-stick surface",
      "Free from PTFE and PFAS",
      "Suitable for metal utensils",
      "Dishwasher-safe",
    ],
    perfectFor: "Lampuki fillets and Maltese sausage, seared to a golden finish.",
    available: true,
    options: [],
    variants: [],
    images: [],
  },
  {
    slug: "stainless-steel-pan-32cm",
    seoTitle: "Stainless Steel Frying Pan 32 cm, Uncoated",
    seoDescription:
      "Uncoated stainless steel frying pan, 32 cm, with a high rim. PFAS-free by design, induction-ready, oven-safe to 400 °C and dishwasher-safe. Delivered in Malta.",
    name: "Stainless Steel Pan",
    brand: "Morleos",
    category: "pans",
    art: "steel",
    price: 59.9,
    short: "32 cm · Uncoated, high rim",
    description:
      "Pure, uncoated stainless steel for those who prefer no coating at all. A generous 32 cm with a high rim for sauces and family portions, even heat on induction, and oven-safe to 400 °C. Built for decades of daily use.",
    specs: [
      { label: "Diameter", value: "32 cm" },
      { label: "Material", value: "Stainless steel, uncoated" },
      { label: "Hobs", value: "Induction, gas, electric, ceramic" },
      { label: "Oven", value: "Up to 400 °C" },
      { label: "Care", value: "Dishwasher-safe" },
    ],
    features: [
      "Uncoated: nothing to wear away",
      "High rim for sauces",
      "Oven-safe to 400 °C",
      "Every hob, including induction",
      "Dishwasher-safe",
    ],
    perfectFor: "Bragioli, pan sauces and generous family dishes.",
    available: true,
    options: [],
    variants: [],
    images: [],
  },
  {
    slug: "honeycomb-casserole-3l",
    seoTitle: "Ceramic Casserole Pot 3 L, PFAS-Free",
    seoDescription:
      "3-litre ceramic casserole pot with glass lid and five-layer induction base. PFAS-free, Teflon-free and dishwasher-safe. Ideal for stews. Delivered across Malta.",
    name: "Ceramic Casserole",
    brand: "Morleos",
    category: "pots",
    art: "casserole",
    price: 59.9,
    short: "3 L · Honeycomb ceramic, glass lid",
    description:
      "A 3-litre casserole built in five layers for even, efficient heat. The honeycomb ceramic surface resists scratches and releases food easily, while the flat glass lid lets you watch a slow braise without lifting it.",
    specs: [
      { label: "Capacity", value: "3 litres" },
      { label: "Dimensions", value: "Ø 20 × 10 cm" },
      { label: "Weight", value: "1.6 kg" },
      { label: "Construction", value: "Five-layer, induction-ready" },
      { label: "Lid", value: "Flat tempered glass" },
      { label: "Care", value: "Dishwasher-safe" },
    ],
    features: [
      "Honeycomb ceramic surface",
      "Five-layer body for even heat",
      "Glass lid included",
      "Suitable for induction",
      "Dishwasher-safe",
    ],
    perfectFor: "Stuffat tal-fenek, kawlata and slow Sunday sauces.",
    available: true,
    options: [],
    variants: [],
    images: [],
  },
  {
    slug: "cappuccino-cups-set-of-4",
    seoTitle: "Ceramic Cappuccino Cups, Set of 4",
    seoDescription:
      "Set of four 200 ml thick-walled ceramic cappuccino cups with saucers in matte cream. Dishwasher-safe, designed in Germany. Delivered across Malta and Gozo.",
    name: "Cappuccino Cups",
    brand: "Muvell",
    category: "cups",
    art: "cup",
    price: 29.9,
    short: "Set of four · Matte cream ceramic",
    description:
      "Four 200 ml cappuccino cups with matching saucers in a soft matte cream. The thick ceramic walls retain heat, keeping each cappuccino at its ideal temperature for longer.",
    specs: [
      { label: "Capacity", value: "200 ml each" },
      { label: "Set", value: "Four cups, four saucers" },
      { label: "Material", value: "Thick-walled ceramic" },
      { label: "Finish", value: "Matte cream" },
      { label: "Care", value: "Dishwasher-safe" },
    ],
    features: [
      "Thick walls retain heat",
      "Matching saucers",
      "Matte cream glaze",
      "Dishwasher-safe",
    ],
    perfectFor: "The Sunday morning cappuccino, served with a fresh qassata.",
    available: true,
    options: [],
    variants: [],
    images: [],
  },
];

export function formatPrice(eur: number) {
  return new Intl.NumberFormat("en-MT", {
    style: "currency",
    currency: "EUR",
  }).format(eur);
}

export function whatsappLink(message: string) {
  return `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Product questions for the product page and its FAQPage structured data,
// derived from the product's own details so each page's answers are specific.
export function productFaqs(product: Product): { q: string; a: string }[] {
  const spec = (label: string) => product.specs.find((s) => s.label === label)?.value;
  const faqs: { q: string; a: string }[] = [];
  if (product.category !== "cups") {
    faqs.push({
      q: `Is the ${product.name} free from PFAS and Teflon?`,
      a:
        product.art === "steel"
          ? "Yes. It is uncoated stainless steel, so there is no PTFE (Teflon) or any other PFAS."
          : "Yes. Its ceramic non-stick surface is made without PTFE (Teflon) or any other PFAS.",
    });
    faqs.push({
      q: `Does the ${product.name} work on induction?`,
      a: `Yes. It is suitable for ${spec("Hobs")?.toLowerCase() ?? "induction, gas, electric and ceramic"} hobs.`,
    });
  }
  const oven = spec("Oven");
  if (oven) faqs.push({ q: `Is the ${product.name} oven-safe?`, a: `Yes, it is oven-safe ${oven.toLowerCase()}.` });
  if (spec("Care")?.toLowerCase().includes("dishwasher")) {
    faqs.push({
      q: `Is the ${product.name} dishwasher-safe?`,
      a:
        product.category === "cups"
          ? "Yes, the cups and saucers are dishwasher-safe."
          : "Yes. To keep the surface at its best for longer, we recommend washing by hand with a soft sponge.",
    });
  }
  faqs.push({
    q: "How quickly will it be delivered in Malta?",
    a: `Usually within one to two working days in Malta, and two to three working days to Gozo. Delivery in Malta is complimentary on orders over €${shop.freeDeliveryFrom}.`,
  });
  return faqs;
}
