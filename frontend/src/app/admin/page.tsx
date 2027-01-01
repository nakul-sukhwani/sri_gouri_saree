import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/AdminPanel";

export const metadata: Metadata = {
  title: "Admin Panel | LocalLift",
  description: "Manage gallery photos, page descriptions, mid-page content, and customer enquiries locally.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanel />;
}
