import type { NichePreset } from "./types";

export const retailPreset: NichePreset = {
  schemaType: "ClothingStore",
  showcaseLabel: "Collections",
  showcaseHref: "/showcase",
  heroCtaLabel: "Explore Gallery",
  heroCtaHref: "/gallery",
  defaultTrustPoints: [
    "Curated Quality",
    "In-Store Styling",
    "Custom Fitting",
    "Easy Store Directions",
  ],
  getCategoryHighlights: (config) =>
    config.niche === "retail" ? config.categories.slice(0, 4) : [],
};
