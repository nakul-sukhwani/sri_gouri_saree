import type { SiteConfig } from "../config/site.schema";
import { LeadInputSchema, type LeadInput } from "./lead.schema";
import { sendLeadEmail, type MailerEnv } from "./mailer";
import { checkLeadRateLimit, type RateLimitEnv } from "./rate-limit";
import { verifyTurnstile, type TurnstileEnv } from "./turnstile";

export interface LeadHandlerEnv extends TurnstileEnv, RateLimitEnv, MailerEnv {
  NEXT_PUBLIC_SITE_ENV?: string;
}

export interface LeadHandlerDeps {
  verifyTurnstile?: typeof verifyTurnstile;
  checkRateLimit?: typeof checkLeadRateLimit;
  sendEmail?: typeof sendLeadEmail;
  onEnquiry?: (lead: LeadInput) => Promise<void>;
}

const MAX_BODY_BYTES = 10 * 1024;

function normalizeHost(urlStr: string): string | null {
  try {
    return new URL(urlStr).host.replace(/^www\./, "").toLowerCase();
  } catch {
    return null;
  }
}

function isAllowedOrigin(request: Request, config: SiteConfig, env: LeadHandlerEnv): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const originHost = normalizeHost(origin);
  const canonicalHost = normalizeHost(config.domain);
  if (!originHost || !canonicalHost) return false;
  if (originHost === canonicalHost) return true;

  if (env.NEXT_PUBLIC_SITE_ENV !== "production") {
    return originHost.startsWith("localhost:") || originHost.startsWith("127.0.0.1:") || originHost.endsWith(".workers.dev");
  }
  return false;
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export async function handleLeadPost(
  request: Request,
  config: SiteConfig,
  env: LeadHandlerEnv = process.env,
  deps: LeadHandlerDeps = {}
): Promise<Response> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ ok: false, error: "Unsupported content type" }, 415);
  }

  if (!isAllowedOrigin(request, config, env)) {
    return jsonResponse({ ok: false, error: "Forbidden origin" }, 403);
  }

  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Payload too large" }, 413);
  }

  let rawJson: unknown;
  try {
    rawJson = JSON.parse(rawText);
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const parsed = LeadInputSchema.safeParse(rawJson);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" }, 400);
  }

  const lead: LeadInput = parsed.data;
  if (lead.website && lead.website.trim().length > 0) {
    // Honeypot triggered: accept silently so bots do not retry differently
    return jsonResponse({ ok: true }, 200);
  }

  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "0.0.0.0";

  const turnstileOk = await (deps.verifyTurnstile ?? verifyTurnstile)(lead.turnstileToken, ip, env);
  if (!turnstileOk) {
    return jsonResponse({ ok: false, error: "Verification failed. Please try again." }, 400);
  }

  const rate = await (deps.checkRateLimit ?? checkLeadRateLimit)(ip, lead.phone, env);
  if (!rate.allowed) {
    return jsonResponse({ ok: false, error: "Too many enquiries. Please call or WhatsApp us directly." }, 429);
  }

  let saved = false;
  if (deps.onEnquiry) {
    try {
      await deps.onEnquiry(lead);
      saved = true;
    } catch (err) {
      console.warn("Could not store enquiry locally:", err instanceof Error ? err.message : "unknown");
    }
  }

  const mail = await (deps.sendEmail ?? sendLeadEmail)(config, lead, env);
  if (!mail.ok) {
    if (saved && env.NEXT_PUBLIC_SITE_ENV !== "production" && mail.error === "Email service not configured") {
      return jsonResponse({ ok: true, savedLocally: true }, 200);
    }
    return jsonResponse(
      { ok: false, fallback: "whatsapp", error: "Could not deliver email right now. Please WhatsApp or call us." },
      502
    );
  }

  return jsonResponse({ ok: true }, 200);
}
