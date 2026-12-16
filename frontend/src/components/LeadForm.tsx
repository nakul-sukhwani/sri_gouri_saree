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

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-6">
        <h3 className="font-heading text-xl font-bold text-neutral-900">Enquiry Sent</h3>
        <p className="mt-2 text-sm text-neutral-700">
          Thank you! {config.name} has received your message and will reach out shortly.
        </p>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Continue on WhatsApp</span>
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
      <h2 className="font-heading text-xl font-bold text-neutral-900">Send an Enquiry</h2>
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
        <label htmlFor="lead-name" className="block text-sm font-medium text-neutral-800">
          Your Name
        </label>
        <input
          id="lead-name"
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 min-h-[44px] w-full rounded-lg border border-neutral-300 px-3.5 text-base text-neutral-900"
        />
      </div>
      <div>
        <label htmlFor="lead-phone" className="block text-sm font-medium text-neutral-800">
          Phone / WhatsApp (10 digits)
        </label>
        <input
          id="lead-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-1 min-h-[44px] w-full rounded-lg border border-neutral-300 px-3.5 text-base text-neutral-900"
        />
      </div>
      <div>
        <label htmlFor="lead-message" className="block text-sm font-medium text-neutral-800">
          How can we help?
        </label>
        <textarea
          id="lead-message"
          required
          rows={3}
          minLength={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-lg border border-neutral-300 p-3 text-base text-neutral-900"
        />
      </div>
      <label className="flex items-start gap-2.5 text-xs text-neutral-700">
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
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800" role="alert">
          <p>{errorMsg}</p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold underline">
            Chat on WhatsApp instead
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-[44px] w-full rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        style={{ backgroundColor: "var(--color-accent)" }}
      >
        {status === "sending" ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
