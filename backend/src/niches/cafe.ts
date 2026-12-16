import type { NichePreset } from "./types";

export const cafePreset: NichePreset = {
  schemaType: "CafeOrCoffeeShop",
  showcaseLabel: "Menu",
  showcaseHref: "/showcase",
  heroCtaLabel: "Explore Gallery",
  heroCtaHref: "/gallery",
  defaultTrustPoints: [
    "Freshly Brewed Daily",
    "Cozy Local Seating",
    "Hygienic Kitchen",
    "Easy Directions",
  ],
  getCategoryHighlights: (config) =>
    config.niche === "cafe"
      ? config.menu.map((s) => s.title).slice(0, 4)
      : [],
};
