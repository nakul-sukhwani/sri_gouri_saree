import type { PublicSiteConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function TrendingCategories({ config }: { config: PublicSiteConfig }) {
  const items = config.assets.gallery.slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="scroll-reveal mb-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-neutral-300" />
        <h2 className="font-heading text-center text-lg font-bold uppercase tracking-wider text-neutral-900 sm:text-xl">
          Featured <span style={{ color: "var(--color-accent)" }}>Highlights</span>
        </h2>
        <div className="h-px flex-1 bg-neutral-300" />
        <Link
          href="/gallery"
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold transition-opacity hover:opacity-80"
          style={{ color: "var(--color-accent)" }}
        >
          <span>View All</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="stagger-grid grid grid-cols-3 gap-4 sm:grid-cols-6">
        {items.map((item) => (
          <Link
            key={item.src}
            href={item.category ? `/gallery?category=${encodeURIComponent(item.category)}` : "/gallery"}
            className="group flex flex-col items-center text-center"
          >
            <div className="relative aspect-square w-24 overflow-hidden rounded-full border-2 border-neutral-200 bg-white sm:w-28 lg:w-32">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="mt-2.5 text-xs font-semibold text-neutral-800 sm:text-sm">
              {item.title ?? item.category ?? "View"}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
