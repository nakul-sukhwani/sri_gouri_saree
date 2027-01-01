"use client";

import type { SiteConfig } from "@locallift/backend";
import { ImagePlus, Plus, Trash2, Video } from "lucide-react";
import Image from "next/image";
import type { ChangeEvent } from "react";
import { cardStyle, inputClass, inputStyle, labelClass, secondaryBtnClass, textareaClass } from "./styles";

interface HomeAboutTabProps {
  config: SiteConfig;
  images: string[];
  videos: string[];
  uploading: boolean;
  onChange: (next: SiteConfig) => void;
  onUpload: (file: File) => Promise<string | null>;
  onUploadVideo: (file: File) => Promise<string | null>;
}

export function HomeAboutTab({
  config,
  images,
  videos,
  uploading,
  onChange,
  onUpload,
  onUploadVideo,
}: HomeAboutTabProps) {
  const about = config.about ?? { headline: "", story: "", highlights: [] };

  function setAbout(patch: Partial<NonNullable<SiteConfig["about"]>>) {
    onChange({ ...config, about: { ...about, ...patch } });
  }

  async function handleAssetUpload(e: ChangeEvent<HTMLInputElement>, key: "heroImage" | "atelierImage") {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const src = await onUpload(file);
    if (src) onChange({ ...config, assets: { ...config.assets, [key]: src } });
  }

  async function handleVideoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const src = await onUploadVideo(file);
    if (src) onChange({ ...config, assets: { ...config.assets, heroVideo: src } });
  }

  const descLen = config.description.length;
  const descInvalid = descLen < 50 || descLen > 155;

  return (
    <div className="space-y-6">
      <section className="rounded-xl border p-6" style={cardStyle}>
        <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
          Hero &amp; Site Description
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="site-name" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Brand Name
            </label>
            <input
              id="site-name"
              type="text"
              value={config.name}
              onChange={(e) => onChange({ ...config, name: e.target.value })}
              className={inputClass}
              style={inputStyle}
            />
          </div>
          <div>
            <label htmlFor="site-price" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Price Range
            </label>
            <select
              id="site-price"
              value={config.priceRange}
              onChange={(e) => onChange({ ...config, priceRange: e.target.value as SiteConfig["priceRange"] })}
              className={inputClass}
              style={inputStyle}
            >
              <option value="₹">₹ (Budget)</option>
              <option value="₹₹">₹₹ (Moderate)</option>
              <option value="₹₹₹">₹₹₹ (Premium)</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="site-tagline" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
            Hero Tagline (use &ldquo;·&rdquo; to split lead and subtitle)
          </label>
          <input
            id="site-tagline"
            type="text"
            maxLength={80}
            value={config.tagline}
            onChange={(e) => onChange({ ...config, tagline: e.target.value })}
            className={inputClass}
            style={inputStyle}
          />
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="site-desc" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Main Description (Hero &amp; SEO Meta)
            </label>
            <span
              className="text-xs font-semibold"
              style={{ color: descInvalid ? "var(--color-accent)" : "var(--color-ink-body)" }}
            >
              {descLen} / 155 (min 50)
            </span>
          </div>
          <textarea
            id="site-desc"
            rows={3}
            maxLength={155}
            value={config.description}
            onChange={(e) => onChange({ ...config, description: e.target.value })}
            className={textareaClass}
            style={inputStyle}
          />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <ImagePickerField
            id="hero-img"
            label="Hero Image"
            value={config.assets.heroImage}
            images={images}
            uploading={uploading}
            onSelect={(src) => onChange({ ...config, assets: { ...config.assets, heroImage: src } })}
            onFile={(e) => void handleAssetUpload(e, "heroImage")}
          />
          <ImagePickerField
            id="atelier-img"
            label="About / Atelier Image"
            value={config.assets.atelierImage ?? "/atelier.webp"}
            images={images}
            uploading={uploading}
            onSelect={(src) => onChange({ ...config, assets: { ...config.assets, atelierImage: src } })}
            onFile={(e) => void handleAssetUpload(e, "atelierImage")}
          />
        </div>

        <div className="mt-6 border-t pt-5" style={{ borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)" }}>
          <label htmlFor="hero-video" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
            Shop Tour Video (Hero Slot · MP4 or WebM, max 20 MB)
          </label>
          <div className="mt-2.5 flex flex-wrap items-center gap-3">
            <select
              id="hero-video"
              value={config.assets.heroVideo ?? ""}
              onChange={(e) =>
                onChange({ ...config, assets: { ...config.assets, heroVideo: e.target.value || undefined } })
              }
              className="min-h-[44px] min-w-[240px] flex-1 rounded-lg border px-3 text-sm"
              style={inputStyle}
            >
              <option value="">No video (show Shop Tour placeholder)</option>
              {Array.from(new Set([...(config.assets.heroVideo ? [config.assets.heroVideo] : []), ...videos])).map(
                (src) => (
                  <option key={src} value={src}>{src}</option>
                )
              )}
            </select>
            <label className={secondaryBtnClass} style={{ ...cardStyle, color: "var(--color-primary)", cursor: "pointer" }}>
              <Video className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{uploading ? "Uploading..." : "Upload Video"}</span>
              <input
                type="file"
                accept="video/mp4,video/webm"
                disabled={uploading}
                onChange={(e) => void handleVideoUpload(e)}
                className="sr-only"
              />
            </label>
          </div>
          <p className="mt-1.5 text-xs" style={{ color: "var(--color-ink-body)" }}>
            Tip: Hero Image above is used as the video poster frame while loading.
          </p>
        </div>
      </section>

      <section className="rounded-xl border p-6" style={cardStyle}>
        <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
          About Section
        </h2>
        <div className="mt-4">
          <label htmlFor="about-headline" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
            Headline
          </label>
          <input
            id="about-headline"
            type="text"
            maxLength={100}
            value={about.headline}
            onChange={(e) => setAbout({ headline: e.target.value })}
            className={inputClass}
            style={inputStyle}
          />
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="about-story" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Story
            </label>
            <span className="text-xs" style={{ color: "var(--color-ink-body)" }}>
              {about.story.length} / 1200 (min 50)
            </span>
          </div>
          <textarea
            id="about-story"
            rows={5}
            maxLength={1200}
            value={about.story}
            onChange={(e) => setAbout({ story: e.target.value })}
            className={textareaClass}
            style={inputStyle}
          />
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <span className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Key Highlights (max 5)
            </span>
            {about.highlights.length < 5 && (
              <button
                type="button"
                onClick={() => setAbout({ highlights: [...about.highlights, ""] })}
                className={secondaryBtnClass}
                style={{ ...cardStyle, color: "var(--color-primary)" }}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Highlight</span>
              </button>
            )}
          </div>
          <div className="mt-3 space-y-2.5">
            {about.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  maxLength={120}
                  value={h}
                  onChange={(e) =>
                    setAbout({
                      highlights: about.highlights.map((cur, idx) => (idx === i ? e.target.value : cur)),
                    })
                  }
                  className="min-h-[44px] flex-1 rounded-lg border px-3.5 text-base"
                  style={inputStyle}
                />
                <button
                  type="button"
                  aria-label="Remove highlight"
                  onClick={() => setAbout({ highlights: about.highlights.filter((_, idx) => idx !== i) })}
                  className={secondaryBtnClass}
                  style={{ ...cardStyle, color: "var(--color-ink-body)" }}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ImagePickerField({
  id,
  label,
  value,
  images,
  uploading,
  onSelect,
  onFile,
}: {
  id: string;
  label: string;
  value: string;
  images: string[];
  uploading: boolean;
  onSelect: (src: string) => void;
  onFile: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  const options = Array.from(new Set([value, ...images]));
  return (
    <div className="space-y-3">
      <label htmlFor={id} className={labelClass} style={{ color: "var(--color-ink-body)" }}>
        {label}
      </label>
      <div className="flex items-start gap-3">
        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[var(--color-card-soft)]">
          <Image src={value} alt={label} fill className="object-cover object-top" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <select
            id={id}
            value={value}
            onChange={(e) => onSelect(e.target.value)}
            className="min-h-[44px] w-full rounded-lg border px-3 text-sm"
            style={inputStyle}
          >
            {options.map((src) => (
              <option key={src} value={src}>{src}</option>
            ))}
          </select>
          <label className={secondaryBtnClass} style={{ ...cardStyle, color: "var(--color-primary)", cursor: "pointer" }}>
            <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{uploading ? "Uploading..." : "Upload New"}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/avif"
              disabled={uploading}
              onChange={onFile}
              className="sr-only"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
