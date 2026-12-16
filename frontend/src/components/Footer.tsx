import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { Facebook, Instagram } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Footer({ config }: { config: PublicSiteConfig }) {
  const preset = getNichePreset(config.niche);
  const highlights = preset.getCategoryHighlights(config);
  const words = config.name.trim().split(" ");
  const first = words[0] ?? config.name;
  const rest = words.slice(1).join(" ");

  return (
    <footer
      className="mt-10 pb-20 text-neutral-300 md:pb-8"
      style={{ backgroundColor: "var(--color-dark-surface)" }}
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src={config.assets.logo} alt={`${config.name} logo`} width={36} height={36} className="rounded-lg" />
            <div className="leading-none">
              <span className="block font-heading text-lg font-extrabold text-white">{first}</span>
              {rest && (
                <span className="block text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--color-accent)" }}>
                  {rest}
                </span>
              )}
            </div>
          </div>
          <p className="mt-3 text-sm italic text-neutral-400">{config.tagline}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href={preset.showcaseHref} className="hover:text-white">{preset.showcaseLabel}</Link></li>
            <li><Link href="/gallery" className="hover:text-white">Gallery</Link></li>
            <li><Link href="/offers" className="hover:text-white">Offers</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Highlights</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {highlights.map((h) => (
              <li key={h}>
                <Link href={`/gallery?category=${encodeURIComponent(h)}`} className="hover:text-white">
                  {h}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Visit & Follow</h4>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">
            {config.location.street}, {config.location.locality}, {config.location.city}, {config.location.state} - {config.location.pin}
          </p>
          <p className="mt-2 text-sm">
            <a href={`tel:${config.contact.phone}`} className="text-white hover:underline">
              {config.contact.phone}
            </a>
          </p>
          <div className="mt-4 flex items-center gap-3">
            {config.social.instagram && (
              <a
                href={config.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 hover:border-white"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
            )}
            {config.social.facebook && (
              <a
                href={config.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 hover:border-white"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-neutral-400 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {config.name}. All Rights Reserved.</p>
          <p>
            {config.location.locality}, {config.location.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
