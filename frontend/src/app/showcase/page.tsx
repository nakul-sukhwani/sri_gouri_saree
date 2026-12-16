import { getNichePreset, getPublicConfig } from "@locallift/backend";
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
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="hero-reveal">
          <h1 className="font-heading text-3xl font-bold text-neutral-900 sm:text-4xl">
            {preset.showcaseLabel}
          </h1>
          <p className="mt-2 max-w-2xl text-neutral-700">{config.description}</p>
        </div>

        {(config.niche === "cafe" || config.niche === "restaurant") && (
          <div className="stagger-grid mt-8 grid gap-6 md:grid-cols-2">
            {config.menu.map((section) => (
              <div key={section.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h2 className="font-heading text-xl font-bold text-neutral-900">{section.title}</h2>
                <ul className="mt-4 divide-y divide-neutral-100">
                  {section.items.map((item) => (
                    <li key={item.name} className="flex items-start justify-between gap-4 py-3">
                      <div className="flex items-start gap-2.5">
                        <div className="mt-1"><VegMark veg={item.veg} /></div>
                        <div>
                          <p className="font-semibold text-neutral-900">{item.name}</p>
                          {item.description && <p className="text-xs text-neutral-600">{item.description}</p>}
                        </div>
                      </div>
                      <span className="shrink-0 font-semibold text-neutral-900">₹{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {config.niche === "gym" && (
          <div className="stagger-grid mt-8 grid gap-6 md:grid-cols-3">
            {config.plans.map((plan) => (
              <div key={plan.name} className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h2 className="font-heading text-xl font-bold text-neutral-900">{plan.name}</h2>
                <p className="mt-2 text-2xl font-extrabold" style={{ color: "var(--color-accent)" }}>
                  ₹{plan.price} <span className="text-sm font-normal text-neutral-600">/ {plan.period}</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                  {plan.features.map((f) => <li key={f}>• {f}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {config.niche === "retail" && (
          <div className="mt-8 space-y-8">
            <div className="flex flex-wrap gap-2">
              {config.categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/gallery?category=${encodeURIComponent(cat)}`}
                  className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 hover:border-neutral-900"
                >
                  {cat}
                </Link>
              ))}
            </div>
            <div className="stagger-grid grid gap-6 md:grid-cols-2">
              {config.collections.map((col) => (
                <div key={col.title} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
                  {col.image && (
                    <div className="relative aspect-[16/9] w-full">
                      <Image src={col.image} alt={col.title} fill className="object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="font-heading text-xl font-bold text-neutral-900">{col.title}</h2>
                    {col.description && <p className="mt-1.5 text-sm text-neutral-700">{col.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
