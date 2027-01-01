"use client";

import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandMasthead } from "./BrandMasthead";

export function Header({ config }: { config: PublicSiteConfig }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const preset = getNichePreset(config.niche);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: preset.showcaseHref, label: preset.showcaseLabel },
    { href: "/gallery", label: "Gallery" },
    { href: "/offers", label: "Offers" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  const waHref = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${config.name}, I found your website and would like to enquire.`
  )}`;

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-sm"
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-card) 96%, transparent)",
        borderColor: "color-mix(in srgb, var(--color-ink-body) 14%, transparent)",
      }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[44px_1fr_44px] items-center gap-2 px-4 py-3 sm:px-8 md:grid-cols-3 md:gap-4 md:py-3.5">
        <div aria-hidden="true" />

        <div className="flex justify-center">
          <BrandMasthead name={config.name} tagline={config.tagline} />
        </div>

        <div className="hidden items-center justify-end gap-2.5 md:flex">
          <a
            href={`tel:${config.contact.phone}`}
            data-umami-event="click_call"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors hover:bg-black/5"
            style={{
              borderColor: "color-mix(in srgb, var(--color-ink-body) 30%, transparent)",
              color: "var(--color-primary)",
            }}
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="click_whatsapp"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center justify-self-end rounded-lg border md:hidden"
          style={{
            borderColor: "color-mix(in srgb, var(--color-ink-body) 25%, transparent)",
            color: "var(--color-primary)",
          }}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <nav
        className="hidden border-t md:block"
        aria-label="Main navigation"
        style={{ borderColor: "color-mix(in srgb, var(--color-ink-body) 10%, transparent)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-8 py-2 text-xs font-medium tracking-wide">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2"
                style={{ color: active ? "var(--color-accent)" : "var(--color-ink-body)" }}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px]"
                    style={{ backgroundColor: "var(--color-accent)" }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {open && (
        <nav
          className="border-t px-4 py-3 md:hidden"
          aria-label="Mobile navigation"
          style={{
            backgroundColor: "var(--color-card)",
            borderColor: "color-mix(in srgb, var(--color-ink-body) 14%, transparent)",
          }}
        >
          <ul className="space-y-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium hover:bg-black/5"
                    style={{ color: active ? "var(--color-accent)" : "var(--color-primary)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
