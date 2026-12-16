import { getPublicConfig } from "@locallift/backend";
import type { Metadata } from "next";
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
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="hero-reveal mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-accent)" }}>
            Photo Showcase
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-neutral-900 sm:text-4xl">
            {config.name} Gallery
          </h1>
          <p className="mt-2 text-neutral-700">
            Explore our latest in-store arrivals and real photography. Tap any photo to enquire directly on WhatsApp.
          </p>
        </div>

        <GalleryClient config={config} />
      </section>
    </>
  );
}
