import type { Product } from "@/lib/shop";

type Feature = { key: string; label: string; icon: React.ReactNode };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const icons = {
  pfas: (
    <svg viewBox="0 0 32 32" {...stroke}>
      <path d="M16 4c5 4 9 8 9 13a9 9 0 0 1-18 0c0-5 4-9 9-13Z" />
      <path d="M12 17.5l3 3 5.5-6" />
    </svg>
  ),
  induction: (
    <svg viewBox="0 0 32 32" {...stroke}>
      <rect x="4" y="6" width="24" height="20" rx="2" />
      <circle cx="16" cy="16" r="6" />
      <circle cx="16" cy="16" r="3" />
    </svg>
  ),
  oven: (
    <svg viewBox="0 0 32 32" {...stroke}>
      <rect x="5" y="5" width="22" height="22" rx="2" />
      <path d="M5 11h22" />
      <rect x="9" y="15" width="14" height="8" rx="1" />
      <path d="M9 8h1M13 8h1" />
    </svg>
  ),
  dishwasher: (
    <svg viewBox="0 0 32 32" {...stroke}>
      <rect x="6" y="4" width="20" height="24" rx="2" />
      <path d="M6 10h20" />
      <circle cx="16" cy="19" r="5" />
      <path d="M13.5 19c1-1 1.5 1 2.5 0s1.5 1 2.5 0" />
    </svg>
  ),
  utensils: (
    <svg viewBox="0 0 32 32" {...stroke}>
      <path d="M11 4v8a2 2 0 0 0 4 0V4M13 4v24" />
      <path d="M21 28V4c2.5 1.5 4 4.5 4 8s-1.5 4-4 4" />
    </svg>
  ),
  heat: (
    <svg viewBox="0 0 32 32" {...stroke}>
      <path d="M8 27h16" />
      <path d="M8 22c0-4 8-4 8-8M16 22c0-4 8-4 8-8M12 18c0-3 4-3 4-6" />
    </svg>
  ),
  germany: (
    <svg viewBox="0 0 32 32" {...stroke}>
      <path d="M5 26h22M7 26V13l9-7 9 7v13" />
      <path d="M13 26v-7h6v7" />
    </svg>
  ),
};

// Benefits derived from the product's own details, so they always match.
function featuresFor(product: Product): Feature[] {
  const spec = (label: string) => product.specs.find((s) => s.label === label)?.value ?? "";
  const text = [...product.features, ...product.specs.map((s) => s.value)].join(" ").toLowerCase();
  const list: Feature[] = [];
  if (product.category !== "cups") list.push({ key: "pfas", label: "PTFE & PFAS-free", icon: icons.pfas });
  if (text.includes("induction")) list.push({ key: "induction", label: "Induction-ready", icon: icons.induction });
  const oven = spec("Oven");
  if (oven) list.push({ key: "oven", label: `Oven-safe ${oven.replace(/^up /i, "")}`, icon: icons.oven });
  if (text.includes("dishwasher")) list.push({ key: "dishwasher", label: "Dishwasher-safe", icon: icons.dishwasher });
  if (text.includes("metal utensils")) list.push({ key: "utensils", label: "Metal-utensil safe", icon: icons.utensils });
  if (text.includes("retain heat") || text.includes("five-layer"))
    list.push({ key: "heat", label: product.category === "cups" ? "Retains heat" : "Even heat", icon: icons.heat });
  list.push({ key: "germany", label: "Designed in Germany", icon: icons.germany });
  return list;
}

export function FeatureIcons({ product }: { product: Product }) {
  const features = featuresFor(product);
  return (
    // Items grow to fill each row, so any number of features fits without gaps.
    <ul className="flex flex-wrap gap-px overflow-hidden border border-linen bg-linen">
      {features.slice(0, 6).map((f) => (
        <li key={f.key} className="flex min-w-[30%] flex-1 flex-col items-center gap-2 bg-ivory px-2 py-4 text-center sm:min-w-0">
          <span className="h-8 w-8 text-accent">{f.icon}</span>
          <span className="text-[11px] leading-tight text-nero/80">{f.label}</span>
        </li>
      ))}
    </ul>
  );
}
