import type { PublicSiteConfig } from "@locallift/backend";
import { Facebook, Instagram, MapPin } from "lucide-react";

export function TopBar({ config }: { config: PublicSiteConfig }) {
  const firstHours = config.hours[0];
  const hoursSummary = firstHours ? `Open ${firstHours.opens} – ${firstHours.closes}` : "";
  const landmark = config.location.landmark ? `${config.location.landmark} · ` : "";

  return (
    <div
      className="w-full border-b text-xs text-neutral-100"
      style={{
        backgroundColor: "var(--color-dark-surface)",
        borderColor: "color-mix(in srgb, var(--color-highlight) 35%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        <p className="flex items-center gap-1.5 truncate">
          <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--color-highlight)" }} aria-hidden="true" />
          <span className="truncate">
            {landmark}
            {config.location.locality}, {config.location.city}
            {hoursSummary ? ` | ${hoursSummary}` : ""}
          </span>
        </p>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="text-neutral-400">Follow Us:</span>
          {config.social.instagram && (
            <a
              href={config.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          )}
          {config.social.facebook && (
            <a
              href={config.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-white transition-colors"
            >
              <Facebook className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
