import type { SiteTheme } from "./site.schema";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function assertThemeContrast(theme: SiteTheme): void {
  const lightText = "#FFFFFF";
  const darkText = "#1A1A1A";

  const checks: Array<{ label: string; fg: string; bg: string }> = [
    { label: "Body text on surface", fg: darkText, bg: theme.surface },
    { label: "Body text on surfaceTint", fg: darkText, bg: theme.surfaceTint },
    { label: "Light text on darkSurface", fg: lightText, bg: theme.darkSurface },
    { label: "Light text on primary", fg: lightText, bg: theme.primary },
    { label: "Button text on accent", fg: lightText, bg: theme.accent },
  ];

  for (const { label, fg, bg } of checks) {
    const ratio = contrastRatio(fg, bg);
    if (ratio < 4.5) {
      throw new Error(
        `Theme contrast check failed for ${label} (${fg} on ${bg}): ratio ${ratio.toFixed(2)}:1 < 4.5:1`
      );
    }
  }
}
