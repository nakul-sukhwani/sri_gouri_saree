import type { PublicSiteConfig } from "@locallift/backend";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface LookbookCard {
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  href: string;
  wide: boolean;
}

function getCards(config: PublicSiteConfig): LookbookCard[] {
  const gallery = config.assets.gallery;
  if (config.niche === "retail") {
    const pick = (cat: string, fallbackIdx: number) =>
      gallery.find((g) => g.category === cat) ?? gallery[fallbackIdx] ?? gallery[0];

    const sarees = pick("Elegant Sarees", 1);
    const bridal = pick("Elegant Sarees", 1);
    const suits = pick("Designer Suits", 0);
    const kurtis = pick("Trendy Kurtis", 2);

    return [
      {
        eyebrow: "Heirloom Weaves",
        title: "Banarasi Silk Sarees",
        image: config.collections[0]?.image ?? sarees?.src ?? config.assets.heroImage,
        alt: sarees?.alt ?? "Banarasi silk saree",
        href: "/gallery?category=" + encodeURIComponent("Elegant Sarees"),
        wide: true,
      },
      {
        eyebrow: "Trousseau Atelier",
        title: "Bridal Couture",
        image: bridal?.src ?? config.assets.heroImage,
        alt: bridal?.alt ?? "Bridal couture saree",
        href: "/gallery?category=" + encodeURIComponent("Exclusive Collection"),
        wide: false,
      },
      {
        eyebrow: "Festive Silhouettes",
        title: "Designer Suits",
        image: suits?.src ?? config.assets.heroImage,
        alt: suits?.alt ?? "Designer ethnic suit",
        href: "/gallery?category=" + encodeURIComponent("Designer Suits"),
        wide: false,
      },
      {
        eyebrow: "Everyday Grace",
        title: "Trendy Kurtis",
        image: kurtis?.src ?? config.assets.heroImage,
        alt: kurtis?.alt ?? "Trendy festive kurti",
        href: "/gallery?category=" + encodeURIComponent("Trendy Kurtis"),
        wide: true,
      },
    ];
  }

  return gallery.slice(0, 4).map((g, i) => ({
    eyebrow: g.category ?? "Featured",
    title: g.title ?? g.alt,
    image: g.src,
    alt: g.alt,
    href: g.category ? `/gallery?category=${encodeURIComponent(g.category)}` : "/gallery",
    wide: i === 0 || i === 3,
  }));
}

export function SignatureCollections({ config }: { config: PublicSiteConfig }) {
  const cards = getCards(config);
  if (cards.length === 0) return null;

  return (
    <section
      className="border-t"
      style={{
        backgroundColor: "var(--color-surface-tint)",
        borderColor: "color-mix(in srgb, var(--color-ink-body) 10%, transparent)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:py-20">
        <div className="scroll-reveal mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--color-bronze)" }}
            >
              The Curated Lookbook
            </p>
            <h2
              className="mt-2 font-heading text-3xl font-normal tracking-tight sm:text-4xl"
              style={{ color: "var(--color-primary)" }}
            >
              Signature Collections
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed" style={{ color: "var(--color-ink-body)" }}>
            Each piece is selected for its weave integrity, luminous zari work, and effortless drape.
          </p>
        </div>

        <div className="stagger-grid grid gap-6 md:grid-cols-12 md:gap-8">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group flex flex-col overflow-hidden rounded-xl border p-3.5 transition-transform duration-300 hover:-translate-y-0.5 sm:p-4 ${
                card.wide ? "md:col-span-7" : "md:col-span-5"
              }`}
              style={{
                backgroundColor: "var(--color-card)",
                borderColor: "color-mix(in srgb, var(--color-ink-body) 10%, transparent)",
              }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--color-card-soft)] md:aspect-auto md:h-[430px]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex items-end justify-between gap-4 px-1 pt-4 pb-1">
                <div>
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: "var(--color-bronze)" }}
                  >
                    {card.eyebrow}
                  </p>
                  <h3
                    className="mt-1 font-heading text-xl font-normal sm:text-2xl"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {card.title}
                  </h3>
                </div>
                <span
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold transition-transform group-hover:translate-x-0.5"
                  style={{ color: "var(--color-accent)" }}
                >
                  <span>View Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
