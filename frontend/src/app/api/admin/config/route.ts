import { getServerConfig } from "@locallift/backend";
import { listPublicImages, listPublicVideos, writeClientConfig } from "@locallift/backend/admin";
import { ZodError } from "zod";
import { adminJson, requireAdmin } from "@/lib/admin-auth";

const MAX_CONFIG_BYTES = 100 * 1024;

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const config = getServerConfig();
  const images = listPublicImages();
  const videos = listPublicVideos();
  return adminJson({ ok: true, config, images, videos });
}

export async function PUT(request: Request) {
  const denied = requireAdmin(request, true);
  if (denied) return denied;

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return adminJson({ ok: false, error: "Expected JSON body." }, 415);
  }

  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > MAX_CONFIG_BYTES) {
    return adminJson({ ok: false, error: "Config payload too large." }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawText);
  } catch {
    return adminJson({ ok: false, error: "Invalid JSON body." }, 400);
  }

  try {
    const saved = writeClientConfig(payload);
    return adminJson({ ok: true, config: saved });
  } catch (err) {
    if (err instanceof ZodError) {
      const first = err.issues[0];
      const field = first?.path.join(".") || "config";
      return adminJson({ ok: false, error: `${field}: ${first?.message ?? "Invalid value"}` }, 400);
    }
    return adminJson(
      { ok: false, error: err instanceof Error ? err.message : "Could not save configuration." },
      400
    );
  }
}
