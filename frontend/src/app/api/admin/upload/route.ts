import { deleteGalleryPhoto, MAX_UPLOAD_BYTES, saveGalleryPhoto } from "@locallift/backend/admin";
import { z } from "zod";
import { adminJson, requireAdmin } from "@/lib/admin-auth";

const DeleteSchema = z.object({ src: z.string().startsWith("/gallery/") }).strict();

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
  if (!(file instanceof File)) {
    return adminJson({ ok: false, error: "Please choose an image file." }, 400);
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return adminJson({ ok: false, error: "Image must be 2 MB or smaller." }, 413);
  }

  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const saved = saveGalleryPhoto(file.name, bytes);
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
    return adminJson({ ok: false, error: "Valid /gallery/ src is required." }, 400);
  }

  try {
    const removed = deleteGalleryPhoto(parsed.data.src);
    return adminJson({ ok: true, removed });
  } catch (err) {
    return adminJson({ ok: false, error: err instanceof Error ? err.message : "Delete failed." }, 400);
  }
}
