import { getPublicConfig } from "@locallift/backend";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  return buildMetadata(config, {
    title: `Privacy Policy | ${config.name}`,
    path: "/privacy",
  });
}

export default function PrivacyPage() {
  const config = getPublicConfig();

  return (
    <section
      className="hero-reveal mx-auto max-w-3xl space-y-5 px-4 py-14 text-sm leading-relaxed sm:px-8 sm:text-base"
      style={{ color: "var(--color-ink-body)" }}
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--color-bronze)" }}>
          Legal Notice
        </p>
        <h1 className="mt-2 font-heading text-4xl font-normal" style={{ color: "var(--color-primary)" }}>
          Privacy Policy
        </h1>
      </div>
      <p>
        {config.name} collects only your name, phone number, and enquiry message when you voluntarily submit our
        contact or consultation form with your consent.
      </p>
      <p>
        Your information is used solely to respond to your enquiry or schedule an in-store visit. Phase 1 stores no
        visitor database on this website; enquiries are delivered directly to {config.name}.
      </p>
      <p>
        Infrastructure &amp; delivery providers used to operate this website safely include Cloudflare (hosting and bot
        protection), Upstash (rate limiting), Resend (enquiry email delivery), and privacy-friendly cookieless analytics
        (Umami).
      </p>
      <p>
        To request deletion or correction of an enquiry you previously sent, please call {config.contact.phone} or visit{" "}
        {config.location.street}, {config.location.locality}, {config.location.city}.
      </p>
    </section>
  );
}
