"use client";

import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer({ config }: { config: PublicSiteConfig }) {
  const pathname = usePathname();
  const preset = getNichePreset(config.niche);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: preset.showcaseHref, label: preset.showcaseLabel },
    { href: "/gallery", label: "Gallery" },
    { href: "/offers", label: "Offers" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy" },
  ];

  return (
    <footer
      className="border-t pb-20 md:pb-0"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "color-mix(in srgb, var(--color-ink-body) 14%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-8 md:flex-row md:items-center">
        <div>
          <Link
            href="/"
            className="font-heading text-xl font-normal tracking-tight"
            style={{ color: "var(--color-primary)" }}
          >
            {config.name}
          </Link>
          <p className="mt-1 text-xs" style={{ color: "var(--color-ink-body)" }}>
            © {new Date().getFullYear()} {config.name}. {config.location.locality}, {config.location.city}.{" "}
            <a href={`tel:${config.contact.phone}`} className="underline-offset-2 hover:underline">
              {config.contact.phone}
            </a>
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium" aria-label="Footer navigation">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--color-accent)]"
                style={{ color: active ? "var(--color-accent)" : "var(--color-ink-body)" }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
