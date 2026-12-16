export function VegMark({ veg }: { veg?: boolean }) {
  if (veg === undefined) return null;
  const color = veg ? "#15803D" : "#B91C1C";
  return (
    <span
      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border"
      style={{ borderColor: color }}
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      title={veg ? "Vegetarian" : "Non-vegetarian"}
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
    </span>
  );
}
