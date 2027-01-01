"use client";

import type { SiteConfig } from "@locallift/backend";
import type { EnquiryRecord, EnquiryStatus } from "@locallift/backend/admin";
import { ExternalLink, Images, Inbox, Layers, Lock, LogOut, Save, Settings, Store } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { EnquiriesTab } from "./EnquiriesTab";
import { GalleryTab } from "./GalleryTab";
import { HomeAboutTab } from "./HomeAboutTab";
import { MidpageTab } from "./MidpageTab";
import { StoreTab } from "./StoreTab";
import { cardStyle, inputClass, inputStyle, labelClass, primaryBtnClass, secondaryBtnClass } from "./styles";

type TabId = "enquiries" | "gallery" | "home" | "midpage" | "store";

export function AdminPanel() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<TabId>("enquiries");

  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const loadData = useCallback(async () => {
    const [cfgRes, enqRes] = await Promise.all([
      fetch("/api/admin/config", { cache: "no-store" }),
      fetch("/api/admin/enquiries", { cache: "no-store" }),
    ]);
    if (cfgRes.ok) {
      const data = (await cfgRes.json()) as { config: SiteConfig; images: string[]; videos?: string[] };
      setConfig(data.config);
      setImages(data.images);
      setVideos(data.videos ?? []);
      setDirty(false);
    }
    if (enqRes.ok) {
      const data = (await enqRes.json()) as { enquiries: EnquiryRecord[] };
      setEnquiries(data.enquiries);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      const res = await fetch("/api/admin/auth", { cache: "no-store" });
      const data = (await res.json()) as { authenticated?: boolean; authRequired?: boolean };
      setAuthenticated(Boolean(data.authenticated));
      setAuthRequired(Boolean(data.authRequired));
      setAuthChecked(true);
      if (data.authenticated) await loadData();
    })();
  }, [loadData]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setNotice(null);
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setNotice({ kind: "err", text: data.error ?? "Login failed." });
      return;
    }
    setPassword("");
    setAuthenticated(true);
    await loadData();
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setConfig(null);
  }

  function updateConfig(next: SiteConfig) {
    setConfig(next);
    setDirty(true);
    setNotice(null);
  }

  async function saveConfig() {
    if (!config) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      const data = (await res.json()) as { ok?: boolean; config?: SiteConfig; error?: string };
      if (!res.ok || !data.ok) {
        setNotice({ kind: "err", text: data.error ?? "Could not save changes." });
        return;
      }
      if (data.config) setConfig(data.config);
      setDirty(false);
      setNotice({ kind: "ok", text: "Saved locally! Refresh the site to view updates." });
    } finally {
      setSaving(false);
    }
  }

  async function uploadPhoto(file: File): Promise<string | null> {
    setUploading(true);
    setNotice(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = (await res.json()) as { ok?: boolean; src?: string; error?: string };
      if (!res.ok || !data.ok || !data.src) {
        setNotice({ kind: "err", text: data.error ?? "Photo upload failed." });
        return null;
      }
      setImages((prev) => Array.from(new Set([data.src!, ...prev])));
      setDirty(true);
      setNotice({ kind: "ok", text: `Uploaded ${file.name}. Click Save Changes to publish locally.` });
      return data.src;
    } finally {
      setUploading(false);
    }
  }

  async function uploadVideo(file: File): Promise<string | null> {
    setUploading(true);
    setNotice(null);
    try {
      const form = new FormData();
      form.append("kind", "video");
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = (await res.json()) as { ok?: boolean; src?: string; error?: string };
      if (!res.ok || !data.ok || !data.src) {
        setNotice({ kind: "err", text: data.error ?? "Video upload failed." });
        return null;
      }
      setVideos((prev) => Array.from(new Set([data.src!, ...prev])));
      setDirty(true);
      setNotice({ kind: "ok", text: `Uploaded ${file.name}. Click Save Changes to display it on the homepage.` });
      return data.src;
    } finally {
      setUploading(false);
    }
  }

  async function deletePhotoFile(src: string) {
    await fetch("/api/admin/upload", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ src }),
    });
    setImages((prev) => prev.filter((img) => img !== src));
  }

  async function changeEnquiryStatus(id: string, status: EnquiryStatus) {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    }
  }

  async function removeEnquiry(id: string) {
    const res = await fetch("/api/admin/enquiries", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) setEnquiries((prev) => prev.filter((item) => item.id !== id));
  }

  if (!authChecked) {
    return <div className="mx-auto max-w-6xl px-4 py-16 text-sm" style={{ color: "var(--color-ink-body)" }}>Loading admin panel...</div>;
  }

  if (!authenticated) {
    return (
      <form onSubmit={handleLogin} className="mx-auto my-16 max-w-md space-y-4 rounded-xl border p-7" style={cardStyle}>
        <div className="flex items-center gap-2.5">
          <Lock className="h-5 w-5" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
          <h1 className="font-heading text-3xl font-normal" style={{ color: "var(--color-primary)" }}>
            Admin Login
          </h1>
        </div>
        <p className="text-sm" style={{ color: "var(--color-ink-body)" }}>
          Enter your admin password to manage photos, content, and customer enquiries.
        </p>
        <div>
          <label htmlFor="admin-pw" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
            Password
          </label>
          <input
            id="admin-pw"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            style={inputStyle}
          />
        </div>
        {notice && (
          <p className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-900" role="alert">
            {notice.text}
          </p>
        )}
        <button type="submit" className={`${primaryBtnClass} w-full`} style={{ backgroundColor: "var(--color-accent)" }}>
          Sign In
        </button>
      </form>
    );
  }

  const newEnquiryCount = enquiries.filter((e) => e.status === "new").length;
  const tabs = [
    { id: "enquiries" as const, label: `Enquiries${newEnquiryCount ? ` (${newEnquiryCount})` : ""}`, icon: Inbox },
    { id: "gallery" as const, label: "Gallery & Photos", icon: Images },
    { id: "home" as const, label: "Home & About", icon: Layers },
    { id: "midpage" as const, label: "Mid-Page Content", icon: Settings },
    { id: "store" as const, label: "Store & Contact", icon: Store },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 pb-28 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--color-bronze)" }}>
            Local Studio CMS
          </p>
          <h1 className="mt-1 font-heading text-4xl font-normal tracking-tight" style={{ color: "var(--color-primary)" }}>
            Admin Panel
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--color-ink-body)" }}>
            {authRequired
              ? "Protected by ADMIN_PASSWORD. Changes stay local until you push to Git."
              : "Local dev mode (loopback only). Set ADMIN_PASSWORD in .env.local before deploying."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link href="/" className={secondaryBtnClass} style={{ ...cardStyle, color: "var(--color-primary)" }}>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Site</span>
          </Link>
          {authRequired && (
            <button type="button" onClick={() => void handleLogout()} className={secondaryBtnClass} style={{ ...cardStyle, color: "var(--color-primary)" }}>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          )}
        </div>
      </div>

      {notice && (
        <div
          role={notice.kind === "err" ? "alert" : "status"}
          className="mt-5 rounded-xl border px-4 py-3 text-sm"
          style={
            notice.kind === "err"
              ? { backgroundColor: "#FEF2F2", borderColor: "#FCA5A5", color: "#7F1D1D" }
              : { ...cardStyle, color: "var(--color-primary)" }
          }
        >
          {notice.text}
        </div>
      )}

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Admin sections">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={secondaryBtnClass}
              style={
                active
                  ? { backgroundColor: "var(--color-accent)", borderColor: "var(--color-accent)", color: "#FFFFFF" }
                  : { ...cardStyle, color: "var(--color-primary)" }
              }
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-7">
        {config && tab === "enquiries" && (
          <EnquiriesTab
            enquiries={enquiries}
            businessName={config.name}
            onRefresh={() => void loadData()}
            onStatusChange={changeEnquiryStatus}
            onDelete={removeEnquiry}
          />
        )}
        {config && tab === "gallery" && (
          <GalleryTab
            config={config}
            onChange={updateConfig}
            onUpload={uploadPhoto}
            onDeleteFile={deletePhotoFile}
            uploading={uploading}
          />
        )}
        {config && tab === "home" && (
          <HomeAboutTab
            config={config}
            images={images}
            videos={videos}
            uploading={uploading}
            onChange={updateConfig}
            onUpload={uploadPhoto}
            onUploadVideo={uploadVideo}
          />
        )}
        {config && tab === "midpage" && (
          <MidpageTab config={config} images={images} onChange={updateConfig} />
        )}
        {config && tab === "store" && <StoreTab config={config} onChange={updateConfig} />}
      </div>

      {config && (
        <div
          className="fixed inset-x-0 bottom-0 z-30 border-t px-4 py-3 backdrop-blur-sm"
          style={{
            backgroundColor: "color-mix(in srgb, var(--color-card) 96%, transparent)",
            borderColor: "color-mix(in srgb, var(--color-ink-body) 16%, transparent)",
          }}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <p className="text-xs font-medium" style={{ color: "var(--color-ink-body)" }}>
              {dirty ? "You have unsaved local changes." : "All changes saved locally."}
            </p>
            <button
              type="button"
              disabled={!dirty || saving}
              onClick={() => void saveConfig()}
              className={primaryBtnClass}
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
