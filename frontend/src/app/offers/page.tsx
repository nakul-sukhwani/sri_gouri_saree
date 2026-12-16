import { getPublicConfig } from "@locallift/backend";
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
      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="hero-reveal">
          <h1 className="font-heading text-3xl font-bold text-neutral-900 sm:text-4xl">In-Store Offers</h1>
          <p className="mt-2 text-neutral-700">Current seasonal previews and store benefits at {config.name}.</p>
        </div>

        {config.offers.length === 0 ? (
          <p className="scroll-reveal mt-8 rounded-2xl border border-neutral-200 bg-white p-6 text-neutral-600">
            Visit us in-store or message us on WhatsApp for today&apos;s highlights.
          </p>
        ) : (
          <div className="stagger-grid mt-8 grid gap-4">
            {config.offers.map((offer) => (
              <div key={offer.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h2 className="font-heading text-xl font-bold text-neutral-900">{offer.title}</h2>
                <p className="mt-1.5 text-neutral-700">{offer.details}</p>
                {offer.validTill && (
                  <p className="mt-2 text-xs font-medium" style={{ color: "var(--color-accent)" }}>
                    Valid till {offer.validTill}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-full px-6 text-sm font-semibold text-white"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Enquire or Visit Store
          </Link>
        </div>
      </section>
    </>
  );
}
