import { describe, expect, it } from "vitest";
import { buildOfferWhatsAppUrl, formatOfferDate, getTodayIsoIST, isOfferActive } from "../src/lib/offers";

describe("offers IST helpers", () => {
  it("formats ISO dates like 31 December 2026 in IST", () => {
    expect(formatOfferDate("2026-12-31")).toBe("31 December 2026");
    expect(formatOfferDate("2027-01-05")).toBe("5 January 2027");
  });

  it("keeps offers visible through 23:59:59 IST and hides at midnight IST", () => {
    const beforeMidnightIST = new Date("2026-12-31T18:29:59.000Z"); // 2026-12-31 23:59:59 IST
    const atMidnightNextDayIST = new Date("2026-12-31T18:30:00.000Z"); // 2027-01-01 00:00:00 IST

    expect(getTodayIsoIST(beforeMidnightIST)).toBe("2026-12-31");
    expect(getTodayIsoIST(atMidnightNextDayIST)).toBe("2027-01-01");
    expect(isOfferActive("2026-12-31", beforeMidnightIST)).toBe(true);
    expect(isOfferActive("2026-12-31", atMidnightNextDayIST)).toBe(false);
    expect(isOfferActive(undefined, atMidnightNextDayIST)).toBe(true);
  });

  it("builds a pre-filled WhatsApp enquiry URL naming the offer", () => {
    const url = buildOfferWhatsAppUrl("919026961745", "Sri Gouri Saree", "Festive Bridal Trousseau Preview");
    expect(url.startsWith("https://wa.me/919026961745?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Festive Bridal Trousseau Preview");
  });
});
