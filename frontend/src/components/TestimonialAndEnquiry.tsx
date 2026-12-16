"use client";

import type { PublicSiteConfig } from "@locallift/backend";
import { MessageCircle, Quote, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState, type FormEvent } from "react";
import { TurnstileField } from "./TurnstileField";

export function TestimonialAndEnquiry({ config }: { config: PublicSiteConfig }) {
  const testimonial = config.testimonials[0];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const handleToken = useCallback((token: string) => setTurnstileToken(token), []);

  const waHref = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${config.name}, I'd like a quick callback. Name: ${name || "-"}, Phone: ${phone || "-"}`
  )}`;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          message: "Quick callback request from homepage",
          consent,
          turnstileToken,
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Please message us on WhatsApp or call directly.");
        return;
      }
      setStatus("sent");
      setName("");
      setPhone("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback("Network issue. Please message us on WhatsApp directly.");
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="stagger-grid grid gap-5 lg:grid-cols-12">
        <div
          className="flex items-center gap-4 rounded-2xl border border-neutral-200/80 p-6 lg:col-span-5"
          style={{ backgroundColor: "var(--color-surface-tint)" }}
        >
          {testimonial ? (
            <>
              {testimonial.avatar && (
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white">
                  <Image src={testimonial.avatar} alt={testimonial.author} fill className="object-cover object-top" />
                </div>
              )}
              <div>
                <Quote className="mb-1 h-5 w-5" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <p className="text-sm leading-relaxed text-neutral-800">{testimonial.text}</p>
                <div className="mt-2 flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-semibold text-neutral-900">— {testimonial.author}</p>
              </div>
            </>
          ) : (
            <div>
              <p className="font-heading text-lg font-bold text-neutral-900">Visit {config.name}</p>
              <p className="mt-1 text-sm text-neutral-700">
                {config.location.street}, {config.location.locality}, {config.location.city}
              </p>
            </div>
          )}
        </div>

        <div
          className="rounded-2xl p-6 text-white lg:col-span-7"
          style={{ backgroundColor: "var(--color-dark-surface)" }}
        >
          <h3 className="font-heading text-2xl font-bold" style={{ color: "var(--color-highlight)" }}>
            Request a Store Callback
          </h3>
          <p className="mt-1 text-sm text-neutral-300">
            Ask about availability, custom fittings, or store timings — we call back fast.
          </p>

          {status === "sent" ? (
            <div className="mt-4 rounded-xl border border-white/20 bg-white/10 p-4 text-sm">
              <p className="font-semibold text-white">Thanks! Your request was sent to {config.name}.</p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-semibold underline"
                style={{ color: "var(--color-highlight)" }}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Also chat on WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-4 space-y-3">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  required
                  minLength={2}
                  placeholder="Your name"
                  aria-label="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="min-h-[44px] flex-1 rounded-lg bg-white px-3.5 text-sm text-neutral-900 placeholder:text-neutral-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="10-digit phone number"
                  aria-label="10-digit phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="min-h-[44px] flex-1 rounded-lg bg-white px-3.5 text-sm text-neutral-900 placeholder:text-neutral-500"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="min-h-[44px] shrink-0 whitespace-nowrap rounded-lg px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                  style={{ backgroundColor: "var(--color-accent)" }}
                >
                  {status === "sending" ? "Sending..." : "Call Me Back"}
                </button>
              </div>
              <label className="flex items-start gap-2 text-xs text-neutral-300">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0"
                />
                <span>
                  I agree to share my phone number with {config.name} per our{" "}
                  <Link href="/privacy" className="underline hover:text-white">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              <TurnstileField onToken={handleToken} theme="dark" />
              {status === "error" && (
                <p className="text-xs text-amber-300" role="alert">
                  {feedback}{" "}
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="underline">
                    Message on WhatsApp
                  </a>
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
