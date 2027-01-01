"use client";

import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { Facebook, Globe, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMasthead } from "./BrandMasthead";

const pillStyle = {
  backgroundColor: "var(--color-card-soft)",
  borderColor: "color-mix(in srgb, var(--color-accent) 20%, transparent)",
  color: "var(--color-primary)",
};

const dividerStyle = {
  borderColor: "color-mix(in srgb, var(--color-ink-body) 14%, transparent)",
};

function SocialIcon({ network }: { network: string }) {
  const key = network.toLowerCase();
  if (key.includes("instagram")) return <Instagram className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />;
  if (key.includes("facebook")) return <Facebook className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />;
  return <Globe className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />;
}

export function Footer({ config }: { config: PublicSiteConfig }) {
  const pathname = usePathname();
  const preset = getNichePreset(config.niche);
  const socialEntries = Object.entries(config.social);
  const firstHours = config.hours[0];
  const waHref = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${config.name}, I found your website and would like to enquire.`
  )}`;

  const categories = config.niche === "retail" ? config.categories : preset.getCategoryHighlights(config);

  const exploreLinks = [
    { href: preset.showcaseHref, label: preset.showcaseLabel },
    { href: "/gallery", label: "Gallery" },
    { href: "/offers", label: "Offers" },
    { href: "/contact", label: "Book a Store Visit" },
  ];

  const companyLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy Policy" },
  ];

  return (
    <footer
      className="relative z-10 border-t pb-20 md:pb-0"
      style={{ backgroundColor: "var(--color-card)", ...dividerStyle }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 md:py-14">
        {/* Top editorial row: centered-feel masthead + contact & social pills */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="shrink-0">
            <BrandMasthead name={config.name} tagline={config.tagline} size="footer" />
          </div>

          <div className="w-full space-y-4 lg:w-auto">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <span
                className="w-28 shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: "var(--color-accent)" }}
              >
                Get in Touch
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${config.contact.phone}`}
                  data-umami-event="click_call"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-xs font-medium transition-colors hover:bg-black/5"
                  style={pillStyle}
                >
                  <Phone className="h-3.5 w-3.5" style={{ color: "var(--color-accent)" }} strokeWidth={1.7} aria-hidden="true" />
                  <span>{config.contact.phone}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="click_whatsapp"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-xs font-medium transition-colors hover:bg-black/5"
                  style={pillStyle}
                >
                  <MessageCircle className="h-3.5 w-3.5" style={{ color: "var(--color-accent)" }} strokeWidth={1.7} aria-hidden="true" />
                  <span>WhatsApp us</span>
                </a>
                {config.contact.publicEmail ? (
                  <a
                    href={`mailto:${config.contact.publicEmail}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-xs font-medium transition-colors hover:bg-black/5"
                    style={pillStyle}
                  >
                    <Mail className="h-3.5 w-3.5" style={{ color: "var(--color-accent)" }} strokeWidth={1.7} aria-hidden="true" />
                    <span>{config.contact.publicEmail}</span>
                  </a>
                ) : (
                  <a
                    href={config.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="click_directions"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-xs font-medium transition-colors hover:bg-black/5"
                    style={pillStyle}
                  >
                    <MapPin className="h-3.5 w-3.5" style={{ color: "var(--color-accent)" }} strokeWidth={1.7} aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                )}
              </div>
            </div>

            {socialEntries.length > 0 && (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <span
                  className="w-28 shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: "var(--color-accent)" }}
                >
                  Follow Us
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {socialEntries.map(([network, url]) => (
                    <a
                      key={network}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow ${config.name} on ${network}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-black/5"
                      style={{ ...pillStyle, color: "var(--color-accent)" }}
                    >
                      <SocialIcon network={network} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Directory columns */}
        <div className="mt-10 grid gap-8 border-t pt-10 sm:grid-cols-2 lg:grid-cols-4" style={dividerStyle}>
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--color-accent)" }}>
              {preset.showcaseLabel}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat}>
                  <Link
                    href={config.niche === "retail" ? `/gallery?category=${encodeURIComponent(cat)}` : preset.showcaseHref}
                    className="transition-colors hover:text-[var(--color-accent)]"
                    style={{ color: "var(--color-ink-body)" }}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--color-accent)" }}>
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[var(--color-accent)]"
                    style={{ color: pathname === link.href ? "var(--color-accent)" : "var(--color-ink-body)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--color-accent)" }}>
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[var(--color-accent)]"
                    style={{ color: pathname === link.href ? "var(--color-accent)" : "var(--color-ink-body)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--color-accent)" }}>
              Our Store
            </h2>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--color-primary)" }}>
              {config.location.city} · {config.location.locality}
            </p>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-ink-body)" }}>
              {config.location.street}, {config.location.locality}, {config.location.city}, {config.location.state} –{" "}
              {config.location.pin}
            </p>
            {config.location.landmark && (
              <p className="mt-1 text-xs" style={{ color: "var(--color-ink-body)" }}>
                Landmark: {config.location.landmark}
              </p>
            )}
            {firstHours && (
              <p className="mt-2 text-xs font-medium" style={{ color: "var(--color-primary)" }}>
                Open Daily: {firstHours.opens} – {firstHours.closes}
              </p>
            )}
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div
          className="mt-10 flex flex-col items-start justify-between gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{ ...dividerStyle, color: "var(--color-ink-body)" }}
        >
          <p>© {new Date().getFullYear()} {config.name}. All rights reserved.</p>
          <p>{config.location.locality}, {config.location.city}</p>
        </div>
      </div>
    </footer>
  );
}
