import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  appendEnquiry,
  deleteEnquiry,
  deleteGalleryPhoto,
  deleteShopVideo,
  detectImageExtension,
  detectVideoExtension,
  listEnquiries,
  saveGalleryPhoto,
  saveShopVideo,
  updateEnquiryStatus,
  writeClientConfig,
} from "../src/admin/store";

const tempDirs: string[] = [];

function makeTempRepo(slug = "test-shop"): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "locallift-admin-"));
  fs.mkdirSync(path.join(dir, "clients", slug, "public"), { recursive: true });
  fs.mkdirSync(path.join(dir, "frontend", "public"), { recursive: true });
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    fs.rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

describe("admin store", () => {
  it("detects valid image magic bytes and rejects non-images", () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);
    const html = new TextEncoder().encode("<script>alert(1)</script>");
    expect(detectImageExtension(png)).toBe(".png");
    expect(detectImageExtension(jpg)).toBe(".jpg");
    expect(detectImageExtension(webp)).toBe(".webp");
    expect(detectImageExtension(html)).toBeNull();
  });

  it("saves and deletes gallery photos safely in both client and frontend public dirs", () => {
    const root = makeTempRepo();
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const saved = saveGalleryPhoto("Bridal Saree!.png", png, "test-shop", root);
    expect(saved.src).toMatch(/^\/gallery\/bridal-saree-[0-9a-f]{6}\.png$/);
    expect(fs.existsSync(path.join(root, "clients", "test-shop", "public", saved.src))).toBe(true);
    expect(fs.existsSync(path.join(root, "frontend", "public", saved.src))).toBe(true);

    expect(() => deleteGalleryPhoto("/gallery/../../secret.txt", "test-shop", root)).toThrow();
    expect(deleteGalleryPhoto(saved.src, "test-shop", root)).toBe(true);
    expect(fs.existsSync(path.join(root, "clients", "test-shop", "public", saved.src))).toBe(false);
  });

  it("manages enquiries lifecycle", () => {
    const root = makeTempRepo();
    const created = appendEnquiry(
      { name: "Meera", phone: "9876543210", message: "Bridal saree enquiry" },
      "test-shop",
      root
    );
    expect(listEnquiries("test-shop", root)).toHaveLength(1);
    const updated = updateEnquiryStatus(created.id, "contacted", "test-shop", root);
    expect(updated?.status).toBe("contacted");
    expect(deleteEnquiry(created.id, "test-shop", root)).toBe(true);
    expect(listEnquiries("test-shop", root)).toHaveLength(0);
  });

  it("validates and writes site.config.ts", () => {
    const root = makeTempRepo();
    const valid = {
      niche: "retail",
      name: "Test Shop",
      domain: "https://testshop.example.com",
      tagline: "Crafted Sarees",
      description: "Handcrafted silk sarees and festive designer suits available in-store in Jaipur.",
      priceRange: "₹₹",
      theme: { primary: "#1E1B1C", accent: "#7E2419" },
      assets: { logo: "/logo.webp", heroImage: "/hero.webp", gallery: [] },
      contact: { phone: "+919876543210", whatsapp: "919876543210", email: "owner@example.com" },
      location: {
        street: "12 Main Road",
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
      categories: ["Sarees"],
    };
    writeClientConfig(valid, "test-shop", root);
    const written = fs.readFileSync(path.join(root, "clients", "test-shop", "site.config.ts"), "utf8");
    expect(written).toContain("export default config;");
    expect(() => writeClientConfig({ ...valid, description: "Too short" }, "test-shop", root)).toThrow();
  });

  it("validates, saves, and deletes shop videos safely", () => {
    const root = makeTempRepo();
    const mp4 = new Uint8Array([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d]);
    const webm = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 0, 0, 0, 0, 0, 0, 0, 0]);
    const avif = new Uint8Array([0, 0, 0, 0x1c, 0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66]);
    expect(detectVideoExtension(mp4)).toBe(".mp4");
    expect(detectVideoExtension(webm)).toBe(".webm");
    expect(detectVideoExtension(avif)).toBeNull();

    const saved = saveShopVideo("Shop Tour.mp4", mp4, "test-shop", root);
    expect(saved.src).toMatch(/^\/video\/shop-tour-[0-9a-f]{6}\.mp4$/);
    expect(fs.existsSync(path.join(root, "clients", "test-shop", "public", saved.src))).toBe(true);
    expect(fs.existsSync(path.join(root, "frontend", "public", saved.src))).toBe(true);
    expect(deleteShopVideo(saved.src, "test-shop", root)).toBe(true);
  });
});
