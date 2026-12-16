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
    <section className="hero-reveal mx-auto max-w-3xl space-y-4 px-4 py-10 text-neutral-700">
      <h1 className="font-heading text-3xl font-bold text-neutral-900">Privacy Policy</h1>
      <p>
        {config.name} collects only your name, phone number, and enquiry message when you voluntarily submit our
        contact or callback form with your consent.
      </p>
      <p>
        Your information is used solely to respond to your enquiry or schedule an in-store visit. Phase 1 stores no
        visitor database on this website; enquiries are delivered directly to {config.name}.
      </p>
      <p>
        Infrastructure & delivery providers used to operate this website safely include Cloudflare (hosting and bot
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
