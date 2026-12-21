"use client";

import type { PublicSiteConfig } from "@locallift/backend";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useCallback, useState, type FormEvent } from "react";
import { TurnstileField } from "./TurnstileField";

export function LeadForm({ config }: { config: PublicSiteConfig }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const handleToken = useCallback((token: string) => setTurnstileToken(token), []);

  const waHref = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${config.name}, Name: ${name || "-"}, Phone: ${phone || "-"}. ${message}`
  )}`;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          message,
          consent,
          turnstileToken,
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Could not submit form. Please use WhatsApp or Call below.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please contact us on WhatsApp.");
    }
  }

  const cardStyle = {
    backgroundColor: "var(--color-card)",
    borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
  };

  const inputStyle = {
    backgroundColor: "var(--color-card-soft)",
    borderColor: "color-mix(in srgb, var(--color-ink-body) 22%, transparent)",
    color: "var(--color-primary)",
  };

  if (status === "sent") {
    return (
      <div className="rounded-xl border p-7" style={cardStyle}>
        <h3 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
          Enquiry Sent
        </h3>
        <p className="mt-2 text-sm" style={{ color: "var(--color-ink-body)" }}>
          Thank you! {config.name} has received your message and will reach out shortly.
        </p>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Continue on WhatsApp</span>
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border p-6 sm:p-7" style={cardStyle}>
      <div>
        <p
          className="text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--color-bronze)" }}
        >
          Private Styling &amp; Enquiries
        </p>
        <h2 className="mt-1 font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
          Book a Store Visit
        </h2>
      </div>

      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <div>
        <label htmlFor="lead-name" className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-ink-body)" }}>
          Your Name
        </label>
        <input
          id="lead-name"
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 text-base"
          style={inputStyle}
        />
      </div>
      <div>
        <label htmlFor="lead-phone" className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-ink-body)" }}>
          Phone / WhatsApp (10 digits)
        </label>
        <input
          id="lead-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 text-base"
          style={inputStyle}
        />
      </div>
      <div>
        <label htmlFor="lead-message" className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-ink-body)" }}>
          How can we help?
        </label>
        <textarea
          id="lead-message"
          required
          rows={3}
          minLength={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-lg border p-3 text-base"
          style={inputStyle}
        />
      </div>
      <label className="flex items-start gap-2.5 text-xs" style={{ color: "var(--color-ink-body)" }}>
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0"
        />
        <span>
          I consent to {config.name} contacting me regarding this enquiry per the{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <TurnstileField onToken={handleToken} theme="light" />

      {status === "error" && (
        <div className="rounded-lg border border-red-300 bg-red-50/90 p-3 text-xs text-red-900" role="alert">
          <p>{errorMsg}</p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold underline">
            Chat on WhatsApp instead
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-[46px] w-full rounded-full text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-60"
        style={{ backgroundColor: "var(--color-accent)" }}
      >
        {status === "sending" ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
