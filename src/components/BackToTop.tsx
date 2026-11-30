"use client";

export function BackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group mx-auto grid size-12 place-items-center rounded-full border border-ivory/20 text-ivory/70 transition-[border-color,background-color,color] duration-500 hover:border-accent hover:bg-accent hover:text-ivory"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      >
        <path d="M12 19V5m-6 6 6-6 6 6" />
      </svg>
    </button>
  );
}
