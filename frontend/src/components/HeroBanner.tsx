import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HeroVideoFrame } from "./HeroVideoFrame";

export function HeroBanner({ config }: { config: PublicSiteConfig }) {
  const preset = getNichePreset(config.niche);
  const categories = preset.getCategoryHighlights(config);
  const [tagLead, tagSub] = config.tagline.split("·").map((s) => s.trim());

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-8 md:min-h-[580px] md:grid-cols-12 md:gap-12 md:py-12">
        <div className="hero-reveal md:col-span-6 lg:col-span-5">
          {/* Editorial Royal Crest Lockup */}
          <div className="mb-7 flex items-center gap-4">
            <div className="hero-crest-reveal group relative flex h-32 w-32 shrink-0 items-center justify-center sm:h-36 sm:w-36 lg:h-40 lg:w-40">
              {/* Soft ivory-gold radial halo melting the emblem into the surface */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in srgb, var(--color-card-soft) 72%, transparent) 0%, color-mix(in srgb, var(--color-highlight) 16%, transparent) 52%, transparent 74%)",
                }}
              />

              {/* Concentric antique-gold hairline ring & cardinal diamonds */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 180"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="86"
                  fill="none"
                  stroke="var(--color-highlight)"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                  strokeDasharray="2 5"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="79"
                  fill="none"
                  stroke="var(--color-highlight)"
                  strokeOpacity="0.6"
                  strokeWidth="0.75"
                />
                <path
                  d="M90 1 L93 4 L90 7 L87 4 Z M179 90 L176 93 L173 90 L176 87 Z M90 179 L93 176 L90 173 L87 176 Z M1 90 L4 93 L7 90 L4 87 Z"
                  fill="var(--color-highlight)"
                  fillOpacity="0.85"
                />
              </svg>

              <div className="relative h-[82%] w-[82%] overflow-hidden rounded-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                <Image
                  src={config.assets.logo}
                  alt={`${config.name} emblem`}
                  width={160}
                  height={160}
                  priority
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* Ornamental horizontal rule anchoring the crest to the right edge */}
            <div aria-hidden="true" className="hidden min-w-0 flex-1 items-center gap-2 sm:flex">
              <span
                className="h-px flex-1"
                style={{
                  background:
                    "linear-gradient(to right, color-mix(in srgb, var(--color-highlight) 70%, transparent), transparent)",
                }}
              />
            </div>
          </div>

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

          {config.heroHeadline ? (
            <div className="mt-4 flex flex-col items-center text-center md:max-w-md">
              <h1
                className="whitespace-pre-line font-heading text-3xl font-normal leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]"
                style={{ color: "var(--color-accent)" }}
              >
                {config.heroHeadline}
              </h1>
              <span
                aria-hidden="true"
                className="my-4 inline-block h-2.5 w-2.5 rotate-45"
                style={{ backgroundColor: "var(--color-highlight)" }}
              />
              <p
                className="max-w-md text-sm leading-relaxed sm:text-[15px]"
                style={{ color: "var(--color-ink-body)" }}
              >
                {config.description}
              </p>
            </div>
          ) : (
            <>
              <h1
                className="mt-3 font-heading text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]"
                style={{ color: "var(--color-primary)" }}
              >
                {config.name}
              </h1>

              {categories.length > 0 && (
                <p className="mt-2.5 text-base" style={{ color: "var(--color-ink-body)" }}>
                  {categories.slice(0, 3).join("  •  ")}
                </p>
              )}

              <p
                className="mt-3.5 max-w-md text-sm leading-relaxed sm:text-[15px]"
                style={{ color: "var(--color-ink-body)" }}
              >
                {config.description}
              </p>
            </>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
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
          <div className="relative mx-auto max-w-[440px] p-4 sm:p-5">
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

            {config.assets.heroVideo || config.niche === "retail" ? (
              <HeroVideoFrame
                videoSrc={config.assets.heroVideo}
                posterSrc={config.assets.heroImage}
                businessName={config.name}
              />
            ) : (
              <div className="hero-media-parallax relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--color-card)]">
                <Image
                  src={config.assets.heroImage}
                  alt={`${config.name} in ${config.location.locality}, ${config.location.city}`}
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
