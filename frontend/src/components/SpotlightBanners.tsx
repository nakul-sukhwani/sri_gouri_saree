import type { PublicSiteConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function SpotlightBanners({ config }: { config: PublicSiteConfig }) {
  const banners =
    config.niche === "retail" && config.collections.length > 0
      ? config.collections.slice(0, 2).map((c) => ({
          title: c.title,
          subtitle: c.description ?? "Explore our curated collection",
          image: c.image ?? config.assets.heroImage,
          href: `/gallery`,
        }))
      : config.offers.slice(0, 2).map((o) => ({
          title: o.title,
          subtitle: o.details,
          image: config.assets.gallery[0]?.src ?? config.assets.heroImage,
          href: "/offers",
        }));

  if (banners.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="stagger-grid grid gap-5 md:grid-cols-2">
        {banners.map((b, idx) => (
          <div
            key={b.title}
            className="group relative flex min-h-[240px] items-center overflow-hidden rounded-2xl border border-neutral-200/70 p-6 text-white sm:p-8"
            style={{ backgroundColor: "var(--color-dark-surface)" }}
          >
            <Image
              src={b.image}
              alt={b.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, color-mix(in srgb, var(--color-dark-surface) 92%, transparent) 0%, color-mix(in srgb, var(--color-dark-surface) 68%, transparent) 48%, color-mix(in srgb, var(--color-dark-surface) 18%, transparent) 100%)",
              }}
            />
            <div className="relative z-10 max-w-xs">
              <h3 className="font-heading text-2xl font-bold leading-tight sm:text-3xl">{b.title}</h3>
              <p className="mt-1.5 text-sm italic text-neutral-200">{b.subtitle}</p>
              <Link
                href={b.href}
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/60 bg-black/40 px-4 text-xs font-semibold text-white transition-colors hover:bg-black/75"
              >
                <span>{idx === 0 ? "Explore Collection" : "View Details"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
