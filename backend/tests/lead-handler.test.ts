import { describe, expect, it, vi } from "vitest";
import { SiteConfig } from "../src/config/site.schema";
import { handleLeadPost } from "../src/lead/handler";

const config = SiteConfig.parse({
  niche: "retail",
  name: "Matangi Collections",
  domain: "https://matangi.example.com",
  tagline: "Dress Beautiful.",
  description: "Curated designer suits, Banarasi sarees, and festive kurtis in Jaipur with in-store styling.",
  priceRange: "₹₹",
  theme: { primary: "#0F1A11", accent: "#C2185B" },
  assets: { logo: "/logo.svg", heroImage: "/hero.svg" },
  contact: { phone: "+919876543210", whatsapp: "919876543210", email: "owner@example.com" },
  location: {
    street: "14 Johari Bazaar",
    locality: "Johari Bazaar",
    city: "Jaipur",
    state: "Rajasthan",
    pin: "302003",
    lat: 26.9124,
    lng: 75.7873,
    mapsUrl: "https://maps.google.com/?q=26.9124,75.7873",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18",
  },
  hours: [{ days: ["Mon", "Tue"], opens: "10:00", closes: "20:00" }],
  categories: ["Suits"],
});

const validPayload = {
  name: "Ananya\r\nBcc:evil@example.com",
  phone: "+91 98765 43210",
  message: "Looking for bridal sarees",
  consent: true,
  turnstileToken: "tok_123",
};

function makeReq(body: unknown, origin = "https://matangi.example.com", contentType = "application/json") {
  return new Request("https://matangi.example.com/api/lead", {
    method: "POST",
    headers: { "Content-Type": contentType, Origin: origin },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("handleLeadPost", () => {
  it("rejects mismatched origin in production", async () => {
    const res = await handleLeadPost(makeReq(validPayload, "https://evil.example.com"), config, {
      NEXT_PUBLIC_SITE_ENV: "production",
    });
    expect(res.status).toBe(403);
  });

  it("rejects payloads over 10 KB", async () => {
    const huge = { ...validPayload, message: "a".repeat(11000) };
    const res = await handleLeadPost(makeReq(huge), config, { NEXT_PUBLIC_SITE_ENV: "production" });
    expect(res.status).toBe(413);
  });

  it("strips CR/LF and delivers valid enquiry", async () => {
    const sendEmail = vi.fn().mockResolvedValue({ ok: true });
    const res = await handleLeadPost(
      makeReq(validPayload),
      config,
      { NEXT_PUBLIC_SITE_ENV: "production" },
      {
        verifyTurnstile: async () => true,
        checkRateLimit: async () => ({ allowed: true, failedOpen: false }),
        sendEmail,
      }
    );
    expect(res.status).toBe(200);
    expect(sendEmail).toHaveBeenCalledTimes(1);
    const sentLead = sendEmail.mock.calls[0][1];
    expect(sentLead.name).not.toMatch(/[\r\n]/);
    expect(sentLead.phone).toBe("9876543210");
  });

  it("returns whatsapp fallback when email delivery fails", async () => {
    const res = await handleLeadPost(
      makeReq(validPayload),
      config,
      { NEXT_PUBLIC_SITE_ENV: "production" },
      {
        verifyTurnstile: async () => true,
        checkRateLimit: async () => ({ allowed: true, failedOpen: false }),
        sendEmail: async () => ({ ok: false, error: "Resend down" }),
      }
    );
    expect(res.status).toBe(502);
    const body = (await res.json()) as { fallback?: string };
    expect(body.fallback).toBe("whatsapp");
  });

  it("saves enquiry locally in non-production when email service is unconfigured", async () => {
    const onEnquiry = vi.fn().mockResolvedValue(undefined);
    const res = await handleLeadPost(
      makeReq(validPayload, "http://localhost:3000"),
      config,
      { NEXT_PUBLIC_SITE_ENV: "preview" },
      {
        verifyTurnstile: async () => true,
        checkRateLimit: async () => ({ allowed: true, failedOpen: false }),
        sendEmail: async () => ({ ok: false, error: "Email service not configured" }),
        onEnquiry,
      }
    );
    expect(res.status).toBe(200);
    expect(onEnquiry).toHaveBeenCalledTimes(1);
  });
});
