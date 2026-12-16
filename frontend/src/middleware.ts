import { getPublicConfig } from "@locallift/backend/loader";
import { NextResponse, type NextRequest } from "next/server";

const CSP_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  "frame-src https://challenges.cloudflare.com https://www.google.com",
  "connect-src 'self' https://*.ingest.sentry.io",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export function middleware(request: NextRequest) {
  const isProd = process.env.NEXT_PUBLIC_SITE_ENV === "production";

  if (isProd) {
    const config = getPublicConfig();
    const canonicalHost = new URL(config.domain).host.toLowerCase();
    const reqHost = (request.headers.get("host") ?? "").toLowerCase();
    if (reqHost && reqHost !== canonicalHost && reqHost.replace(/^www\./, "") === canonicalHost.replace(/^www\./, "")) {
      const target = new URL(request.nextUrl.pathname + request.nextUrl.search, config.domain);
      return NextResponse.redirect(target, 301);
    }
  }

  const response = NextResponse.next();
  if (!isProd) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("Content-Security-Policy-Report-Only", CSP_DIRECTIVES);
  } else {
    response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    response.headers.set("Content-Security-Policy", CSP_DIRECTIVES);
  }

  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("X-Frame-Options", "DENY");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
