import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroBanner({ config }: { config: PublicSiteConfig }) {
  const preset = getNichePreset(config.niche);
  const categories = preset.getCategoryHighlights(config);
  const words = config.name.trim().split(" ");
  const hasMultiple = words.length >= 3;
  const line1 = hasMultiple ? words.slice(0, 2).join(" ") : (words[0] ?? config.name);
  const line2 = hasMultiple ? words.slice(2).join(" ") : words.slice(1).join(" ");
  const [tagLead, tagSub] = config.tagline.split("·").map((s) => s.trim());
  const firstHours = config.hours[0];

  return (
    <section
      className="relative overflow-hidden border-b text-white"
      style={{
        backgroundColor: "var(--color-dark-surface)",
        borderColor: "color-mix(in srgb, var(--color-highlight) 50%, transparent)",
      }}
    >
      {/* Subtle woven damask motif echoing heritage silk texture */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.07]"
      >
        <defs>
          <pattern id="hero-damask" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M32 6 C39 18, 46 25, 58 32 C46 39, 39 46, 32 58 C25 46, 18 39, 6 32 C18 25, 25 18, 32 6Z"
              fill="none"
              stroke="#D9A74A"
              strokeWidth="0.9"
            />
            <circle cx="32" cy="32" r="4" fill="none" stroke="#D9A74A" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="3" fill="#D9A74A" />
            <circle cx="64" cy="0" r="3" fill="#D9A74A" />
            <circle cx="0" cy="64" r="3" fill="#D9A74A" />
            <circle cx="64" cy="64" r="3" fill="#D9A74A" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-damask)" />
      </svg>

      {/* Soft warm radial glow behind the brand stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 z-0 h-[460px] w-[560px] -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-highlight), transparent 70%)" }}
      />

      {/* Full-bleed right portrait (no abrupt right margin gap) */}
      <div className="hero-media-parallax relative h-60 w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[56%]">
        <Image
          src={config.assets.heroImage}
          alt={`${config.name} in ${config.location.locality}, ${config.location.city}`}
          fill
          priority
          className="object-cover object-[78%_top] md:object-top"
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, var(--color-dark-surface) 0%, color-mix(in srgb, var(--color-dark-surface) 92%, transparent) 16%, color-mix(in srgb, var(--color-dark-surface) 45%, transparent) 38%, transparent 66%)",
          }}
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, transparent 48%, var(--color-dark-surface) 100%), linear-gradient(90deg, color-mix(in srgb, var(--color-dark-surface) 75%, transparent) 0%, transparent 45%)",
          }}
        />
      </div>

      {/* Ornamental antique-gold corner brackets framing the copy side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 z-10 hidden h-10 w-10 border-l border-t md:block"
        style={{ borderColor: "color-mix(in srgb, var(--color-highlight) 65%, transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 z-10 hidden h-10 w-10 border-b border-l md:block"
        style={{ borderColor: "color-mix(in srgb, var(--color-highlight) 65%, transparent)" }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center px-4 py-7 sm:px-6 md:min-h-[480px] md:grid-cols-12 md:py-16">
        <div className="hero-reveal hero-copy-parallax text-center md:col-span-7 md:pr-8 md:text-left">
          <div className="flex flex-col items-center gap-2.5 md:flex-row md:items-center md:gap-3.5">
            <span
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border p-0.5"
              style={{
                borderColor: "var(--color-highlight)",
                backgroundColor: "color-mix(in srgb, var(--color-dark-surface) 70%, transparent)",
              }}
            >
              <Image
                src={config.assets.logo}
                alt={`${config.name} crest`}
                width={42}
                height={42}
                className="rounded-full"
              />
            </span>
            <div className="leading-snug">
              <p
                className="text-sm font-semibold tracking-wider"
                style={{ color: "var(--color-highlight)" }}
              >
                {tagLead}
              </p>
              {tagSub && (
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-neutral-300">
                  {tagSub}
                </p>
              )}
            </div>
          </div>

          <h1 className="mt-5 font-heading text-4xl font-bold uppercase leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-[#FBF6EC]">{line1}</span>
            {line2 && (
              <span className="block" style={{ color: "var(--color-highlight)" }}>
                {line2}
              </span>
            )}
          </h1>

          {/* Tapered gold divider rule with center diamond */}
          <div className="mx-auto mt-5 flex max-w-xs items-center gap-3 md:mx-0" aria-hidden="true">
            <span
              className="h-px flex-1"
              style={{ background: "linear-gradient(90deg, var(--color-highlight), transparent)" }}
            />
            <span
              className="h-2 w-2 rotate-45"
              style={{ backgroundColor: "var(--color-highlight)" }}
            />
            <span
              className="h-px flex-1"
              style={{ background: "linear-gradient(270deg, var(--color-highlight), transparent)" }}
            />
          </div>

          <p className="mt-4 max-w-lg text-base text-neutral-200 sm:text-lg">
            {categories.length > 0 ? categories.slice(0, 3).join("  •  ") : config.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
            <Link
              href={preset.heroCtaHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full px-7 text-sm font-bold tracking-wide transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
              style={{ backgroundColor: "var(--color-highlight)", color: "var(--color-dark-surface)" }}
            >
              <span>{preset.heroCtaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border px-6 text-sm font-semibold text-[#FBF6EC] transition-colors hover:bg-white/10"
              style={{ borderColor: "color-mix(in srgb, var(--color-highlight) 65%, transparent)" }}
            >
              <span>Visit Store</span>
            </Link>
          </div>

          <p className="mt-6 flex items-center justify-center gap-1.5 text-xs tracking-wide text-neutral-300 md:justify-start">
            <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--color-highlight)" }} aria-hidden="true" />
            <span>
              {config.location.locality}, {config.location.city}
              {firstHours ? ` · Open Daily ${firstHours.opens} – ${firstHours.closes}` : ""}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
