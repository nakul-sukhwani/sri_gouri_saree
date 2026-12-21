import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero-reveal mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--color-bronze)" }}>
        404
      </p>
      <h1 className="mt-2 font-heading text-4xl font-normal" style={{ color: "var(--color-primary)" }}>
        Page Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--color-ink-body)" }}>
        The page you are looking for may have moved. Explore our curated gallery or return home.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-full px-6 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          Back to Home
        </Link>
        <Link
          href="/gallery"
          className="inline-flex min-h-[44px] items-center rounded-full border px-6 text-xs font-semibold transition-colors hover:bg-black/5"
          style={{
            borderColor: "color-mix(in srgb, var(--color-ink-body) 30%, transparent)",
            color: "var(--color-primary)",
          }}
        >
          View Gallery
        </Link>
      </div>
    </section>
  );
}
