import Image from "next/image";
import Link from "next/link";
import { formatDate, type Article } from "@/lib/journal";
import { categories, shop, type Category, type Product } from "@/lib/shop";
import { ProductArt } from "../ProductArt";
import { ProductVisual } from "../ProductVisual";

// Hover panels for the bubble header. Rendered on the server and handed to
// the client header, which only decides which one is showing.

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

// Dark call-to-action tile closing each panel.
function FeatureTile({ href, eyebrow, title }: { href: string; eyebrow: string; title: string }) {
  return (
    <Link
      href={href}
      className="group/all relative flex min-h-56 flex-col justify-between overflow-hidden rounded-[1.75rem] bg-nero p-6 text-ivory"
    >
      <div
        aria-hidden
        className="absolute -right-16 -top-16 size-48 rounded-full bg-accent/40 blur-3xl transition-transform duration-700 group-hover/all:scale-125"
      />
      <p className="eyebrow relative text-accent">{eyebrow}</p>
      <div className="relative">
        <p className="font-display text-3xl font-light leading-tight">{title}</p>
        <span className="mt-6 grid size-11 place-items-center rounded-full border border-ivory/25 transition-[background-color,border-color] duration-500 group-hover/all:border-accent group-hover/all:bg-accent">
          <Arrow className="size-4 transition-transform duration-500 group-hover/all:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function CollectionPanel({ products }: { products: Product[] }) {
  const cats = Object.keys(categories) as Category[];
  return (
    <div className="grid grid-cols-[repeat(3,1fr)_15rem] gap-3">
      {cats.map((c) => {
        const product = products.find((p) => p.category === c);
        return (
          <Link
            key={c}
            href={`/collections/${categories[c].slug}`}
            className="group/card flex flex-col rounded-[1.75rem] bg-sage/55 p-3 transition-colors duration-500 hover:bg-sage"
          >
            <div className="grid aspect-[16/10] place-items-center overflow-hidden rounded-[1.25rem] bg-ivory/60">
              {product && (
                <div className="w-[62%] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/card:-rotate-3 group-hover/card:scale-110">
                  <ProductVisual product={product} />
                </div>
              )}
            </div>
            <div className="flex items-start justify-between gap-3 px-2 pb-1 pt-4">
              <div>
                <p className="font-display text-[1.45rem] leading-tight">{categories[c].label}</p>
                <p className="mt-1.5 text-xs leading-5 text-muted">{categories[c].blurb}</p>
              </div>
              <Arrow className="mt-1.5 size-4 shrink-0 -translate-x-1 text-accent opacity-0 transition-[opacity,transform] duration-500 group-hover/card:translate-x-0 group-hover/card:opacity-100" />
            </div>
          </Link>
        );
      })}
      <FeatureTile href="/shop" eyebrow="The Collection" title="Pots, Pans & Cookware" />
    </div>
  );
}

export function JournalPanel({ articles }: { articles: Article[] }) {
  return (
    <div className="grid grid-cols-[repeat(2,1fr)_15rem] gap-3">
      {articles.map((a) => (
        <Link
          key={a.slug}
          href={`/journal/${a.slug}`}
          className="group/card grid grid-cols-[9rem_1fr] items-center gap-5 rounded-[1.75rem] bg-sage/55 p-3 pr-6 transition-colors duration-500 hover:bg-sage"
        >
          <div className="grid aspect-square place-items-center overflow-hidden rounded-[1.25rem] bg-ivory/60">
            {a.image ? (
              <Image
                src={a.image.url}
                alt={a.image.alt}
                width={a.image.width}
                height={a.image.height}
                sizes="9rem"
                className="size-full object-cover transition-transform duration-700 group-hover/card:scale-105"
              />
            ) : (
              <ProductArt
                art={a.art}
                className="w-[80%] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/card:-rotate-3 group-hover/card:scale-110"
              />
            )}
          </div>
          <div>
            <p className="eyebrow text-[10px] text-muted">{formatDate(a.date)}</p>
            <p className="mt-2 font-display text-[1.35rem] leading-snug">{a.title}</p>
          </div>
        </Link>
      ))}
      <FeatureTile href="/journal" eyebrow="Journal" title="The Journal" />
    </div>
  );
}

const careLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/delivery", label: "Delivery & Returns" },
  { href: "/contact", label: "Contact" },
];

export function ContactPanel() {
  return (
    <div className="grid grid-cols-[1fr_1fr_15rem] gap-3">
      <div className="rounded-[1.75rem] bg-sage/55 p-3">
        <p className="eyebrow px-4 pb-2 pt-4 text-accent">Client Care</p>
        <ul>
          {careLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group/row flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-[1.45rem] leading-tight transition-colors duration-300 hover:bg-ivory/70"
              >
                {l.label}
                <Arrow className="size-4 -translate-x-1 text-accent opacity-0 transition-[opacity,transform] duration-500 group-hover/row:translate-x-0 group-hover/row:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col justify-between rounded-[1.75rem] bg-sage/55 p-7">
        <p className="eyebrow text-accent">Enquiries</p>
        <div className="mt-6 space-y-2 font-display text-[1.45rem] leading-tight">
          <a href={`tel:+${shop.whatsapp}`} className="link-line block w-fit">
            {shop.phoneDisplay}
          </a>
          <a href={`mailto:${shop.email}`} className="link-line block w-fit">
            {shop.email}
          </a>
        </div>
        <dl className="mt-6 space-y-1 text-xs text-muted">
          {shop.hours.map((h) => (
            <div key={h.days} className="flex justify-between gap-4">
              <dt>{h.days}</dt>
              <dd>{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
      <FeatureTile href="/trade" eyebrow="Trade" title="Trade & Hospitality" />
    </div>
  );
}
