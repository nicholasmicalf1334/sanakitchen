// Five stars filled to `value` (0–5), in the bronze accent.
export function Stars({ value, className = "" }: { value: number; className?: string }) {
  const pct = `${Math.max(0, Math.min(5, value)) * 20}%`;
  return (
    <span
      role="img"
      aria-label={`Rated ${value.toFixed(1)} out of 5`}
      className={`relative inline-block text-sm leading-none tracking-[0.15em] ${className}`}
    >
      <span className="text-linen">★★★★★</span>
      <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-accent" style={{ width: pct }}>
        ★★★★★
      </span>
    </span>
  );
}
