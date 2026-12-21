import type { PublicSiteConfig } from "@locallift/backend";
import { MapPin, MessageCircle, Phone } from "lucide-react";

export function StickyMobileBar({ config }: { config: PublicSiteConfig }) {
  const waHref = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${config.name}, I found your website and have a question.`
  )}`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t px-3 py-2 backdrop-blur-sm md:hidden"
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-card) 96%, transparent)",
        borderColor: "color-mix(in srgb, var(--color-ink-body) 18%, transparent)",
      }}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${config.contact.phone}`}
          data-umami-event="click_call"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border text-xs font-semibold"
          style={{
            borderColor: "color-mix(in srgb, var(--color-ink-body) 30%, transparent)",
            color: "var(--color-primary)",
          }}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          data-umami-event="click_whatsapp"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full text-xs font-semibold text-white"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={config.location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-umami-event="click_directions"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border text-xs font-semibold"
          style={{
            borderColor: "color-mix(in srgb, var(--color-ink-body) 30%, transparent)",
            color: "var(--color-primary)",
          }}
        >
          <MapPin className="h-4 w-4" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
