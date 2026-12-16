import type { PublicSiteConfig, SiteConfig } from "../config/site.schema";

export interface NichePreset {
  schemaType: "CafeOrCoffeeShop" | "Restaurant" | "HealthClub" | "ClothingStore";
  showcaseLabel: string;
  showcaseHref: string;
  heroCtaLabel: string;
  heroCtaHref: string;
  defaultTrustPoints: string[];
  getCategoryHighlights: (config: SiteConfig | PublicSiteConfig) => string[];
}
