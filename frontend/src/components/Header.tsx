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
  const firstWord = parts[0] ?? config.name;
  const restWords = parts.slice(1).join(" ");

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
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2">
          <Image src={config.assets.logo} alt={`${config.name} logo`} width={38} height={38} className="rounded-lg" />
          <div className="leading-none">
            <span className="block font-heading text-lg font-extrabold tracking-tight" style={{ color: "var(--color-primary)" }}>
              {firstWord}
            </span>
            {restWords && (
              <span className="block text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--color-accent)" }}>
                {restWords}
              </span>
            )}
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-800 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-1 transition-colors hover:text-black focus-visible:outline-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={`tel:${config.contact.phone}`}
            data-umami-event="click_call"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-neutral-300 px-3.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100"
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 text-neutral-800 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-neutral-200 bg-white px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-neutral-900 hover:bg-neutral-100"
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
