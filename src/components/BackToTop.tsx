"use client";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

export function BackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group mx-auto block h-[3.7rem] w-14 transition-[filter] duration-500 hover:drop-shadow-[0_0_16px_rgba(232,134,58,0.75)]"
    >
      {/* Outer hex is the outline; the inner one fills with ember on hover. */}
      <span className={`relative block size-full bg-ivory/25 transition-colors duration-500 group-hover:bg-ember ${HEX}`}>
        <span
          className={`absolute inset-px grid place-items-center bg-nero text-ivory/75 transition-colors duration-500 group-hover:bg-ember group-hover:text-nero ${HEX}`}
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M12 19V5m-6 6 6-6 6 6" />
          </svg>
        </span>
      </span>
    </button>
  );
}
