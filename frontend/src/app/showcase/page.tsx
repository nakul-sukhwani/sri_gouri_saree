import { getNichePreset, getPublicConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { VegMark } from "@/components/VegMark";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  const preset = getNichePreset(config.niche);
  return buildMetadata(config, {
    title: `${preset.showcaseLabel} | ${config.name}`,
    path: "/showcase",
  });
}

export default function ShowcasePage() {
  const config = getPublicConfig();
  const preset = getNichePreset(config.niche);
  const jsonLd = buildLocalBusinessJsonLd(config, [
    { name: "Home", path: "/" },
    { name: preset.showcaseLabel, path: "/showcase" },
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="hero-reveal max-w-2xl">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--color-bronze)" }}
          >
            Discover Our Edit
          </p>
          <h1
            className="mt-2 font-heading text-4xl font-normal tracking-tight sm:text-5xl"
            style={{ color: "var(--color-primary)" }}
          >
            {preset.showcaseLabel}
          </h1>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "var(--color-ink-body)" }}>
            {config.description}
          </p>
        </div>

        {(config.niche === "cafe" || config.niche === "restaurant") && (
          <div className="stagger-grid mt-10 grid gap-6 md:grid-cols-2">
            {config.menu.map((section) => (
              <div
                key={section.title}
                className="rounded-xl border p-6"
                style={{
                  backgroundColor: "var(--color-card)",
                  borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
                }}
              >
                <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
                  {section.title}
                </h2>
                <ul
                  className="mt-4 divide-y"
                  style={{ borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)" }}
                >
                  {section.items.map((item) => (
                    <li key={item.name} className="flex items-start justify-between gap-4 py-3">
                      <div className="flex items-start gap-2.5">
                        <div className="mt-1"><VegMark veg={item.veg} /></div>
                        <div>
                          <p className="font-medium" style={{ color: "var(--color-primary)" }}>{item.name}</p>
                          {item.description && (
                            <p className="text-xs" style={{ color: "var(--color-ink-body)" }}>{item.description}</p>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 font-medium" style={{ color: "var(--color-primary)" }}>₹{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {config.niche === "gym" && (
          <div className="stagger-grid mt-10 grid gap-6 md:grid-cols-3">
            {config.plans.map((plan) => (
              <div
                key={plan.name}
                className="rounded-xl border p-6"
                style={{
                  backgroundColor: "var(--color-card)",
                  borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
                }}
              >
                <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
                  {plan.name}
                </h2>
                <p className="mt-2 font-heading text-3xl font-normal" style={{ color: "var(--color-accent)" }}>
                  ₹{plan.price}{" "}
                  <span className="font-sans text-sm" style={{ color: "var(--color-ink-body)" }}>
                    / {plan.period}
                  </span>
                </p>
                <ul className="mt-4 space-y-2 text-sm" style={{ color: "var(--color-ink-body)" }}>
                  {plan.features.map((f) => <li key={f}>• {f}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {config.niche === "retail" && (
          <div className="mt-10 space-y-10">
            <div className="flex flex-wrap gap-2.5">
              {config.categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/gallery?category=${encodeURIComponent(cat)}`}
                  className="inline-flex min-h-[40px] items-center rounded-full border px-5 text-xs font-semibold tracking-wide transition-colors hover:bg-black/5"
                  style={{
                    backgroundColor: "var(--color-card)",
                    borderColor: "color-mix(in srgb, var(--color-ink-body) 25%, transparent)",
                    color: "var(--color-primary)",
                  }}
                >
                  {cat}
                </Link>
              ))}
            </div>
            <div className="stagger-grid grid gap-8 md:grid-cols-2">
              {config.collections.map((col, idx) => (
                <Link
                  key={col.title}
                  href={`/gallery?category=${encodeURIComponent(idx === 0 ? "Elegant Sarees" : "Designer Suits")}`}
                  className="group overflow-hidden rounded-xl border p-4 transition-transform duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "var(--color-card)",
                    borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
                  }}
                >
                  {col.image && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--color-card-soft)]">
                      <Image
                        src={col.image}
                        alt={col.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex items-end justify-between gap-4 px-1 pt-4 pb-1">
                    <div>
                      <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
                        {col.title}
                      </h2>
                      {col.description && (
                        <p className="mt-1 text-sm" style={{ color: "var(--color-ink-body)" }}>{col.description}</p>
                      )}
                    </div>
                    <span
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold"
                      style={{ color: "var(--color-accent)" }}
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
