import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroBanner({ config }: { config: PublicSiteConfig }) {
  const preset = getNichePreset(config.niche);
  const categories = preset.getCategoryHighlights(config);
  const words = config.name.trim().split(" ");
  const line1 = words[0] ?? config.name;
  const line2 = words.slice(1).join(" ");

  return (
    <section
      className="relative overflow-hidden text-white"
      style={{ backgroundColor: "var(--color-dark-surface)" }}
    >
      <div className="relative mx-auto grid max-w-7xl items-center md:min-h-[430px] md:grid-cols-12">
        {/* Seamless right-bleed editorial image */}
        <div className="hero-media-parallax relative h-64 w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[58%]">
          <Image
            src={config.assets.heroImage}
            alt={`${config.name} in ${config.location.locality}, ${config.location.city}`}
            fill
            priority
            className="object-cover object-top"
          />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, var(--color-dark-surface) 0%, rgba(15,26,17,0.75) 22%, rgba(15,26,17,0) 58%, rgba(15,26,17,0) 88%, var(--color-dark-surface) 100%)",
            }}
          />
          <div
            className="absolute inset-0 md:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(15,26,17,0) 55%, var(--color-dark-surface) 100%)",
            }}
          />
        </div>

        {/* Left botanical line art */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 bottom-0 z-0 hidden h-56 w-56 opacity-15 md:block"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path d="M20 180 C40 120, 90 90, 140 50" stroke="currentColor" strokeWidth="1.2" />
          <path d="M40 160 C35 120, 65 95, 95 100 C85 130, 65 155, 40 160Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M75 120 C70 85, 100 65, 128 72 C120 102, 98 118, 75 120Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="hero-reveal hero-copy-parallax relative z-10 px-4 py-8 text-center sm:px-6 md:col-span-6 md:py-14 md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-300">
            Welcome To
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
            <span className="block" style={{ color: "var(--color-highlight)" }}>
              {line1}
            </span>
            {line2 && (
              <span className="block" style={{ color: "var(--color-accent)" }}>
                {line2}
              </span>
            )}
          </h1>
          <p className="mt-3 text-base text-neutral-200 sm:text-lg">
            {categories.length > 0 ? categories.slice(0, 3).join("  •  ") : config.tagline}
          </p>
          <div className="mt-6 flex justify-center md:justify-start">
            <Link
              href={preset.heroCtaHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/50 bg-black/35 px-6 text-sm font-semibold text-white transition-all hover:border-white hover:bg-black/60"
            >
              <span>{preset.heroCtaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
