export function getTodayIsoIST(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isOfferActive(validTill?: string, now: Date = new Date()): boolean {
  if (!validTill) return true;
  return validTill >= getTodayIsoIST(now);
}

export function formatOfferDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00+05:30`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function buildOfferWhatsAppUrl(
  whatsapp: string,
  businessName: string,
  offerTitle: string
): string {
  const text = `Hi ${businessName}, I'd like to enquire about "${offerTitle}".`;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
}
