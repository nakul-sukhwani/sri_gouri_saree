import { getPublicConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  return buildMetadata(config, {
    title: `Offers | ${config.name}`,
    path: "/offers",
  });
}

export default function OffersPage() {
  const config = getPublicConfig();
  const jsonLd = buildLocalBusinessJsonLd(config, [
    { name: "Home", path: "/" },
    { name: "Offers", path: "/offers" },
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-8">
        <div className="hero-reveal max-w-2xl">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--color-bronze)" }}
          >
            Seasonal Privileges
          </p>
          <h1
            className="mt-2 font-heading text-4xl font-normal tracking-tight sm:text-5xl"
            style={{ color: "var(--color-primary)" }}
          >
            In-Store Offers
          </h1>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "var(--color-ink-body)" }}>
            Current seasonal previews and private styling privileges at {config.name}.
          </p>
        </div>

        {config.offers.length === 0 ? (
          <p
            className="scroll-reveal mt-10 rounded-xl border p-8 text-sm"
            style={{
              backgroundColor: "var(--color-card)",
              borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
              color: "var(--color-ink-body)",
            }}
          >
            Visit us in-store or message us on WhatsApp for today&apos;s highlights.
          </p>
        ) : (
          <div className="stagger-grid mt-10 grid gap-5 md:grid-cols-2">
            {config.offers.map((offer) => (
              <div
                key={offer.title}
                className="rounded-xl border p-7"
                style={{
                  backgroundColor: "var(--color-card)",
                  borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
                }}
              >
                {offer.validTill && (
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: "var(--color-bronze)" }}
                  >
                    Valid till {offer.validTill}
                  </p>
                )}
                <h2 className="mt-2 font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
                  {offer.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-ink-body)" }}>
                  {offer.details}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            <span>Book an Appointment</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
