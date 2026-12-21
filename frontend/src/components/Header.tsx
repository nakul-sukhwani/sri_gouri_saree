"use client";

import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
        <Link
          href="/"
          className="font-heading text-xl font-normal tracking-tight sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ color: "var(--color-primary)" }}
        >
          {config.name}
        </Link>

        <nav className="hidden items-center gap-7 text-xs font-medium tracking-wide md:flex" aria-label="Main navigation">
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
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border md:hidden"
          style={{
            borderColor: "color-mix(in srgb, var(--color-ink-body) 25%, transparent)",
            color: "var(--color-primary)",
          }}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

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
