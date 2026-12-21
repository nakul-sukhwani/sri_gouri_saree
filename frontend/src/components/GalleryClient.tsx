"use client";

import type { PublicSiteConfig } from "@locallift/backend";
import { MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

type GalleryItem = PublicSiteConfig["assets"]["gallery"][number];

export function GalleryClient({ config }: { config: PublicSiteConfig }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const items = config.assets.gallery;
  const categories = [
    "All",
    ...Array.from(new Set(items.map((i) => i.category).filter((c): c is string => Boolean(c)))),
  ];

  const rawParam = searchParams.get("category") ?? "All";
  const selectedCategory = categories.includes(rawParam) ? rawParam : "All";
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  function selectCategory(cat: string) {
    const nextUrl = cat === "All" ? pathname : `${pathname}?category=${encodeURIComponent(cat)}`;
    router.replace(nextUrl, { scroll: false });
  }

  const visible =
    selectedCategory === "All" ? items : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Gallery categories">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(cat)}
                className="min-h-[40px] rounded-full border px-5 text-xs font-semibold tracking-wide transition-colors"
                style={
                  active
                    ? {
                        backgroundColor: "var(--color-accent)",
                        borderColor: "var(--color-accent)",
                        color: "#FFFFFF",
                      }
                    : {
                        backgroundColor: "var(--color-card)",
                        borderColor: "color-mix(in srgb, var(--color-ink-body) 25%, transparent)",
                        color: "var(--color-primary)",
                      }
                }
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {visible.length === 0 ? (
        <p
          className="rounded-xl border p-8 text-center text-sm"
          style={{
            backgroundColor: "var(--color-card)",
            borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
            color: "var(--color-ink-body)",
          }}
        >
          No photos in this category yet.
        </p>
      ) : (
        <div className="stagger-grid grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group overflow-hidden rounded-xl border p-2.5 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 sm:p-3"
              style={{
                backgroundColor: "var(--color-card)",
                borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
              }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[var(--color-card-soft)]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-1 pt-3 pb-1">
                {item.category && (
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: "var(--color-bronze)" }}
                  >
                    {item.category}
                  </p>
                )}
                <p
                  className="mt-0.5 font-heading text-base font-normal leading-snug sm:text-lg"
                  style={{ color: "var(--color-primary)" }}
                >
                  {item.title ?? item.alt}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title ?? activeItem.alt}
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl p-3"
            style={{ backgroundColor: "var(--color-card)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[3/4] max-h-[65vh] w-full overflow-hidden rounded-xl bg-[var(--color-card-soft)]">
              <Image src={activeItem.src} alt={activeItem.alt} fill className="object-cover object-top" />
            </div>
            <div className="px-2 pt-4 pb-2">
              {activeItem.category && (
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: "var(--color-bronze)" }}
                >
                  {activeItem.category}
                </p>
              )}
              <h3 className="mt-0.5 font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
                {activeItem.title ?? activeItem.alt}
              </h3>
              {activeItem.caption && (
                <p className="mt-1 text-sm" style={{ color: "var(--color-ink-body)" }}>
                  {activeItem.caption}
                </p>
              )}
              <a
                href={`https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
                  `Hi ${config.name}, I'm interested in "${activeItem.title ?? activeItem.alt}" from your gallery.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="click_whatsapp"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                style={{ backgroundColor: "var(--color-accent)" }}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
