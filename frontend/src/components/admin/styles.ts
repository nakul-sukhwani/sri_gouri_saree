import type { CSSProperties } from "react";

export const cardStyle: CSSProperties = {
  backgroundColor: "var(--color-card)",
  borderColor: "color-mix(in srgb, var(--color-ink-body) 14%, transparent)",
};

export const softStyle: CSSProperties = {
  backgroundColor: "var(--color-card-soft)",
  borderColor: "color-mix(in srgb, var(--color-ink-body) 18%, transparent)",
};

export const inputStyle: CSSProperties = {
  backgroundColor: "var(--color-card-soft)",
  borderColor: "color-mix(in srgb, var(--color-ink-body) 24%, transparent)",
  color: "var(--color-primary)",
};

export const labelClass = "block text-xs font-semibold uppercase tracking-[0.14em]";
export const inputClass = "mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 text-base";
export const textareaClass = "mt-1.5 w-full rounded-lg border p-3 text-base leading-relaxed";
export const primaryBtnClass =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-60";
export const secondaryBtnClass =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors hover:bg-black/5 disabled:opacity-50";
