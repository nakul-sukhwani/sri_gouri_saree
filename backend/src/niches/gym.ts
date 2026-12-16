import type { NichePreset } from "./types";

export const gymPreset: NichePreset = {
  schemaType: "HealthClub",
  showcaseLabel: "Plans & Timetable",
  showcaseHref: "/showcase",
  heroCtaLabel: "Book Free Trial",
  heroCtaHref: "/contact",
  defaultTrustPoints: [
    "Certified Trainers",
    "Modern Equipment",
    "Flexible Memberships",
    "Convenient Hours",
  ],
  getCategoryHighlights: (config) =>
    config.niche === "gym" ? config.facilities.slice(0, 4) : [],
};
