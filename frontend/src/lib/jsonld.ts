import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import type { BreadcrumbList, LocalBusiness, OpeningHoursSpecification, WithContext } from "schema-dts";

const DAY_MAP: Record<string, string> = {
  Mon: "https://schema.org/Monday",
  Tue: "https://schema.org/Tuesday",
  Wed: "https://schema.org/Wednesday",
  Thu: "https://schema.org/Thursday",
  Fri: "https://schema.org/Friday",
  Sat: "https://schema.org/Saturday",
  Sun: "https://schema.org/Sunday",
};

export function buildLocalBusinessJsonLd(
  config: PublicSiteConfig,
  breadcrumbs: Array<{ name: string; path: string }>
): [WithContext<LocalBusiness>, WithContext<BreadcrumbList>] {
  const preset = getNichePreset(config.niche);

  const openingHoursSpecification: OpeningHoursSpecification[] = config.hours.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.days.map((d) => DAY_MAP[d]) as OpeningHoursSpecification["dayOfWeek"],
    opens: slot.opens,
    closes: slot.closes,
  }));

  const business: WithContext<LocalBusiness> = {
    "@context": "https://schema.org",
    "@type": preset.schemaType,
    name: config.name,
    url: config.domain,
    description: config.description,
    image: new URL(config.assets.heroImage, config.domain).toString(),
    telephone: config.contact.phone,
    priceRange: config.priceRange,
    hasMap: config.location.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: config.location.street,
      addressLocality: config.location.locality,
      addressRegion: config.location.state,
      postalCode: config.location.pin,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: config.location.lat,
      longitude: config.location.lng,
    },
    openingHoursSpecification,
    sameAs: Object.values(config.social),
    ...(config.niche === "cafe" || config.niche === "restaurant"
      ? { servesCuisine: config.servesCuisine, hasMenu: new URL("/showcase", config.domain).toString() }
      : {}),
  };

  const crumbList: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: new URL(b.path, config.domain).toString(),
    })),
  };

  return [business, crumbList];
}
