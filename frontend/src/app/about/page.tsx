import { getPublicConfig } from "@locallift/backend";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/TrustStrip";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  return buildMetadata(config, {
    title: `About Us | ${config.name} in ${config.location.locality}`,
    path: "/about",
  });
}

export default function AboutPage() {
  const config = getPublicConfig();
  const jsonLd = buildLocalBusinessJsonLd(config, [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="hero-reveal">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-accent)" }}>
            Our Story
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-neutral-900 sm:text-4xl">
            {config.about?.headline ?? `About ${config.name}`}
          </h1>
          <p className="mt-4 leading-relaxed text-neutral-700">
            {config.about?.story ?? config.description}
          </p>
        </div>

        {config.testimonials.length > 0 && (
          <div className="mt-10 space-y-4">
            <h2 className="scroll-reveal font-heading text-2xl font-bold text-neutral-900">What Local Customers Say</h2>
            <div className="stagger-grid grid gap-4 md:grid-cols-2">
              {config.testimonials.map((t) => (
                <blockquote
                  key={t.author + t.text.slice(0, 12)}
                  className="rounded-2xl border border-neutral-200 p-5"
                  style={{ backgroundColor: "var(--color-surface-tint)" }}
                >
                  <p className="text-sm leading-relaxed text-neutral-800">&ldquo;{t.text}&rdquo;</p>
                  <footer className="mt-3 text-xs font-semibold text-neutral-900">
                    — {t.author} ({t.source})
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </section>
      <TrustStrip config={config} />
    </>
  );
}
