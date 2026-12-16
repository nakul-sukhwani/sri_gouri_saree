import { SiteConfig, stripServerSecrets } from "@locallift/backend";
import { describe, expect, it } from "vitest";
import { buildLocalBusinessJsonLd } from "../src/lib/jsonld";
import { buildMetadata } from "../src/lib/seo";

const sampleRetail = stripServerSecrets(
  SiteConfig.parse({
    niche: "retail",
    name: "Matangi Collections",
    domain: "https://matangi.example.com",
    tagline: "Dress Beautiful.",
    description:
      "Explore handcrafted Banarasi sarees, designer ethnic suits, and festive kurtis in Johari Bazaar, Jaipur.",
    priceRange: "₹₹",
    theme: { primary: "#0F1A11", accent: "#C2185B" },
    assets: { logo: "/logo.svg", heroImage: "/hero.webp" },
    contact: { phone: "+919876543210", whatsapp: "919876543210", email: "hidden@example.com" },
    location: {
      street: "14 Johari Bazaar",
      locality: "Johari Bazaar",
      city: "Jaipur",
      state: "Rajasthan",
      pin: "302003",
      lat: 26.9124,
      lng: 75.8266,
      mapsUrl: "https://maps.google.com/?q=26.9124,75.8266",
      mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18",
    },
    hours: [{ days: ["Mon", "Tue"], opens: "10:00", closes: "20:00" }],
    categories: ["Suits"],
  })
);

describe("SEO metadata & JSON-LD", () => {
  it("enforces title <= 60 chars, description <= 155 chars, and canonical URL", () => {
    const meta = buildMetadata(sampleRetail, {
      title: "Very Long Boutique Title That Should Be Truncated Safely Beyond Sixty Characters",
      path: "/gallery",
    });
    expect(String(meta.title).length).toBeLessThanOrEqual(60);
    expect(String(meta.description).length).toBeLessThanOrEqual(155);
    expect(meta.alternates?.canonical).toBe("https://matangi.example.com/gallery");
  });

  it("emits exactly one LocalBusiness subtype without email or aggregateRating", () => {
    const [business, breadcrumbs] = buildLocalBusinessJsonLd(sampleRetail, [
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/gallery" },
    ]);
    const serialized = JSON.stringify([business, breadcrumbs]);
    const parsed = JSON.parse(serialized) as Array<Record<string, unknown>>;
    expect(parsed[0]?.["@type"]).toBe("ClothingStore");
    expect(parsed[1]?.["@type"]).toBe("BreadcrumbList");
    expect(serialized).not.toContain("hidden@example.com");
    expect(serialized).not.toContain("aggregateRating");
  });
});
