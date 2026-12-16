import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { Compass, Gem, Layers, Tag } from "lucide-react";
import Link from "next/link";

const STRIP_ICONS = [Layers, Gem, Tag, Compass];

export function HighlightStrip({ config }: { config: PublicSiteConfig }) {
  const preset = getNichePreset(config.niche);
  const items = preset.getCategoryHighlights(config);
  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div
        className="grid grid-cols-2 divide-y divide-neutral-200/80 rounded-xl border border-neutral-200/70 md:grid-cols-4 md:divide-x md:divide-y-0"
        style={{ backgroundColor: "var(--color-surface-tint)" }}
      >
        {items.slice(0, 4).map((item, idx) => {
          const Icon = STRIP_ICONS[idx % STRIP_ICONS.length]!;
          return (
            <Link
              key={item}
              href={`/gallery?category=${encodeURIComponent(item)}`}
              className="flex items-center gap-3.5 px-5 py-4 transition-colors hover:bg-white/50"
            >
              <Icon
                className="h-7 w-7 shrink-0"
                strokeWidth={1.35}
                style={{ color: "var(--color-accent)" }}
                aria-hidden="true"
              />
              <span className="text-sm font-semibold leading-snug text-neutral-900">{item}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
