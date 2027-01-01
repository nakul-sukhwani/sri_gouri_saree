import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { parseSiteConfig } from "../config/loader";
import type { SiteConfig } from "../config/site.schema";
import type { LeadInput } from "../lead/lead.schema";

export type EnquiryStatus = "new" | "contacted" | "closed";

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export const MAX_UPLOAD_BYTES = 2 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 20 * 1024 * 1024;
const SLUG_RE = /^[a-z0-9-]+$/;

const MP4_BRANDS = new Set(["isom", "iso2", "iso4", "iso5", "iso6", "mp41", "mp42", "avc1", "M4V ", "qt  "]);

const EXT_BY_TYPE: Record<string, string> = {
  png: ".png",
  jpeg: ".jpg",
  webp: ".webp",
  avif: ".avif",
};

// ponytail: filesystem store for local editing & git-push workflow; swap for KV/DB on serverless prod.
export function resolveRepoRoot(startDir = process.cwd()): string {
  const candidates = [startDir, path.resolve(startDir, "..")];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "clients")) && fs.existsSync(path.join(dir, "frontend"))) {
      return dir;
    }
  }
  return startDir;
}

export function getActiveSlug(slug?: string): string {
  const value = slug ?? process.env.CLIENT_SLUG ?? "demo-retail";
  if (!SLUG_RE.test(value)) {
    throw new Error(`Invalid CLIENT_SLUG "${value}".`);
  }
  return value;
}

export function resolveClientDir(slug?: string, repoRoot = resolveRepoRoot()): string {
  const safeSlug = getActiveSlug(slug);
  const clientsRoot = path.resolve(repoRoot, "clients");
  const target = path.resolve(clientsRoot, safeSlug);
  if (!target.startsWith(clientsRoot + path.sep)) {
    throw new Error("Invalid client path.");
  }
  return target;
}

export function writeClientConfig(input: unknown, slug?: string, repoRoot = resolveRepoRoot()): SiteConfig {
  const parsed = parseSiteConfig(input);
  const clientDir = resolveClientDir(slug, repoRoot);
  const configPath = path.join(clientDir, "site.config.ts");
  const content = [
    `import type { SiteConfig } from "../../backend/src/config/site.schema";`,
    ``,
    `const config: SiteConfig = ${JSON.stringify(parsed, null, 2)};`,
    ``,
    `export default config;`,
    ``,
  ].join("\n");
  fs.writeFileSync(configPath, content, "utf8");
  return parsed;
}

export function detectImageExtension(bytes: Uint8Array): string | null {
  if (bytes.length < 12) return null;
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return EXT_BY_TYPE.png;
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return EXT_BY_TYPE.jpeg;
  }
  const riff = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
  const webp = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
  if (riff === "RIFF" && webp === "WEBP") {
    return EXT_BY_TYPE.webp;
  }
  const ftyp = String.fromCharCode(bytes[4], bytes[5], bytes[6], bytes[7]);
  if (ftyp === "ftyp") {
    const brand = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
    if (brand === "avif" || brand === "avis" || brand === "mif1") {
      return EXT_BY_TYPE.avif;
    }
  }
  return null;
}

export function detectVideoExtension(bytes: Uint8Array): string | null {
  if (bytes.length < 12) return null;
  if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) {
    return ".webm";
  }
  const ftyp = String.fromCharCode(bytes[4], bytes[5], bytes[6], bytes[7]);
  if (ftyp === "ftyp") {
    const brand = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
    if (MP4_BRANDS.has(brand)) return ".mp4";
  }
  return null;
}

export function saveShopVideo(
  originalName: string,
  bytes: Uint8Array,
  slug?: string,
  repoRoot = resolveRepoRoot()
): { src: string; fileName: string; sizeBytes: number } {
  if (bytes.byteLength === 0) throw new Error("Empty video file.");
  if (bytes.byteLength > MAX_VIDEO_BYTES) throw new Error("Video must be 20 MB or smaller.");
  const ext = detectVideoExtension(bytes);
  if (!ext) throw new Error("Only MP4 or WebM videos are allowed.");

  const fileName = `${sanitizeBaseName(originalName)}-${crypto.randomBytes(3).toString("hex")}${ext}`;
  const clientDir = resolveClientDir(slug, repoRoot);
  const dirs = [
    path.join(clientDir, "public", "video"),
    path.join(repoRoot, "frontend", "public", "video"),
  ];
  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, fileName), bytes);
  }
  return { src: `/video/${fileName}`, fileName, sizeBytes: bytes.byteLength };
}

export function deleteShopVideo(src: string, slug?: string, repoRoot = resolveRepoRoot()): boolean {
  if (!src.startsWith("/video/")) throw new Error("Only /video/ files can be deleted.");
  const fileName = path.basename(src);
  if (fileName !== src.slice("/video/".length) || !/^[a-zA-Z0-9._-]+$/.test(fileName)) {
    throw new Error("Invalid video filename.");
  }
  const clientDir = resolveClientDir(slug, repoRoot);
  const targets = [
    path.join(clientDir, "public", "video", fileName),
    path.join(repoRoot, "frontend", "public", "video", fileName),
  ];
  let removed = false;
  for (const filePath of targets) {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      removed = true;
    }
  }
  return removed;
}

export function listPublicVideos(slug?: string, repoRoot = resolveRepoRoot()): string[] {
  const videoRoot = path.join(resolveClientDir(slug, repoRoot), "public", "video");
  if (!fs.existsSync(videoRoot)) return [];
  return fs
    .readdirSync(videoRoot)
    .filter((name) => /\.(mp4|webm)$/i.test(name))
    .sort()
    .map((name) => `/video/${name}`);
}

function sanitizeBaseName(originalName: string): string {
  const rawBase = path.basename(originalName, path.extname(originalName));
  const clean = rawBase
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return clean || "photo";
}

export function saveGalleryPhoto(
  originalName: string,
  bytes: Uint8Array,
  slug?: string,
  repoRoot = resolveRepoRoot()
): { src: string; fileName: string; sizeBytes: number } {
  if (bytes.byteLength === 0) throw new Error("Empty image file.");
  if (bytes.byteLength > MAX_UPLOAD_BYTES) throw new Error("Image must be 2 MB or smaller.");

  const ext = detectImageExtension(bytes);
  if (!ext) throw new Error("Only PNG, JPEG, WebP, or AVIF images are allowed.");

  const fileName = `${sanitizeBaseName(originalName)}-${crypto.randomBytes(3).toString("hex")}${ext}`;
  const clientDir = resolveClientDir(slug, repoRoot);
  const dirs = [
    path.join(clientDir, "public", "gallery"),
    path.join(repoRoot, "frontend", "public", "gallery"),
  ];

  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, fileName), bytes);
  }

  return { src: `/gallery/${fileName}`, fileName, sizeBytes: bytes.byteLength };
}

export function deleteGalleryPhoto(src: string, slug?: string, repoRoot = resolveRepoRoot()): boolean {
  if (!src.startsWith("/gallery/")) throw new Error("Only /gallery/ photos can be deleted.");
  const fileName = path.basename(src);
  if (fileName !== src.slice("/gallery/".length) || !/^[a-zA-Z0-9._-]+$/.test(fileName)) {
    throw new Error("Invalid gallery filename.");
  }

  const clientDir = resolveClientDir(slug, repoRoot);
  const targets = [
    path.join(clientDir, "public", "gallery", fileName),
    path.join(repoRoot, "frontend", "public", "gallery", fileName),
  ];

  let removed = false;
  for (const filePath of targets) {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      removed = true;
    }
  }
  return removed;
}

export function listPublicImages(slug?: string, repoRoot = resolveRepoRoot()): string[] {
  const pubRoot = path.join(resolveClientDir(slug, repoRoot), "public");
  if (!fs.existsSync(pubRoot)) return [];

  const found: string[] = [];
  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(webp|png|jpe?g|avif)$/i.test(entry.name)) {
        found.push("/" + path.relative(pubRoot, full).replace(/\\/g, "/"));
      }
    }
  }
  walk(pubRoot);
  return found.sort();
}

function getEnquiriesPath(slug?: string, repoRoot = resolveRepoRoot()): string {
  return path.join(resolveClientDir(slug, repoRoot), "data", "enquiries.json");
}

function writeEnquiries(items: EnquiryRecord[], slug?: string, repoRoot = resolveRepoRoot()): void {
  const filePath = getEnquiriesPath(slug, repoRoot);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(items, null, 2) + "\n", "utf8");
}

export function listEnquiries(slug?: string, repoRoot = resolveRepoRoot()): EnquiryRecord[] {
  const filePath = getEnquiriesPath(slug, repoRoot);
  if (!fs.existsSync(filePath)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as unknown;
    return Array.isArray(parsed) ? (parsed as EnquiryRecord[]) : [];
  } catch {
    return [];
  }
}

export function appendEnquiry(
  lead: Pick<LeadInput, "name" | "phone" | "message">,
  slug?: string,
  repoRoot = resolveRepoRoot()
): EnquiryRecord {
  const record: EnquiryRecord = {
    id: crypto.randomUUID(),
    name: lead.name,
    phone: lead.phone,
    message: lead.message,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  const items = [record, ...listEnquiries(slug, repoRoot)];
  writeEnquiries(items, slug, repoRoot);
  return record;
}

export function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  slug?: string,
  repoRoot = resolveRepoRoot()
): EnquiryRecord | null {
  const items = listEnquiries(slug, repoRoot);
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], status };
  writeEnquiries(items, slug, repoRoot);
  return items[idx];
}

export function deleteEnquiry(id: string, slug?: string, repoRoot = resolveRepoRoot()): boolean {
  const items = listEnquiries(slug, repoRoot);
  const next = items.filter((item) => item.id !== id);
  if (next.length === items.length) return false;
  writeEnquiries(next, slug, repoRoot);
  return true;
}
