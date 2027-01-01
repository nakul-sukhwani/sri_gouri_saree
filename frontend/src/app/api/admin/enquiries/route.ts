import { deleteEnquiry, listEnquiries, updateEnquiryStatus } from "@locallift/backend/admin";
import { z } from "zod";
import { adminJson, requireAdmin } from "@/lib/admin-auth";

const PatchSchema = z
  .object({
    id: z.string().min(1).max(100),
    status: z.enum(["new", "contacted", "closed"]),
  })
  .strict();

const DeleteSchema = z.object({ id: z.string().min(1).max(100) }).strict();

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  return adminJson({ ok: true, enquiries: listEnquiries() });
}

export async function PATCH(request: Request) {
  const denied = requireAdmin(request, true);
  if (denied) return denied;

  const raw = await request.json().catch(() => null);
  const parsed = PatchSchema.safeParse(raw);
  if (!parsed.success) {
    return adminJson({ ok: false, error: "Invalid enquiry update." }, 400);
  }

  const updated = updateEnquiryStatus(parsed.data.id, parsed.data.status);
  if (!updated) return adminJson({ ok: false, error: "Enquiry not found." }, 404);
  return adminJson({ ok: true, enquiry: updated });
}

export async function DELETE(request: Request) {
  const denied = requireAdmin(request, true);
  if (denied) return denied;

  const raw = await request.json().catch(() => null);
  const parsed = DeleteSchema.safeParse(raw);
  if (!parsed.success) {
    return adminJson({ ok: false, error: "Enquiry id is required." }, 400);
  }

  const removed = deleteEnquiry(parsed.data.id);
  if (!removed) return adminJson({ ok: false, error: "Enquiry not found." }, 404);
  return adminJson({ ok: true });
}
