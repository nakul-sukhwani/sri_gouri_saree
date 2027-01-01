import type { PublicSiteConfig } from "@locallift/backend";
import Image from "next/image";
import Link from "next/link";

type OccasionItem = PublicSiteConfig["occasions"][number];

function OccasionCard({ item, wide }: { item: OccasionItem; wide: boolean }) {
  const href = item.href ?? `/gallery?category=${encodeURIComponent(item.title)}`;

  return (
    <Link
      href={href}
      className={`group relative flex flex-col items-center justify-start overflow-hidden rounded-xl border pt-7 pb-6 text-center transition-transform duration-300 hover:-translate-y-0.5 sm:pt-8 ${
        wide ? "aspect-[16/8.5]" : "aspect-[4/4.2]"
      }`}
      style={{
        backgroundColor: "var(--color-card-soft)",
        borderColor: "color-mix(in srgb, var(--color-highlight) 35%, transparent)",
      }}
    >
      {item.image && (
        <Image
          src={item.image}
          alt={`${item.title} ${item.subtitle}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}

      {/* Soft top-center cream veil so serif title & CTA always maintain crisp ≥ 4.5:1 contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 58% at 50% 34%, color-mix(in srgb, #fbf4ec 92%, transparent) 0%, color-mix(in srgb, #fbf4ec 72%, transparent) 55%, transparent 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-4">
        <h3
          className={`font-heading font-normal uppercase leading-tight tracking-[0.04em] ${
            wide ? "text-xl sm:text-2xl lg:text-[26px]" : "text-lg sm:text-xl"
          }`}
          style={{ color: "var(--color-accent)" }}
        >
          {item.title}
        </h3>
        <p
          className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em]"
          style={{ color: "var(--color-ink-body)" }}
        >
          {item.subtitle}
        </p>
        <span
          className="mt-3 inline-flex min-h-[36px] items-center justify-center rounded-sm px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors group-hover:bg-[var(--color-accent-hover)]"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          Explore
        </span>
      </div>
    </Link>
  );
}

export function OccasionShowcase({ config }: { config: PublicSiteConfig }) {
  const items = config.occasions;
  if (items.length === 0) return null;

  const topRow = items.slice(0, 3);
  const bottomRow = items.slice(3, 7);

  return (
    <section
      className="border-t"
      style={{
        backgroundColor: "var(--color-card-soft)",
        borderColor: "color-mix(in srgb, var(--color-ink-body) 12%, transparent)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 md:py-18">
        <div className="scroll-reveal mb-8">
          <h2
            className="inline-block border-b-2 pb-1.5 font-heading text-3xl font-normal tracking-tight sm:text-4xl"
            style={{ color: "var(--color-accent)", borderColor: "var(--color-accent)" }}
          >
            Explore by Occasion
          </h2>
          <p className="mt-2.5 text-sm sm:text-[15px]" style={{ color: "var(--color-ink-body)" }}>
            Styled For Every Moment
          </p>
        </div>

        <div className="stagger-grid grid gap-4 sm:gap-5 md:grid-cols-3">
          {topRow.map((item) => (
            <OccasionCard key={item.title} item={item} wide />
          ))}
        </div>

        {bottomRow.length > 0 && (
          <div className="stagger-grid mt-4 grid grid-cols-2 gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-4">
            {bottomRow.map((item) => (
              <OccasionCard key={item.title} item={item} wide={false} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
