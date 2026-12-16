import type { PublicSiteConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function GalleryShowcase({ config }: { config: PublicSiteConfig }) {
  const all = config.assets.gallery;
  if (all.length === 0) return null;

  const featured = all.filter((item) => item.featured);
  const preview = (featured.length > 0 ? featured : all).slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-neutral-300" />
        <h2 className="font-heading text-center text-xl font-bold uppercase tracking-wider text-neutral-900 sm:text-2xl">
          Our <span style={{ color: "var(--color-accent)" }}>Gallery</span>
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

      <div className="stagger-grid grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {preview.map((item) => (
          <Link
            key={item.src}
            href={item.category ? `/gallery?category=${encodeURIComponent(item.category)}` : "/gallery"}
            className="group block overflow-hidden rounded-xl border border-neutral-200/80 bg-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="px-3 py-3 sm:px-3.5">
              <p className="text-[13px] font-semibold leading-snug text-neutral-900 sm:text-sm">
                {item.title ?? item.alt}
              </p>
              {item.category && (
                <p className="mt-0.5 text-xs font-semibold" style={{ color: "var(--color-accent)" }}>
                  {item.category}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
