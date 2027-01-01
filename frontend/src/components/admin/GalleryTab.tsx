"use client";

import type { SiteConfig } from "@locallift/backend";
import { ArrowDown, ArrowUp, ImagePlus, Sparkles, Star, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState, type ChangeEvent } from "react";
import { cardStyle, inputClass, inputStyle, labelClass, primaryBtnClass, secondaryBtnClass } from "./styles";

type GalleryItem = SiteConfig["assets"]["gallery"][number];

interface GalleryTabProps {
  config: SiteConfig;
  onChange: (next: SiteConfig) => void;
  onUpload: (file: File) => Promise<string | null>;
  onDeleteFile: (src: string) => Promise<void>;
  uploading: boolean;
}

export function GalleryTab({ config, onChange, onUpload, onDeleteFile, uploading }: GalleryTabProps) {
  const [newCategory, setNewCategory] = useState(
    config.niche === "retail" ? config.categories[0] ?? "" : ""
  );
  const items = config.assets.gallery;

  function setItems(gallery: GalleryItem[]) {
    onChange({ ...config, assets: { ...config.assets, gallery } });
  }

  function updateItem(index: number, patch: Partial<GalleryItem>) {
    setItems(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function moveItem(index: number, delta: number) {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setItems(next);
  }

  async function handleFiles(e: ChangeEvent<HTMLInputElement>) {
    const fileList = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (fileList.length === 0) return;

    const added: GalleryItem[] = [];
    for (const file of fileList) {
      const src = await onUpload(file);
      if (src) {
        const cleanTitle = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "New Piece";
        added.push({
          src,
          alt: cleanTitle.length >= 5 ? cleanTitle : `${cleanTitle} photo`,
          title: cleanTitle.slice(0, 60),
          category: newCategory || undefined,
          caption: "",
          featured: true,
        });
      }
    }
    if (added.length > 0) setItems([...added, ...items]);
  }

  async function removeItem(index: number) {
    const target = items[index];
    setItems(items.filter((_, i) => i !== index));
    if (target?.src.startsWith("/gallery/")) {
      const stillUsed =
        config.assets.heroImage === target.src ||
        config.assets.atelierImage === target.src ||
        items.some((it, i) => i !== index && it.src === target.src);
      if (!stillUsed) await onDeleteFile(target.src);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border p-5" style={cardStyle}>
        <div className="min-w-[220px] flex-1">
          <label htmlFor="upload-cat" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
            Default Category for New Uploads
          </label>
          <input
            id="upload-cat"
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="e.g. Elegant Sarees"
            className={inputClass}
            style={inputStyle}
          />
          <p className="mt-1.5 text-xs" style={{ color: "var(--color-ink-body)" }}>
            PNG, JPEG, WebP, or AVIF (max 2 MB each). Click Save Changes after editing captions.
          </p>
        </div>

        <label className={primaryBtnClass} style={{ backgroundColor: "var(--color-accent)", cursor: "pointer" }}>
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          <span>{uploading ? "Uploading..." : "Add Photos"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/avif"
            multiple
            disabled={uploading}
            onChange={handleFiles}
            className="sr-only"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item, idx) => (
          <GalleryEditorCard
            key={`${item.src}-${idx}`}
            item={item}
            idx={idx}
            total={items.length}
            isHero={config.assets.heroImage === item.src}
            isAtelier={config.assets.atelierImage === item.src}
            onUpdate={(patch) => updateItem(idx, patch)}
            onMove={(delta) => moveItem(idx, delta)}
            onRemove={() => void removeItem(idx)}
            onSetHero={() => onChange({ ...config, assets: { ...config.assets, heroImage: item.src } })}
            onSetAtelier={() => onChange({ ...config, assets: { ...config.assets, atelierImage: item.src } })}
          />
        ))}
      </div>
    </div>
  );
}

function GalleryEditorCard({
  item,
  idx,
  total,
  isHero,
  isAtelier,
  onUpdate,
  onMove,
  onRemove,
  onSetHero,
  onSetAtelier,
}: {
  item: GalleryItem;
  idx: number;
  total: number;
  isHero: boolean;
  isAtelier: boolean;
  onUpdate: (patch: Partial<GalleryItem>) => void;
  onMove: (delta: number) => void;
  onRemove: () => void;
  onSetHero: () => void;
  onSetAtelier: () => void;
}) {
  return (
    <div className="rounded-xl border p-4" style={cardStyle}>
      <div className="flex gap-4">
        <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--color-card-soft)]">
          <Image src={item.src} alt={item.alt} fill className="object-cover object-top" />
        </div>
        <div className="min-w-0 flex-1 space-y-2.5">
          <div>
            <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Title</label>
            <input
              type="text"
              maxLength={60}
              value={item.title ?? ""}
              onChange={(e) => onUpdate({ title: e.target.value })}
              className={inputClass}
              style={inputStyle}
            />
          </div>
          <div>
            <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Category</label>
            <input
              type="text"
              maxLength={40}
              value={item.category ?? ""}
              onChange={(e) => onUpdate({ category: e.target.value || undefined })}
              className={inputClass}
              style={inputStyle}
            />
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Caption</label>
          <input
            type="text"
            maxLength={120}
            value={item.caption ?? ""}
            onChange={(e) => onUpdate({ caption: e.target.value || undefined })}
            className={inputClass}
            style={inputStyle}
          />
        </div>
        <div>
          <label className={labelClass} style={{ color: "var(--color-ink-body)" }}>Alt Text (SEO)</label>
          <input
            type="text"
            minLength={5}
            maxLength={140}
            value={item.alt}
            onChange={(e) => onUpdate({ alt: e.target.value })}
            className={inputClass}
            style={inputStyle}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdate({ featured: !item.featured })}
            className={secondaryBtnClass}
            style={
              item.featured
                ? { backgroundColor: "var(--color-accent)", borderColor: "var(--color-accent)", color: "#FFFFFF" }
                : { ...cardStyle, color: "var(--color-primary)" }
            }
          >
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{item.featured ? "Featured" : "Feature"}</span>
          </button>
          <button
            type="button"
            onClick={onSetHero}
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: isHero ? "var(--color-accent)" : "var(--color-primary)" }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isHero ? "Hero Photo" : "Set Hero"}</span>
          </button>
          <button
            type="button"
            onClick={onSetAtelier}
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: isAtelier ? "var(--color-accent)" : "var(--color-primary)" }}
          >
            <span>{isAtelier ? "About Photo" : "Set About"}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Move up"
            disabled={idx === 0}
            onClick={() => onMove(-1)}
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: "var(--color-primary)" }}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Move down"
            disabled={idx === total - 1}
            onClick={() => onMove(1)}
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: "var(--color-primary)" }}
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Remove ${item.title ?? "photo"}`}
            onClick={onRemove}
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: "var(--color-ink-body)" }}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
