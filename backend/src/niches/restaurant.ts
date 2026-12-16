import type { NichePreset } from "./types";

export const restaurantPreset: NichePreset = {
  schemaType: "Restaurant",
  showcaseLabel: "Menu",
  showcaseHref: "/showcase",
  heroCtaLabel: "Explore Gallery",
  heroCtaHref: "/gallery",
  defaultTrustPoints: [
    "Authentic Recipes",
    "Family-Friendly Dining",
    "Fresh Ingredients",
    "Easy Parking & Access",
  ],
  getCategoryHighlights: (config) =>
    config.niche === "restaurant"
      ? config.menu.map((s) => s.title).slice(0, 4)
      : [],
};
