"use client";

import { getNichePreset, type PublicSiteConfig } from "@locallift/backend";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Header({ config }: { config: PublicSiteConfig }) {
  const [open, setOpen] = useState(false);
  const preset = getNichePreset(config.niche);
  const parts = config.name.trim().split(" ");
  const hasMultiple = parts.length >= 3;
  const line1 = hasMultiple ? parts.slice(0, 2).join(" ") : (parts[0] ?? config.name);
  const line2 = hasMultiple ? parts.slice(2).join(" ") : parts.slice(1).join(" ");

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
        backgroundColor: "color-mix(in srgb, var(--color-surface) 96%, transparent)",
        borderColor: "color-mix(in srgb, var(--color-highlight) 50%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2">
          <span
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border p-0.5"
            style={{ borderColor: "var(--color-highlight)" }}
          >
            <Image
              src={config.assets.logo}
              alt={`${config.name} emblem`}
              width={40}
              height={40}
              className="rounded-full"
            />
          </span>
          <div className="leading-tight">
            <span
              className="block font-heading text-lg font-bold tracking-wide sm:text-xl"
              style={{ color: "var(--color-primary)" }}
            >
              {line1}
            </span>
            {line2 && (
              <span
                className="block text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: "var(--color-accent)" }}
              >
                {line2}
              </span>
            )}
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-800 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={`tel:${config.contact.phone}`}
            data-umami-event="click_call"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors hover:bg-black/5"
            style={{ borderColor: "var(--color-highlight)", color: "var(--color-primary)" }}
          >
            <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="click_whatsapp"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border text-neutral-800 md:hidden"
          style={{ borderColor: "color-mix(in srgb, var(--color-highlight) 55%, transparent)" }}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Subtle double-gold inner frame rule echoing the reference crest */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full opacity-35"
        style={{ backgroundColor: "var(--color-highlight)" }}
      />

      {open && (
        <nav
          className="border-t px-4 py-3 md:hidden"
          aria-label="Mobile navigation"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "color-mix(in srgb, var(--color-highlight) 35%, transparent)",
          }}
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-neutral-900 hover:bg-black/5"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
