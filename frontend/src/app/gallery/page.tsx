import { getPublicConfig } from "@locallift/backend";
import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryClient } from "@/components/GalleryClient";
import { JsonLd } from "@/components/JsonLd";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  return buildMetadata(config, {
    title: `Gallery | ${config.name} in ${config.location.locality}`,
    description: `Browse latest photos and featured pieces from ${config.name} in ${config.location.locality}, ${config.location.city}.`,
    path: "/gallery",
  });
}

export default function GalleryPage() {
  const config = getPublicConfig();
  const jsonLd = buildLocalBusinessJsonLd(config, [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="hero-reveal mb-10 max-w-2xl">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--color-bronze)" }}
          >
            The Curated Lookbook
          </p>
          <h1
            className="mt-2 font-heading text-4xl font-normal tracking-tight sm:text-5xl"
            style={{ color: "var(--color-primary)" }}
          >
            {config.name} Gallery
          </h1>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "var(--color-ink-body)" }}>
            Explore our latest in-store arrivals and real photography. Tap any piece to view details or enquire directly on WhatsApp.
          </p>
        </div>

        <Suspense fallback={<p className="text-sm" style={{ color: "var(--color-ink-body)" }}>Loading gallery...</p>}>
          <GalleryClient config={config} />
        </Suspense>
      </section>
    </>
  );
}
