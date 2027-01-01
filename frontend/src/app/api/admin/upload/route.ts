import {
  deleteGalleryPhoto,
  deleteShopVideo,
  MAX_UPLOAD_BYTES,
  MAX_VIDEO_BYTES,
  saveGalleryPhoto,
  saveShopVideo,
} from "@locallift/backend/admin";
import { z } from "zod";
import { adminJson, requireAdmin } from "@/lib/admin-auth";

const DeleteSchema = z
  .object({ src: z.string().refine((s) => s.startsWith("/gallery/") || s.startsWith("/video/")) })
  .strict();

export async function POST(request: Request) {
  const denied = requireAdmin(request, true);
  if (denied) return denied;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return adminJson({ ok: false, error: "Expected multipart form data." }, 400);
  }

  const file = form.get("file");
  const isVideo = form.get("kind") === "video";
  if (!(file instanceof File)) {
    return adminJson({ ok: false, error: isVideo ? "Please choose a video file." : "Please choose an image file." }, 400);
  }

  const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_UPLOAD_BYTES;
  if (file.size > maxBytes) {
    return adminJson({ ok: false, error: isVideo ? "Video must be 20 MB or smaller." : "Image must be 2 MB or smaller." }, 413);
  }

  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const saved = isVideo ? saveShopVideo(file.name, bytes) : saveGalleryPhoto(file.name, bytes);
    return adminJson({ ok: true, ...saved }, 201);
  } catch (err) {
    return adminJson({ ok: false, error: err instanceof Error ? err.message : "Upload failed." }, 400);
  }
}

export async function DELETE(request: Request) {
  const denied = requireAdmin(request, true);
  if (denied) return denied;

  const raw = await request.json().catch(() => null);
  const parsed = DeleteSchema.safeParse(raw);
  if (!parsed.success) {
    return adminJson({ ok: false, error: "Valid /gallery/ or /video/ src is required." }, 400);
  }

  try {
    const removed = parsed.data.src.startsWith("/video/")
      ? deleteShopVideo(parsed.data.src)
      : deleteGalleryPhoto(parsed.data.src);
    return adminJson({ ok: true, removed });
  } catch (err) {
    return adminJson({ ok: false, error: err instanceof Error ? err.message : "Delete failed." }, 400);
  }
}
