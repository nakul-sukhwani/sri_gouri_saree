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
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="hero-reveal">
          <h1 className="font-heading text-3xl font-bold text-neutral-900 sm:text-4xl">
            Visit {config.name}
          </h1>
          <p className="mt-2 text-neutral-700">
            {config.location.street}, {config.location.locality}, {config.location.city}
          </p>
        </div>

        <div className="stagger-grid mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-900">Address</p>
                  <p className="text-sm text-neutral-700">
                    {config.location.street}, {config.location.locality}, {config.location.city}, {config.location.state} -{" "}
                    {config.location.pin}
                  </p>
                  {config.location.landmark && (
                    <p className="mt-0.5 text-xs text-neutral-500">Landmark: {config.location.landmark}</p>
                  )}
                  <a
                    href={config.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="click_directions"
                    className="mt-2 inline-block text-sm font-semibold underline"
                    style={{ color: "var(--color-accent)" }}
                  >
                    Get Directions on Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-900">Opening Hours</p>
                  <ul className="mt-1 space-y-1 text-sm text-neutral-700">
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-neutral-300 px-5 text-sm font-semibold text-neutral-900"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{config.contact.phone}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="click_whatsapp"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"
                  style={{ backgroundColor: "var(--color-accent)" }}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="scroll-reveal overflow-hidden rounded-2xl border border-neutral-200 bg-white">
              <iframe
                src={config.location.mapsEmbedUrl}
                title={`Map location for ${config.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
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
