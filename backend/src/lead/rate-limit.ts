import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export interface RateLimitEnv {
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
  [key: string]: string | undefined;
}

let cachedLimiter: Ratelimit | null = null;

function getLimiter(env: RateLimitEnv): Ratelimit | null {
  if (cachedLimiter) return cachedLimiter;
  const url = env.UPSTASH_REDIS_REST_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token || url.includes("example.upstash.io") || token === "placeholder") {
    return null;
  }

  cachedLimiter = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "10 m"),
    prefix: "locallift:lead",
  });
  return cachedLimiter;
}

export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Checks IP + SHA-256(phone) sliding window (5 req / 10 min).
 * Fails open if Redis is unavailable so real leads are never dropped.
 */
export async function checkLeadRateLimit(
  ip: string,
  phone: string,
  env: RateLimitEnv = process.env
): Promise<{ allowed: boolean; failedOpen: boolean }> {
  const limiter = getLimiter(env);
  if (!limiter) return { allowed: true, failedOpen: true };

  try {
    const phoneHash = await sha256Hex(phone);
    const [ipRes, phoneRes] = await Promise.all([
      limiter.limit(`ip:${ip}`),
      limiter.limit(`ph:${phoneHash}`),
    ]);
    return { allowed: ipRes.success && phoneRes.success, failedOpen: false };
  } catch (err) {
    console.warn("Rate limiter unavailable, failing open:", err instanceof Error ? err.message : "unknown");
    return { allowed: true, failedOpen: true };
  }
}
