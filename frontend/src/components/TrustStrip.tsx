import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { Award, CheckCircle2, HeartHandshake, MapPinned } from "lucide-react";

const ICONS = [Award, HeartHandshake, CheckCircle2, MapPinned];

export function TrustStrip({ config }: { config: PublicSiteConfig }) {
  const preset = getNichePreset(config.niche);
  const points =
    config.about?.highlights && config.about.highlights.length > 0
      ? config.about.highlights.slice(0, 4)
      : preset.defaultTrustPoints;

  const brandShort = config.name.split(" ")[0] ?? config.name;

  return (
    <section className="scroll-reveal mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-neutral-300" />
        <h2 className="font-heading text-center text-lg font-bold uppercase tracking-wider text-neutral-900 sm:text-xl">
          Why Choose <span style={{ color: "var(--color-accent)" }}>{brandShort}?</span>
        </h2>
        <div className="h-px flex-1 bg-neutral-300" />
      </div>

      <div className="grid grid-cols-2 gap-6 py-2 md:grid-cols-4">
        {points.map((point, idx) => {
          const Icon = ICONS[idx % ICONS.length]!;
          return (
            <div key={point} className="flex items-center justify-center gap-3 px-2 py-1 text-left">
              <Icon className="h-7 w-7 shrink-0" strokeWidth={1.35} style={{ color: "var(--color-accent)" }} aria-hidden="true" />
              <span className="text-sm font-medium leading-snug text-neutral-800">{point}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
