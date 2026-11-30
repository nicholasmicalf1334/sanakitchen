import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-32 text-center sm:px-8">
      <p className="eyebrow text-accent">404</p>
      <h1 className="mt-5 font-display text-5xl font-light">Page not found</h1>
      <p className="mt-6 text-muted">The page you are looking for may have moved.</p>
      <Link href="/shop" className="btn btn-solid mt-10">
        Return to the Collection
      </Link>
    </div>
  );
}
