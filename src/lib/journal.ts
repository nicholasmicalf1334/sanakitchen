import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { ProductArt, ProductImage } from "./shop";
import { fetchShopifyArticles, isShopifyConfigured } from "./shopify";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  html: string;
  image?: ProductImage;
  // Drawing used when there is no photo.
  art: ProductArt;
  // Product slugs to feature under "Cooked With".
  products: string[];
  // Shorter title for search results, when the headline is long.
  seoTitle?: string;
  // Present on recipes: adds Recipe structured data (ingredients and steps
  // are read from the first <ul> and <ol> in the article).
  recipe?: { yield: string; category: string; totalTime: string };
};

// Launch articles, shown until the Shopify blog "journal" has posts of its own.
const localArticles: Article[] = [
  {
    slug: "how-to-clean-a-burnt-pan",
    title: "How to Clean a Burnt Pan: Ceramic and Stainless Steel",
    seoTitle: "How to Clean a Burnt Pan: Ceramic & Steel",
    excerpt:
      "Burnt food and stubborn stains happen to every cook. Here is how to clean a burnt ceramic or stainless steel pan safely, without damaging the surface.",
    date: "2026-10-06",
    art: "steel",
    products: ["stainless-steel-pan-32cm", "ceramic-frying-pan-24cm"],
    html: `
<p>A burnt pan looks alarming, but in most cases it can be restored completely. The right method depends on the surface: ceramic non-stick pans need a gentle approach, while uncoated stainless steel can take a little more effort.</p>
<h2>Cleaning a Burnt Ceramic Pan</h2>
<ol>
<li>Let the pan cool completely. Never plunge a hot pan into cold water, as sudden temperature changes can damage it.</li>
<li>Fill the pan with warm water and a few drops of washing-up liquid, and leave it to soak for 30 minutes.</li>
<li>For stubborn residue, sprinkle bicarbonate of soda over the surface, add a little water to make a paste, and leave it for 15 minutes.</li>
<li>Wipe gently with a soft sponge or cloth. Avoid steel wool and abrasive scourers on smooth ceramic surfaces.</li>
<li>Rinse, dry, and wipe the surface with a drop of oil to refresh it.</li>
</ol>
<h2>Cleaning a Burnt Stainless Steel Pan</h2>
<ol>
<li>Cover the burnt area with water and bring it to a simmer for five minutes to loosen the residue.</li>
<li>Remove from the heat, add two tablespoons of bicarbonate of soda, and scrape gently with a wooden spatula.</li>
<li>For discolouration or a rainbow tint, wipe the cooled pan with a little white vinegar, then rinse.</li>
<li>Stainless steel tolerates a non-scratch scourer for the most stubborn marks.</li>
</ol>
<h2>How to Prevent Burning</h2>
<ul>
<li>Cook on low to medium heat. Ceramic and multi-layer bases conduct heat efficiently, so high heat is rarely needed.</li>
<li>Add a little oil or butter before cooking, and avoid aerosol sprays, which leave a sticky film.</li>
<li>Never leave an empty pan on a hot hob.</li>
</ul>
<p>All of our pans are dishwasher-safe, but washing ceramic pans by hand keeps the surface at its best for longer. You can read more in our <a href="/faq">care questions</a>, or browse our <a href="/collections/frying-pans">non-stick frying pans</a>.</p>
`,
  },
  {
    slug: "best-cookware-for-induction-hobs",
    title: "Choosing the Best Cookware for Induction Hobs",
    seoTitle: "Best Cookware for Induction Hobs: A Buying Guide",
    excerpt:
      "Induction hobs are increasingly common in Maltese kitchens. Here is what makes a pan or pot induction-ready, and what to look for when you buy.",
    date: "2026-09-28",
    art: "casserole",
    products: ["honeycomb-casserole-3l", "honeycomb-frying-pan-26cm"],
    html: `
<p>Induction cooking is fast, precise and energy-efficient, which is why it is becoming the hob of choice in new apartments and renovated kitchens across Malta. But induction only works with the right cookware.</p>
<h2>What Makes Cookware Induction-Ready?</h2>
<p>An induction hob heats the pan itself using a magnetic field, so the base of the pan must be magnetic. A simple test: if a fridge magnet sticks firmly to the base, the pan will work on induction.</p>
<h2>What to Look For</h2>
<ul>
<li><strong>A thick, flat, multi-layer base.</strong> Layered bases spread heat evenly and prevent hot spots. Our casserole has a five-layer base for exactly this reason.</li>
<li><strong>A base that matches your cooking zone.</strong> Choose a pan diameter close to the size of the zone for the most efficient heating.</li>
<li><strong>A surface without PTFE or PFAS.</strong> Induction heats quickly, and ceramic and stainless steel surfaces stay stable at high temperatures.</li>
<li><strong>Oven-safe construction.</strong> Pans that move from hob to oven give you more ways to cook.</li>
</ul>
<h2>Tips for Cooking on Induction</h2>
<ul>
<li>Induction heats faster than gas, so start on a lower setting than you are used to.</li>
<li>Lift and place pans rather than sliding them, to protect the glass surface.</li>
<li>A gentle buzzing sound at high power is normal with multi-layer bases.</li>
</ul>
<p>Every pan and pot in the <a href="/shop">Sana Kitchen collection</a> is induction-ready, as well as suitable for gas, electric and ceramic hobs. Browse our <a href="/collections/frying-pans">frying pans</a> and <a href="/collections/pots-casseroles">casseroles</a>, or read why we choose <a href="/why-pfas-free">PFAS-free cookware</a>.</p>
`,
  },
  {
    slug: "non-stick-pans-without-teflon-guide",
    title: "Non-Stick Pans Without Teflon: A Buyer's Guide",
    seoTitle: "Non-Stick Pans Without Teflon: Buyer's Guide",
    excerpt:
      "Want a non-stick pan without PTFE or PFAS? We compare ceramic, honeycomb and stainless steel pans, and explain how to choose the right one for your kitchen.",
    date: "2026-09-22",
    art: "honeycomb",
    products: ["ceramic-frying-pan-24cm", "honeycomb-frying-pan-26cm", "stainless-steel-pan-32cm"],
    html: `
<p>Most conventional non-stick pans are coated with PTFE, better known as Teflon, which belongs to the PFAS family of long-lasting chemicals. If you would rather avoid it, there are excellent alternatives. Here is how they compare.</p>
<h2>Ceramic Non-Stick Pans</h2>
<p>A ceramic surface is naturally smooth and gives easy release, made without PTFE or PFAS. It is ideal for eggs, fish, pancakes and everyday cooking on low to medium heat. Our <a href="/shop/ceramic-frying-pan-24cm">ceramic frying pan</a> is oven-safe to 250 °C and dishwasher-safe.</p>
<h2>Honeycomb Pans</h2>
<p>Honeycomb pans add a raised stainless steel pattern over the non-stick surface. The pattern protects the coating from scratches, so you can use metal utensils, and it helps food sear well. Our <a href="/shop/honeycomb-frying-pan-26cm">honeycomb ceramic pan</a> combines this with a PFAS-free ceramic surface.</p>
<h2>Uncoated Stainless Steel</h2>
<p>Stainless steel has no coating at all, so there is nothing to wear away. Food will stick unless the pan is preheated with a little oil, but it rewards you with excellent browning, pan sauces and decades of use. Our <a href="/shop/stainless-steel-pan-32cm">32 cm stainless steel pan</a> is oven-safe to 400 °C.</p>
<h2>Which Should You Choose?</h2>
<ul>
<li><strong>For everyday, easy cooking:</strong> a ceramic frying pan.</li>
<li><strong>For searing and metal utensils:</strong> a honeycomb pan.</li>
<li><strong>For no coating at all:</strong> stainless steel.</li>
</ul>
<p>Many cooks keep a ceramic pan for delicate food and a stainless steel pan for searing. For a side-by-side comparison, see <a href="/why-pfas-free">ceramic vs Teflon</a>.</p>
`,
  },
  {
    slug: "stuffat-tal-fenek-maltese-rabbit-stew",
    title: "Stuffat tal-Fenek: Maltese Rabbit Stew",
    excerpt:
      "Malta's national dish, slowly braised in red wine, garlic and tomato. A Sunday classic made for our ceramic casserole.",
    date: "2026-10-01",
    art: "casserole",
    seoTitle: "Stuffat tal-Fenek Recipe: Maltese Rabbit Stew",
    recipe: { yield: "4 servings", category: "Main course", totalTime: "PT2H" },
    products: ["honeycomb-casserole-3l"],
    html: `
<p>No dish says Sunday in Malta quite like stuffat tal-fenek. Rabbit is marinated overnight in red wine and garlic, then braised slowly until tender. Our <a href="/shop/honeycomb-casserole-3l">ceramic casserole</a> holds a gentle, even heat through the long simmer, and its glass lid lets you check on the stew without letting the warmth escape.</p>
<h2>Ingredients</h2>
<p><em>Serves 4</em></p>
<ul>
<li>1 rabbit, about 1 kg, jointed into pieces</li>
<li>400 ml red wine</li>
<li>4 garlic cloves, crushed</li>
<li>3 bay leaves</li>
<li>2 tbsp olive oil</li>
<li>1 large onion, finely chopped</li>
<li>2 tbsp kunserva (tomato paste)</li>
<li>400 g chopped tomatoes</li>
<li>3 small potatoes, peeled and quartered</li>
<li>150 g peas</li>
<li>Salt, black pepper and fresh parsley</li>
</ul>
<h2>Method</h2>
<ol>
<li>Place the rabbit in a bowl with the wine, half the garlic and the bay leaves. Cover and marinate in the fridge overnight.</li>
<li>Lift the rabbit out, keeping the marinade, and pat the pieces dry.</li>
<li>Warm the olive oil in the casserole over a medium heat and brown the rabbit on all sides, in batches. Set aside.</li>
<li>Lower the heat, add the onion and remaining garlic, and cook gently for 8 minutes until soft. Stir in the kunserva for a minute.</li>
<li>Pour in the tomatoes and the reserved marinade, return the rabbit, cover and simmer very gently for one hour.</li>
<li>Add the potatoes and cook for a further 30 minutes. Stir in the peas for the final 10 minutes and season to taste.</li>
</ol>
<h2>To Serve</h2>
<p>Traditionally the sauce is served first with spaghetti, followed by the rabbit and potatoes as a main course. Finish with parsley and a slice of crusty Maltese bread.</p>
<p>Discover more <a href="/collections/pots-casseroles">cooking pots and casseroles</a> made without PTFE or PFAS.</p>
`,
  },
  {
    slug: "pan-fried-lampuki-tomato-caper-sauce",
    title: "Pan-Fried Lampuki with Tomato, Caper and Olive Sauce",
    excerpt:
      "When the lampuki season arrives each autumn, there is no better way to enjoy it than seared to a golden finish with a bright Mediterranean sauce.",
    date: "2026-09-18",
    art: "honeycomb",
    seoTitle: "Pan-Fried Lampuki Recipe with Tomato & Capers",
    recipe: { yield: "2 servings", category: "Main course", totalTime: "PT35M" },
    products: ["honeycomb-frying-pan-26cm"],
    html: `
<p>From late summer until the end of the year, lampuki (dorado) fill the markets of Marsaxlokk and beyond. Our <a href="/shop/honeycomb-frying-pan-26cm">honeycomb ceramic pan</a> gives the fillets a confident golden sear without sticking, then makes the sauce in the same pan.</p>
<h2>Ingredients</h2>
<p><em>Serves 2</em></p>
<ul>
<li>2 lampuki fillets, about 200 g each</li>
<li>2 tbsp plain flour, seasoned with salt and pepper</li>
<li>3 tbsp olive oil</li>
<li>1 onion, thinly sliced</li>
<li>2 garlic cloves, sliced</li>
<li>400 g chopped tomatoes</li>
<li>1 tbsp capers, rinsed</li>
<li>A handful of black olives</li>
<li>Fresh mint or parsley, and a lemon to serve</li>
</ul>
<h2>Method</h2>
<ol>
<li>Pat the fillets dry and dust them lightly in the seasoned flour.</li>
<li>Heat 2 tbsp of olive oil in the pan over a medium-high heat. Sear the fillets for 3 minutes on each side until golden, then set aside on a warm plate.</li>
<li>Lower the heat, add the remaining oil, the onion and garlic, and cook for 5 minutes until soft.</li>
<li>Add the tomatoes, capers and olives and simmer for 10 minutes until the sauce thickens.</li>
<li>Return the fish to the pan, spoon over the sauce and warm through for 2 minutes.</li>
</ol>
<h2>To Serve</h2>
<p>Scatter with fresh mint or parsley and serve with lemon wedges, crusty bread and a simple green salad.</p>
<p>New to non-stick without Teflon? Read our <a href="/journal/non-stick-pans-without-teflon-guide">guide to non-stick pans</a>.</p>
`,
  },
  {
    slug: "froga-tat-tarja-maltese-pasta-omelette",
    title: "Froġa tat-Tarja: Maltese Pasta Omelette",
    excerpt:
      "A humble, much-loved Maltese dish of fine pasta, eggs and cheese, cooked into a golden cake. A true test of a good non-stick pan.",
    date: "2026-09-04",
    art: "pan",
    seoTitle: "Froġa tat-Tarja Recipe: Maltese Pasta Omelette",
    recipe: { yield: "2 to 3 servings", category: "Main course", totalTime: "PT30M" },
    products: ["ceramic-frying-pan-24cm"],
    html: `
<p>Froġa tat-tarja was born of thrift: leftover fine pasta bound with eggs and cheese, fried into a thick golden cake. The secret is flipping it whole, which is where a smooth <a href="/shop/ceramic-frying-pan-24cm">ceramic frying pan</a> makes all the difference.</p>
<h2>Ingredients</h2>
<p><em>Serves 2 to 3</em></p>
<ul>
<li>150 g angel hair pasta or vermicelli</li>
<li>4 eggs</li>
<li>50 g grated parmesan, or a dried ġbejna, finely grated</li>
<li>2 tbsp chopped fresh parsley</li>
<li>1 tbsp olive oil or a knob of butter</li>
<li>Salt and black pepper</li>
</ul>
<h2>Method</h2>
<ol>
<li>Cook the pasta in salted water until just tender. Drain and leave to cool for a few minutes.</li>
<li>Whisk the eggs with the cheese and parsley, season well, and stir through the pasta.</li>
<li>Warm the oil or butter in the ceramic pan over a medium-low heat. Add the mixture and press it into an even layer.</li>
<li>Cook gently for 6 to 8 minutes, until set and golden underneath.</li>
<li>Slide the froġa onto a plate, invert the pan over it and turn both together. Cook the second side for 5 minutes.</li>
</ol>
<h2>To Serve</h2>
<p>Cut into wedges and serve warm or at room temperature, with a crisp salad or a few slices of Maltese tomatoes.</p>
<p>To keep your pan in perfect condition, see <a href="/journal/how-to-clean-a-burnt-pan">how to clean a burnt pan</a>.</p>
`,
  },
];

function excerptFrom(html: string) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length > 180 ? `${text.slice(0, 177).trimEnd()}…` : text;
}

export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("journal");
  if (isShopifyConfigured()) {
    const shopify = await fetchShopifyArticles();
    if (shopify.length > 0) {
      return shopify.map((a) => ({
        slug: a.handle,
        title: a.title,
        excerpt: a.excerpt || excerptFrom(a.contentHtml),
        date: a.publishedAt,
        html: a.contentHtml,
        image: a.image
          ? { url: a.image.url, alt: a.image.altText ?? a.title, width: a.image.width, height: a.image.height }
          : undefined,
        art: "pan",
        products: [],
      }));
    }
  }
  return localArticles;
}

export async function getArticle(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-MT", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(date),
  );
}
