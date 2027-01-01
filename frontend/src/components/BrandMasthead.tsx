import Link from "next/link";

function DoubleBar() {
  return (
    <span aria-hidden="true" className="flex items-stretch gap-[3px] self-stretch py-0.5">
      <span className="w-[2px] rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
      <span className="w-[2px] rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
    </span>
  );
}

export function BrandMasthead({
  name,
  tagline,
  size = "header",
}: {
  name: string;
  tagline: string;
  size?: "header" | "footer";
}) {
  const parts = tagline.split("·").map((s) => s.trim());
  const subtitle = parts[1] ?? parts[0] ?? "";
  const titleClass =
    size === "footer"
      ? "whitespace-nowrap text-[20px] font-normal uppercase tracking-[0.2em] sm:text-[26px] sm:tracking-[0.22em]"
      : "whitespace-nowrap text-[15px] font-normal uppercase tracking-[0.16em] sm:text-[22px] sm:tracking-[0.22em]";
  const subClass =
    size === "footer"
      ? "mt-1.5 font-heading text-[12px] font-normal tracking-[0.04em] sm:text-[13.5px]"
      : "mt-1 hidden font-heading text-[11px] font-normal tracking-[0.04em] sm:block sm:text-[12.5px]";

  return (
    <Link
      href="/"
      className="group inline-flex items-center justify-center gap-2.5 sm:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4"
      style={{ color: "var(--color-accent)" }}
    >
      <DoubleBar />
      <span className="flex flex-col items-center text-center leading-none">
        <span className={titleClass}>{name}</span>
        {subtitle && (
          <span className={subClass} style={{ color: "var(--color-accent)" }}>
            {subtitle}
          </span>
        )}
      </span>
      <DoubleBar />
    </Link>
  );
}
