import { getPublicConfig } from "@locallift/backend";
import type { Metadata } from "next";
import { AtelierSection } from "@/components/AtelierSection";
import { HeroBanner } from "@/components/HeroBanner";
import { JsonLd } from "@/components/JsonLd";
import { OccasionShowcase } from "@/components/OccasionShowcase";
import { SignatureCollections } from "@/components/SignatureCollections";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  return buildMetadata(config, {
    title: `${config.name} in ${config.location.locality}, ${config.location.city}`,
    path: "/",
  });
}

export default function HomePage() {
  const config = getPublicConfig();
  const jsonLd = buildLocalBusinessJsonLd(config, [{ name: "Home", path: "/" }]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroBanner config={config} />
      <SignatureCollections config={config} />
      {config.occasions.length > 0 ? (
        <OccasionShowcase config={config} />
      ) : (
        <AtelierSection config={config} />
      )}
    </>
  );
}
