import { getPublicConfig } from "@locallift/backend";
import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/GalleryShowcase";
import { HeroBanner } from "@/components/HeroBanner";
import { HighlightStrip } from "@/components/HighlightStrip";
import { JsonLd } from "@/components/JsonLd";
import { SpotlightBanners } from "@/components/SpotlightBanners";
import { TestimonialAndEnquiry } from "@/components/TestimonialAndEnquiry";
import { TrendingCategories } from "@/components/TrendingCategories";
import { TrustStrip } from "@/components/TrustStrip";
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
      <HighlightStrip config={config} />
      <GalleryShowcase config={config} />
      <SpotlightBanners config={config} />
      <TrustStrip config={config} />
      <TrendingCategories config={config} />
      <TestimonialAndEnquiry config={config} />
    </>
  );
}
