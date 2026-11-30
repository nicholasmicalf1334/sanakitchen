import type { ProductArt as Art } from "@/lib/shop";

// Still-life placeholders until real product photography is added.
// Gradient ids are shared between instances; the definitions are identical.
export function ProductArt({
  art,
  className,
  steam,
  style,
}: {
  art: Art;
  className?: string;
  steam?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 200 160" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id="sk-shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#1b1916" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1b1916" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sk-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a3632" />
          <stop offset="100%" stopColor="#141210" />
        </linearGradient>
        <radialGradient id="sk-ceramic" cx="0.38" cy="0.32" r="0.8">
          <stop offset="0%" stopColor="#4a4540" />
          <stop offset="100%" stopColor="#1f1c19" />
        </radialGradient>
        <radialGradient id="sk-steel" cx="0.35" cy="0.3" r="0.85">
          <stop offset="0%" stopColor="#f2f1ee" />
          <stop offset="55%" stopColor="#bdbab4" />
          <stop offset="100%" stopColor="#8d8a84" />
        </radialGradient>
        <linearGradient id="sk-glaze" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e7decd" />
          <stop offset="45%" stopColor="#f6f1e7" />
          <stop offset="100%" stopColor="#d9cfbc" />
        </linearGradient>
      </defs>
      {art === "pan" && <Pan surface="url(#sk-ceramic)" />}
      {art === "honeycomb" && <Pan surface="url(#sk-ceramic)" honeycomb />}
      {art === "steel" && <Pan surface="url(#sk-steel)" steel />}
      {art === "casserole" && <Casserole />}
      {art === "cup" && <Cup />}
      {steam && <Steam x={art === "casserole" ? 100 : 80} light={art === "casserole"} />}
    </svg>
  );
}

function Pan({
  surface,
  honeycomb,
  steel,
}: {
  surface: string;
  honeycomb?: boolean;
  steel?: boolean;
}) {
  return (
    <g>
      <ellipse cx="86" cy="126" rx="74" ry="14" fill="url(#sk-shadow)" />
      <rect x="138" y="76" width="58" height="9" rx="4.5" fill={steel ? "#a9a6a0" : "#1b1916"} />
      <ellipse cx="80" cy="84" rx="64" ry="40" fill={steel ? "#9b9892" : "url(#sk-body)"} />
      <ellipse cx="80" cy="81" rx="58" ry="35.5" fill={surface} />
      {honeycomb && (
        <g stroke="#9c9890" strokeWidth="0.7" fill="none" opacity="0.55">
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 9 }).map((_, col) => {
              const x = 28 + col * 13 + (row % 2) * 6.5;
              const y = 54 + row * 10;
              const dx = x - 80;
              const dy = (y - 81) * 1.63;
              if (dx * dx + dy * dy > 50 * 50) return null;
              return (
                <polygon
                  key={`${row}-${col}`}
                  points={`${x},${y - 5} ${x + 5.5},${y - 2.5} ${x + 5.5},${y + 2.5} ${x},${y + 5} ${x - 5.5},${y + 2.5} ${x - 5.5},${y - 2.5}`}
                />
              );
            }),
          )}
        </g>
      )}
      <ellipse cx="62" cy="68" rx="24" ry="7" fill="#ffffff" opacity={steel ? 0.5 : 0.07} />
    </g>
  );
}

function Casserole() {
  return (
    <g>
      <ellipse cx="100" cy="134" rx="76" ry="12" fill="url(#sk-shadow)" />
      <path d="M38 64 h124 v54 a14 14 0 0 1 -14 14 h-96 a14 14 0 0 1 -14 -14 z" fill="url(#sk-body)" />
      <rect x="20" y="72" width="22" height="8" rx="4" fill="#1b1916" />
      <rect x="158" y="72" width="22" height="8" rx="4" fill="#1b1916" />
      <ellipse cx="100" cy="64" rx="66" ry="13" fill="#e4e8e8" />
      <ellipse cx="82" cy="61" rx="30" ry="4" fill="#ffffff" opacity="0.6" />
      <ellipse cx="100" cy="64" rx="66" ry="13" fill="none" stroke="#2a2724" strokeWidth="2.5" />
      <rect x="86" y="45" width="28" height="9" rx="4.5" fill="#1b1916" />
      <rect x="44" y="74" width="2" height="48" fill="#ffffff" opacity="0.08" />
    </g>
  );
}

function Cup() {
  return (
    <g>
      <ellipse cx="96" cy="138" rx="68" ry="10" fill="url(#sk-shadow)" />
      <ellipse cx="96" cy="130" rx="62" ry="11" fill="url(#sk-glaze)" />
      <path d="M56 66 h80 l-6 50 a14 14 0 0 1 -14 12 h-40 a14 14 0 0 1 -14 -12 z" fill="url(#sk-glaze)" />
      <path d="M136 78 a16 16 0 0 1 -2 30" fill="none" stroke="#e2d9c8" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="96" cy="66" rx="40" ry="8" fill="#6b4a33" />
      <ellipse cx="96" cy="66" rx="24" ry="4.5" fill="#cfae88" />
    </g>
  );
}

// Three wisps that rise and fade in turn (animated by `.steam` in globals.css).
function Steam({ x, light }: { x: number; light?: boolean }) {
  return (
    <g
      className="steam"
      fill="none"
      stroke={light ? "#ffffff" : "#8a8a8a"}
      strokeOpacity={light ? 0.5 : 0.6}
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path d={`M${x - 14} 44 q-5 -7 0 -14 t0 -14 t0 -12`} />
      <path d={`M${x} 40 q5 -7 0 -14 t0 -14 t0 -12`} />
      <path d={`M${x + 14} 44 q-5 -7 0 -14 t0 -14 t0 -12`} />
    </g>
  );
}
