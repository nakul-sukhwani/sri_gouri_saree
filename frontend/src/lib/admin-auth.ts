import crypto from "node:crypto";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "ll_admin_session";

function hashToken(value: string): Buffer {
  return crypto.createHash("sha256").update(`locallift-admin:${value}`).digest();
}

function safeEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function isLoopbackHost(host: string): boolean {
  const clean = host.toLowerCase().trim();
  return (
    clean === "localhost" ||
    clean.startsWith("localhost:") ||
    clean === "127.0.0.1" ||
    clean.startsWith("127.0.0.1:") ||
    clean === "[::1]" ||
    clean.startsWith("[::1]:")
  );
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return null;
}

export function getExpectedSessionHex(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return hashToken(password).toString("hex");
}

export function verifyAdminPassword(candidate: string): boolean {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !candidate) return false;
  return safeEqual(hashToken(candidate), hashToken(password));
}

export function getAdminAuthStatus(request: Request): {
  authenticated: boolean;
  authRequired: boolean;
  disabledInProd: boolean;
} {
  const isProd = process.env.NEXT_PUBLIC_SITE_ENV === "production";
  const expected = getExpectedSessionHex();

  if (!expected) {
    if (isProd) {
      return { authenticated: false, authRequired: true, disabledInProd: true };
    }
    const host = request.headers.get("host") ?? "";
    const ok = isLoopbackHost(host);
    return { authenticated: ok, authRequired: false, disabledInProd: false };
  }

  const cookie = readCookie(request, ADMIN_COOKIE_NAME);
  if (!cookie || cookie.length !== expected.length) {
    return { authenticated: false, authRequired: true, disabledInProd: false };
  }
  const authenticated = safeEqual(Buffer.from(cookie), Buffer.from(expected));
  return { authenticated, authRequired: true, disabledInProd: false };
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = (request.headers.get("host") ?? "").toLowerCase();
  if (!host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host;
  } catch {
    return false;
  }
}

export function adminJson(body: Record<string, unknown>, status = 200): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export function requireAdmin(request: Request, mutating = false): NextResponse | null {
  if (mutating && !isSameOriginRequest(request)) {
    return adminJson({ ok: false, error: "Forbidden origin" }, 403);
  }
  const status = getAdminAuthStatus(request);
  if (status.disabledInProd) {
    return adminJson({ ok: false, error: "Admin panel is disabled without ADMIN_PASSWORD in production." }, 403);
  }
  if (!status.authenticated) {
    return adminJson({ ok: false, error: "Authentication required." }, 401);
  }
  return null;
}
