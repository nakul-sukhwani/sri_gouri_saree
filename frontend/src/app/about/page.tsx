import { getPublicConfig } from "@locallift/backend";
import type { Metadata } from "next";
import { AtelierSection } from "@/components/AtelierSection";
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
      <section className="mx-auto max-w-5xl px-4 pt-14 pb-6 sm:px-8">
        <div className="hero-reveal">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--color-bronze)" }}
          >
            Our Story
          </p>
          <h1
            className="mt-2 font-heading text-4xl font-normal tracking-tight sm:text-5xl"
            style={{ color: "var(--color-primary)" }}
          >
            About {config.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--color-ink-body)" }}>
            {config.about?.story ?? config.description}
          </p>
        </div>
      </section>

      <AtelierSection config={config} />

      {config.testimonials.length > 0 && (
        <section
          className="border-t"
          style={{
            backgroundColor: "var(--color-surface-tint)",
            borderColor: "color-mix(in srgb, var(--color-ink-body) 10%, transparent)",
          }}
        >
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-8">
            <h2
              className="scroll-reveal font-heading text-3xl font-normal"
              style={{ color: "var(--color-primary)" }}
            >
              What Local Patrons Say
            </h2>
            <div className="stagger-grid mt-6 grid gap-5 md:grid-cols-2">
              {config.testimonials.map((t) => (
                <blockquote
                  key={t.author + t.text.slice(0, 12)}
                  className="rounded-xl border p-6"
                  style={{
                    backgroundColor: "var(--color-card)",
                    borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
                  }}
                >
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink-body)" }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs font-semibold" style={{ color: "var(--color-primary)" }}>
                    — {t.author} ({t.source})
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      <TrustStrip config={config} />
    </>
  );
}
