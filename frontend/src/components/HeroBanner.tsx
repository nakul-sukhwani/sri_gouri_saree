import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroBanner({ config }: { config: PublicSiteConfig }) {
  const preset = getNichePreset(config.niche);
  const categories = preset.getCategoryHighlights(config);
  const [tagLead, tagSub] = config.tagline.split("·").map((s) => s.trim());

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-8 md:min-h-[620px] md:grid-cols-12 md:gap-12 md:py-16">
        <div className="hero-reveal md:col-span-6 lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="text-lg font-medium tracking-wide" style={{ color: "var(--color-bronze)" }}>
              {tagLead}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-16"
              style={{ backgroundColor: "color-mix(in srgb, var(--color-highlight) 70%, transparent)" }}
            />
          </div>

          {tagSub && (
            <p
              className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--color-accent)" }}
            >
              {tagSub}
            </p>
          )}

          <h1
            className="mt-4 font-heading text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.75rem]"
            style={{ color: "var(--color-primary)" }}
          >
            {config.name}
          </h1>

          {categories.length > 0 && (
            <p className="mt-3 text-base" style={{ color: "var(--color-ink-body)" }}>
              {categories.slice(0, 3).join("  •  ")}
            </p>
          )}

          <p
            className="mt-4 max-w-md text-sm leading-relaxed sm:text-[15px]"
            style={{ color: "var(--color-ink-body)" }}
          >
            {config.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href={preset.heroCtaHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-hover)]"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              <span>{preset.heroCtaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center rounded-full border px-6 text-xs font-semibold transition-colors hover:bg-black/5"
              style={{
                borderColor: "color-mix(in srgb, var(--color-ink-body) 35%, transparent)",
                color: "var(--color-primary)",
              }}
            >
              Visit Store
            </Link>
          </div>
        </div>

        {/* Framed portrait with 4 delicate antique-gold corner L-brackets */}
        <div className="relative md:col-span-6 lg:col-span-7">
          <div className="relative mx-auto max-w-[490px] p-4 sm:p-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-8 w-8 border-l border-t"
              style={{ borderColor: "var(--color-highlight)" }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-r border-t"
              style={{ borderColor: "var(--color-highlight)" }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b border-l"
              style={{ borderColor: "var(--color-highlight)" }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b border-r"
              style={{ borderColor: "var(--color-highlight)" }}
            />

            <div className="hero-media-parallax relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--color-card)]">
              <Image
                src={config.assets.heroImage}
                alt={`${config.name} in ${config.location.locality}, ${config.location.city}`}
                fill
                priority
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
