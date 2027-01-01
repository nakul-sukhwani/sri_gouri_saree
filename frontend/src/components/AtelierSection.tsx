import type { PublicSiteConfig } from "@locallift/backend";
import { Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function AtelierSection({ config }: { config: PublicSiteConfig }) {
  const firstHours = config.hours[0];
  const hoursLine = firstHours
    ? `Open Daily, ${firstHours.opens} – ${firstHours.closes}`
    : "Visit us in-store";
  const imageSrc =
    config.assets.atelierImage ??
    (config.niche === "retail"
      ? "/atelier.webp"
      : config.assets.gallery[0]?.src ?? config.assets.heroImage);

  return (
    <section
      className="border-t"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "color-mix(in srgb, var(--color-ink-body) 10%, transparent)",
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-8 md:grid-cols-12 md:gap-14 md:py-20">
        <div className="scroll-reveal md:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border p-2"
            style={{
              backgroundColor: "var(--color-card)",
              borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-lg">
              <Image
                src={imageSrc}
                alt={`Inside ${config.name} in ${config.location.locality}, ${config.location.city}`}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="scroll-reveal md:col-span-6">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--color-bronze)" }}
          >
            The Atelier Experience
          </p>
          <h2
            className="mt-2 font-heading text-3xl font-normal leading-tight tracking-tight sm:text-4xl"
            style={{ color: "var(--color-primary)" }}
          >
            {config.about?.headline ?? `Handcrafted Heritage in ${config.location.locality}`}
          </h2>
          <p className="mt-4 text-sm leading-relaxed sm:text-[15px]" style={{ color: "var(--color-ink-body)" }}>
            {config.about?.story ?? config.description}
          </p>

          <dl
            className="mt-6 divide-y border-y text-sm"
            style={{ borderColor: "color-mix(in srgb, var(--color-ink-body) 18%, transparent)" }}
          >
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--color-ink-body)" }}>
                Address
              </dt>
              <dd className="text-right font-medium" style={{ color: "var(--color-primary)" }}>
                {config.location.landmark ? `${config.location.landmark}, ` : ""}
                {config.location.city}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--color-ink-body)" }}>
                Hours
              </dt>
              <dd className="text-right font-medium" style={{ color: "var(--color-primary)" }}>
                {hoursLine}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--color-ink-body)" }}>
                Styling
              </dt>
              <dd className="text-right font-medium" style={{ color: "var(--color-primary)" }}>
                In-Store Appointments &amp; WhatsApp Help
              </dd>
            </div>
          </dl>

          <div className="mt-7">
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-hover)]"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              <Calendar className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              <span>Book a Store Visit / Consultation</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
