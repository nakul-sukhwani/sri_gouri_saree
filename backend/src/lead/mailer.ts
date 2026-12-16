import { Resend } from "resend";
import type { SiteConfig } from "../config/site.schema";
import type { LeadInput } from "./lead.schema";

export interface MailerEnv {
  RESEND_API_KEY?: string;
  LEAD_FROM_EMAIL?: string;
  OPS_CC_EMAIL?: string;
  [key: string]: string | undefined;
}

export async function sendLeadEmail(
  config: SiteConfig,
  lead: LeadInput,
  env: MailerEnv = process.env
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = env.RESEND_API_KEY;
  const from = env.LEAD_FROM_EMAIL;

  if (!apiKey || !from || apiKey === "re_placeholder") {
    return { ok: false, error: "Email service not configured" };
  }

  try {
    const resend = new Resend(apiKey);
    const cc = env.OPS_CC_EMAIL && env.OPS_CC_EMAIL !== "ops@example.com" ? [env.OPS_CC_EMAIL] : undefined;

    const { error } = await resend.emails.send({
      from,
      to: [config.contact.email],
      cc,
      replyTo: cc?.[0],
      subject: `New Website Enquiry — ${config.name}`,
      text: [
        `Business: ${config.name}`,
        `Name: ${lead.name}`,
        `Phone: +91${lead.phone}`,
        `Message: ${lead.message}`,
        `Consent: Confirmed`,
      ].join("\n"),
    });

    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Email send failed" };
  }
}
