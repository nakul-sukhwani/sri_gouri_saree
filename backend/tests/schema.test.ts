import { describe, expect, it } from "vitest";
import { stripServerSecrets } from "../src/config/loader";
import { SiteConfig } from "../src/config/site.schema";
import { assertThemeContrast } from "../src/config/theme-check";

const validRetailConfig = {
  niche: "retail" as const,
  name: "Matangi Collections",
  domain: "https://matangicollections.example.com",
  tagline: "Dress Beautiful. Feel Special.",
  description: "Curated designer suits, Banarasi sarees, and festive kurtis in Jaipur with in-store styling.",
  priceRange: "₹₹" as const,
  theme: {
    primary: "#0F1A11",
    accent: "#C2185B",
    surface: "#FAF7F2",
    surfaceTint: "#F7EFEA",
    darkSurface: "#0F1A11",
    highlight: "#8CC63F",
    fontHeading: "playfair" as const,
    heroVariant: "split" as const,
  },
  assets: {
    logo: "/logo.svg",
    heroImage: "/hero.svg",
    gallery: [{ src: "/gallery/suit-1.svg", alt: "Emerald designer suit set", title: "Designer Suit", category: "Suits", featured: true }],
  },
  contact: {
    phone: "+919876543210",
    whatsapp: "919876543210",
    email: "secret-owner@example.com",
  },
  location: {
    street: "14 Johari Bazaar Road",
    locality: "Johari Bazaar",
    city: "Jaipur",
    state: "Rajasthan",
    pin: "302003",
    lat: 26.9124,
    lng: 75.7873,
    mapsUrl: "https://maps.google.com/?q=26.9124,75.7873",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557",
  },
  hours: [{ days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const, opens: "10:00", closes: "21:00" }],
  categories: ["Designer Suits", "Elegant Sarees", "Trendy Kurtis"],
  collections: [{ title: "Trendy Sarees", description: "Timeless Elegance" }],
};

describe("SiteConfig & security boundaries", () => {
  it("parses valid retail config and strips contact.email from public output", () => {
    const parsed = SiteConfig.parse(validRetailConfig);
    expect(() => assertThemeContrast(parsed.theme)).not.toThrow();
    const pub = stripServerSecrets(parsed);
    expect("email" in pub.contact).toBe(false);
    expect(pub.contact.phone).toBe("+919876543210");
  });

  it("rejects non-embed maps URLs and empty hours", () => {
    expect(() =>
      SiteConfig.parse({
        ...validRetailConfig,
        location: { ...validRetailConfig.location, mapsEmbedUrl: "https://maps.app.goo.gl/xyz" },
      })
    ).toThrow();

    expect(() => SiteConfig.parse({ ...validRetailConfig, hours: [] })).toThrow();
  });

  it("rejects low-contrast accent theme", () => {
    expect(() =>
      assertThemeContrast({
        ...validRetailConfig.theme,
        accent: "#FDE047", // bright yellow fails white text contrast
      })
    ).toThrow(/contrast/i);
  });
});
