import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero-reveal mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="font-heading text-4xl font-bold text-neutral-900">Page Not Found</h1>
      <p className="mt-3 text-neutral-700">
        The page you are looking for may have moved. Explore our gallery or reach out to us directly.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-full px-6 text-sm font-semibold text-white"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          Back to Home
        </Link>
        <Link
          href="/gallery"
          className="inline-flex min-h-[44px] items-center rounded-full border border-neutral-300 bg-white px-6 text-sm font-semibold text-neutral-900"
        >
          View Gallery
        </Link>
      </div>
    </section>
  );
}
