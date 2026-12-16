"use client";

import type { PublicSiteConfig } from "@locallift/backend";
import { MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

type GalleryItem = PublicSiteConfig["assets"]["gallery"][number];

export function GalleryClient({ config }: { config: PublicSiteConfig }) {
  const items = config.assets.gallery;
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category).filter((c): c is string => Boolean(c))))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("category");
    if (param && categories.includes(param)) {
      setSelectedCategory(param);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const visible =
    selectedCategory === "All" ? items : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className="min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors"
                style={
                  active
                    ? { backgroundColor: "var(--color-accent)", borderColor: "var(--color-accent)", color: "#FFFFFF" }
                    : { backgroundColor: "#FFFFFF", borderColor: "#D4D4D4", color: "#1A1A1A" }
                }
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="rounded-xl border border-neutral-200 bg-white p-8 text-center text-neutral-600">
          No photos in this category yet.
        </p>
      ) : (
        <div className="stagger-grid grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group overflow-hidden rounded-xl border border-neutral-200/80 bg-white text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-3">
                <p className="text-[13px] font-semibold leading-snug text-neutral-900 sm:text-sm">{item.title ?? item.alt}</p>
                {item.category && (
                  <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--color-accent)" }}>
                    {item.category}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title ?? activeItem.alt}
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white">
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[3/4] w-full bg-neutral-100">
              <Image src={activeItem.src} alt={activeItem.alt} fill className="object-cover object-top" />
            </div>
            <div className="p-5">
              <h3 className="font-heading text-xl font-bold text-neutral-900">{activeItem.title ?? activeItem.alt}</h3>
              {activeItem.caption && <p className="mt-1 text-sm text-neutral-600">{activeItem.caption}</p>}
              <a
                href={`https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
                  `Hi ${config.name}, I'm interested in "${activeItem.title ?? activeItem.alt}" from your gallery.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="click_whatsapp"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full text-sm font-semibold text-white"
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
