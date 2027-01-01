import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  adminJson,
  getAdminAuthStatus,
  getExpectedSessionHex,
  isSameOriginRequest,
  verifyAdminPassword,
} from "@/lib/admin-auth";

const LoginSchema = z.object({ password: z.string().min(1).max(200) }).strict();

export async function GET(request: Request) {
  const status = getAdminAuthStatus(request);
  return adminJson({ ok: true, ...status });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return adminJson({ ok: false, error: "Forbidden origin" }, 403);
  }
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return adminJson({ ok: false, error: "Expected JSON body" }, 415);
  }
  const raw = await request.json().catch(() => null);
  const parsed = LoginSchema.safeParse(raw);
  if (!parsed.success) {
    return adminJson({ ok: false, error: "Password is required." }, 400);
  }
  const expected = getExpectedSessionHex();
  if (!expected) {
    return adminJson({ ok: false, error: "ADMIN_PASSWORD is not configured." }, 400);
  }
  if (!verifyAdminPassword(parsed.data.password)) {
    return adminJson({ ok: false, error: "Incorrect password." }, 401);
  }

  const res = adminJson({ ok: true, authenticated: true });
  res.cookies.set(ADMIN_COOKIE_NAME, expected, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NEXT_PUBLIC_SITE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return adminJson({ ok: false, error: "Forbidden origin" }, 403);
  }
  const res = adminJson({ ok: true, authenticated: false });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
