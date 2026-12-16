import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const scanDir = path.join(root, "frontend", "src");

const bannedClasses = /\b(shadow-xl|shadow-2xl|from-purple|via-indigo|to-cyan)\b/g;
// Match pictographic/dingbat emojis while allowing ₹ (\u20B9), arrows, and typographic punctuation
const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu;

const violations = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx|css)$/.test(entry.name)) checkFile(full);
  }
}

function checkFile(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const rel = path.relative(root, filePath);

  for (const match of text.matchAll(bannedClasses)) {
    violations.push(`${rel}: banned utility class "${match[0]}"`);
  }
  if (rel.startsWith("frontend/src/components") || rel.startsWith("frontend/src/app")) {
    for (const match of text.matchAll(emojiRegex)) {
      violations.push(`${rel}: banned emoji "${match[0]}" (use lucide-react or SVG)`);
    }
  }
}

walk(scanDir);

if (violations.length > 0) {
  console.error("slop-lint failed:\n" + violations.map((v) => `  - ${v}`).join("\n"));
  process.exit(1);
}
console.log("slop-lint passed.");
