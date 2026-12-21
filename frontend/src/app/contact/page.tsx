import { getPublicConfig } from "@locallift/backend";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  return buildMetadata(config, {
    title: `Contact & Directions | ${config.name}`,
    path: "/contact",
  });
}

export default function ContactPage() {
  const config = getPublicConfig();
  const jsonLd = buildLocalBusinessJsonLd(config, [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const waHref = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${config.name}, I'd like directions and store info.`
  )}`;

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="hero-reveal max-w-2xl">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--color-bronze)" }}
          >
            Appointments &amp; Directions
          </p>
          <h1
            className="mt-2 font-heading text-4xl font-normal tracking-tight sm:text-5xl"
            style={{ color: "var(--color-primary)" }}
          >
            Visit {config.name}
          </h1>
          <p className="mt-3 text-sm sm:text-base" style={{ color: "var(--color-ink-body)" }}>
            {config.location.street}, {config.location.locality}, {config.location.city}
          </p>
        </div>

        <div className="stagger-grid mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div
              className="space-y-5 rounded-xl border p-6 sm:p-7"
              style={{
                backgroundColor: "var(--color-card)",
                borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
              }}
            >
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--color-bronze)" }}>
                    Address
                  </p>
                  <p className="mt-1 text-sm" style={{ color: "var(--color-primary)" }}>
                    {config.location.street}, {config.location.locality}, {config.location.city}, {config.location.state} -{" "}
                    {config.location.pin}
                  </p>
                  {config.location.landmark && (
                    <p className="mt-0.5 text-xs" style={{ color: "var(--color-ink-body)" }}>
                      Landmark: {config.location.landmark}
                    </p>
                  )}
                  <a
                    href={config.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="click_directions"
                    className="mt-2 inline-block text-xs font-semibold underline underline-offset-2"
                    style={{ color: "var(--color-accent)" }}
                  >
                    Get Directions on Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--color-bronze)" }}>
                    Opening Hours
                  </p>
                  <ul className="mt-1 space-y-1 text-sm" style={{ color: "var(--color-primary)" }}>
                    {config.hours.map((slot, i) => (
                      <li key={i}>
                        {slot.days.join(", ")}: {slot.opens} – {slot.closes}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${config.contact.phone}`}
                  data-umami-event="click_call"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-xs font-semibold transition-colors hover:bg-black/5"
                  style={{
                    borderColor: "color-mix(in srgb, var(--color-ink-body) 30%, transparent)",
                    color: "var(--color-primary)",
                  }}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{config.contact.phone}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="click_whatsapp"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                  style={{ backgroundColor: "var(--color-accent)" }}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div
              className="scroll-reveal overflow-hidden rounded-xl border p-2"
              style={{
                backgroundColor: "var(--color-card)",
                borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
              }}
            >
              <iframe
                src={config.location.mapsEmbedUrl}
                title={`Map location for ${config.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full rounded-lg border-0"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <LeadForm config={config} />
          </div>
        </div>
      </section>
    </>
  );
}
