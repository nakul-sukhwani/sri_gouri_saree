"use client";

import type { SiteConfig } from "@locallift/backend";
import { Plus, Trash2 } from "lucide-react";
import { cardStyle, inputClass, inputStyle, labelClass, secondaryBtnClass, textareaClass } from "./styles";

interface MidpageTabProps {
  config: SiteConfig;
  images: string[];
  onChange: (next: SiteConfig) => void;
}

export function MidpageTab({ config, images, onChange }: MidpageTabProps) {
  return (
    <div className="space-y-6">
      {config.niche === "retail" && (
        <section className="rounded-xl border p-6" style={cardStyle}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
                Signature Collections
              </h2>
              <p className="text-xs" style={{ color: "var(--color-ink-body)" }}>
                Mid-page lookbook banners &amp; collections page cards.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...config,
                  collections: [
                    ...config.collections,
                    { title: "New Collection", description: "", image: images[0] },
                  ],
                })
              }
              className={secondaryBtnClass}
              style={{ ...cardStyle, color: "var(--color-primary)" }}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Collection</span>
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {config.collections.map((col, idx) => (
              <div key={idx} className="grid gap-3 border-t pt-4 sm:grid-cols-12" style={{ borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)" }}>
                <div className="sm:col-span-4">
                  <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Title</label>
                  <input
                    type="text"
                    value={col.title}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        collections: config.collections.map((c, i) => (i === idx ? { ...c, title: e.target.value } : c)),
                      })
                    }
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Description</label>
                  <input
                    type="text"
                    maxLength={200}
                    value={col.description ?? ""}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        collections: config.collections.map((c, i) =>
                          i === idx ? { ...c, description: e.target.value || undefined } : c
                        ),
                      })
                    }
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Banner Image</label>
                  <select
                    value={col.image ?? ""}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        collections: config.collections.map((c, i) =>
                          i === idx ? { ...c, image: e.target.value || undefined } : c
                        ),
                      })
                    }
                    className={inputClass}
                    style={inputStyle}
                  >
                    <option value="">Default</option>
                    {Array.from(new Set([...(col.image ? [col.image] : []), ...images])).map((src) => (
                      <option key={src} value={src}>{src}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end sm:col-span-1">
                  <button
                    type="button"
                    aria-label="Delete collection"
                    onClick={() =>
                      onChange({ ...config, collections: config.collections.filter((_, i) => i !== idx) })
                    }
                    className={secondaryBtnClass}
                    style={{ ...cardStyle, color: "var(--color-ink-body)" }}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t pt-5" style={{ borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)" }}>
            <label htmlFor="retail-cats" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Categories (comma separated)
            </label>
            <input
              id="retail-cats"
              type="text"
              value={config.categories.join(", ")}
              onChange={(e) =>
                onChange({
                  ...config,
                  categories: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                })
              }
              className={inputClass}
              style={inputStyle}
            />
          </div>
        </section>
      )}

      <section className="rounded-xl border p-6" style={cardStyle}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
            In-Store Offers
          </h2>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...config,
                offers: [...config.offers, { title: "Seasonal Offer", details: "" }],
              })
            }
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: "var(--color-primary)" }}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Offer</span>
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {config.offers.map((offer, idx) => (
            <div key={idx} className="grid gap-3 border-t pt-4 sm:grid-cols-12" style={{ borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)" }}>
              <div className="sm:col-span-4">
                <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Offer Title</label>
                <input
                  type="text"
                  value={offer.title}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      offers: config.offers.map((o, i) => (i === idx ? { ...o, title: e.target.value } : o)),
                    })
                  }
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
              <div className="sm:col-span-4">
                <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Details</label>
                <input
                  type="text"
                  maxLength={200}
                  value={offer.details}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      offers: config.offers.map((o, i) => (i === idx ? { ...o, details: e.target.value } : o)),
                    })
                  }
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Valid Till</label>
                <input
                  type="date"
                  value={offer.validTill ?? ""}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      offers: config.offers.map((o, i) =>
                        i === idx ? { ...o, validTill: e.target.value || undefined } : o
                      ),
                    })
                  }
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
              <div className="flex items-end sm:col-span-1">
                <button
                  type="button"
                  aria-label="Delete offer"
                  onClick={() => onChange({ ...config, offers: config.offers.filter((_, i) => i !== idx) })}
                  className={secondaryBtnClass}
                  style={{ ...cardStyle, color: "var(--color-ink-body)" }}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border p-6" style={cardStyle}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
            Customer Testimonials
          </h2>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...config,
                testimonials: [
                  ...config.testimonials,
                  { author: "", text: "", source: "Google" },
                ],
              })
            }
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: "var(--color-primary)" }}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Testimonial</span>
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {config.testimonials.map((t, idx) => (
            <div key={idx} className="space-y-3 border-t pt-4" style={{ borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)" }}>
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Customer Name</label>
                  <input
                    type="text"
                    maxLength={80}
                    value={t.author}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        testimonials: config.testimonials.map((x, i) =>
                          i === idx ? { ...x, author: e.target.value } : x
                        ),
                      })
                    }
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Source</label>
                  <select
                    value={t.source}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        testimonials: config.testimonials.map((x, i) =>
                          i === idx ? { ...x, source: e.target.value as "Google" | "Direct" } : x
                        ),
                      })
                    }
                    className={inputClass}
                    style={inputStyle}
                  >
                    <option value="Google">Google</option>
                    <option value="Direct">Direct</option>
                  </select>
                </div>
                <div className="flex items-end justify-end sm:col-span-3">
                  <button
                    type="button"
                    aria-label="Delete testimonial"
                    onClick={() =>
                      onChange({ ...config, testimonials: config.testimonials.filter((_, i) => i !== idx) })
                    }
                    className={secondaryBtnClass}
                    style={{ ...cardStyle, color: "var(--color-ink-body)" }}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
              <div>
                <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Quote (10–320 chars)</label>
                <textarea
                  rows={2}
                  maxLength={320}
                  value={t.text}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      testimonials: config.testimonials.map((x, i) =>
                        i === idx ? { ...x, text: e.target.value } : x
                      ),
                    })
                  }
                  className={textareaClass}
                  style={inputStyle}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
