import type { SiteConfig } from "../config/site.schema";
import { cafePreset } from "./cafe";
import { gymPreset } from "./gym";
import { restaurantPreset } from "./restaurant";
import { retailPreset } from "./retail";
import type { NichePreset } from "./types";

export type { NichePreset } from "./types";

const PRESETS: Record<SiteConfig["niche"], NichePreset> = {
  cafe: cafePreset,
  restaurant: restaurantPreset,
  gym: gymPreset,
  retail: retailPreset,
};

export function getNichePreset(niche: SiteConfig["niche"]): NichePreset {
  return PRESETS[niche];
}
