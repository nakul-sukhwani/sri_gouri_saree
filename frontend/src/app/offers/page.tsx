import { getPublicConfig, type PublicSiteConfig } from "@locallift/backend";
import { Calendar, MessageCircle, Store } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";
import { buildOfferWhatsAppUrl, formatOfferDate, isOfferActive } from "@/lib/offers";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 300;

type OfferItem = PublicSiteConfig["offers"][number];

const goldRuleStyle = {
  borderColor: "color-mix(in srgb, var(--color-highlight) 50%, transparent)",
};

const cardStyle = {
  backgroundColor: "var(--color-card)",
  borderColor: "color-mix(in srgb, var(--color-highlight) 42%, transparent)",
};

const WEEKEND_STEPS = [
  { step: "01", title: "Message us", detail: "Send a quick WhatsApp message with your preferred date.", icon: MessageCircle },
  { step: "02", title: "Pick a 30-minute slot", detail: "Choose a relaxed styling slot that suits your family.", icon: Calendar },
  { step: "03", title: "Visit the store", detail: "Try weaves in-person with dedicated styling help.", icon: Store },
] as const;

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  return buildMetadata(config, {
    title: `In-Store Offers | ${config.name}`,
    path: "/offers",
  });
}

function GoldDivider() {
  return (
    <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 sm:px-8" aria-hidden="true">
      <span className="h-px flex-1 border-t" style={goldRuleStyle} />
      <span className="h-2 w-2 rotate-45" style={{ backgroundColor: "var(--color-highlight)" }} />
      <span className="h-px flex-1 border-t" style={goldRuleStyle} />
    </div>
  );
}

function WhatsAppOfferButton({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-umami-event="click_whatsapp"
      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-hover)]"
      style={{ backgroundColor: "var(--color-accent)" }}
    >
      <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

function TempleArchFrame({ businessName, imageSrc }: { businessName: string; imageSrc: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px]">
      {/* Outer thin antique-gold temple arch outline */}
      <div
        className="relative overflow-hidden rounded-t-[999px] rounded-b-xl border p-2.5 sm:p-3"
        style={{
          borderColor: "var(--color-highlight)",
          backgroundColor: "var(--color-card)",
        }}
      >
        <div
          className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-lg border"
          style={{ borderColor: "color-mix(in srgb, var(--color-highlight) 55%, transparent)" }}
        >
          <Image
            src={imageSrc}
            alt={`Placeholder saree photo for ${businessName} in-store offers`}
            fill
            priority
            className="object-cover object-top"
          />
          <span
            className="absolute inset-x-3 bottom-3 rounded-full border px-3 py-1.5 text-center text-[11px] font-semibold tracking-wide"
            style={{
              backgroundColor: "color-mix(in srgb, var(--color-card) 92%, transparent)",
              borderColor: "color-mix(in srgb, var(--color-highlight) 65%, transparent)",
              color: "var(--color-primary)",
            }}
          >
            Placeholder photo — replace later
          </span>
        </div>
      </div>
    </div>
  );
}

function MainOfferCard({
  offer,
  whatsapp,
  businessName,
}: {
  offer: OfferItem;
  whatsapp: string;
  businessName: string;
}) {
  const waHref = buildOfferWhatsAppUrl(whatsapp, businessName, offer.title);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-12">
      <div className="scroll-reveal rounded-2xl border p-6 sm:p-10" style={cardStyle}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--color-bronze)" }}
          >
            {offer.title}
          </p>
          {offer.validTill && (
            <span
              className="rounded-full border px-3.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: "var(--color-card-soft)",
                borderColor: "color-mix(in srgb, var(--color-highlight) 55%, transparent)",
                color: "var(--color-primary)",
              }}
            >
              Valid till {formatOfferDate(offer.validTill)}
            </span>
          )}
        </div>

        <h2
          className="mt-3 max-w-2xl font-heading text-3xl font-normal leading-tight tracking-tight sm:text-4xl"
          style={{ color: "var(--color-accent)" }}
        >
          Free blouse stitching on bridal sarees
        </h2>

        <p
          className="mt-4 max-w-2xl text-base leading-relaxed"
          style={{ color: "var(--color-ink-body)" }}
        >
          {offer.details}
        </p>

        <div className="mt-7">
          <WhatsAppOfferButton href={waHref} label="Enquire on WhatsApp" />
        </div>
      </div>
    </section>
  );
}

function WeekendStylingSection({
  offer,
  whatsapp,
  businessName,
}: {
  offer: OfferItem;
  whatsapp: string;
  businessName: string;
}) {
  const waHref = buildOfferWhatsAppUrl(whatsapp, businessName, offer.title);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-12">
      <div className="scroll-reveal flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--color-bronze)" }}
          >
            Private In-Store Session
          </p>
          <h2
            className="mt-2 font-heading text-3xl font-normal tracking-tight sm:text-4xl"
            style={{ color: "var(--color-accent)" }}
          >
            {offer.title}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed" style={{ color: "var(--color-ink-body)" }}>
            {offer.details}
          </p>
          {offer.validTill && (
            <p className="mt-2 text-xs font-medium" style={{ color: "var(--color-bronze)" }}>
              Valid till {formatOfferDate(offer.validTill)}
            </p>
          )}
        </div>
      </div>

      <ol className="stagger-grid mt-7 grid gap-4 sm:grid-cols-3 sm:gap-5">
        {WEEKEND_STEPS.map(({ step, title, detail, icon: Icon }) => (
          <li key={step} className="rounded-xl border p-5 sm:p-6" style={cardStyle}>
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-heading text-2xl font-normal"
                style={{ color: "var(--color-highlight)" }}
              >
                {step}
              </span>
              <Icon
                className="h-5 w-5"
                style={{ color: "var(--color-accent)" }}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
            <h3
              className="mt-3 font-heading text-xl font-normal"
              style={{ color: "var(--color-primary)" }}
            >
              {title}
            </h3>
            <p className="mt-1.5 text-base leading-relaxed" style={{ color: "var(--color-ink-body)" }}>
              {detail}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-7">
        <WhatsAppOfferButton href={waHref} label="Book Styling on WhatsApp" />
      </div>
    </section>
  );
}

export default function OffersPage() {
  const config = getPublicConfig();
  const jsonLd = buildLocalBusinessJsonLd(config, [
    { name: "Home", path: "/" },
    { name: "Offers", path: "/offers" },
  ]);

  const activeOffers = config.offers.filter((offer) => isOfferActive(offer.validTill));
  const mainOffer = activeOffers.find((o) => /bridal/i.test(`${o.title} ${o.details}`));
  const weekendOffer = activeOffers.find(
    (o) => o !== mainOffer && /weekend|styling/i.test(`${o.title} ${o.details}`)
  );
  const extraOffers = activeOffers.filter((o) => o !== mainOffer && o !== weekendOffer);

  const generalWaHref = buildOfferWhatsAppUrl(config.contact.whatsapp, config.name, "In-Store Offers");
  const archPlaceholderSrc =
    config.niche === "retail"
      ? config.assets.gallery.find((g) => /saree/i.test(g.category ?? ""))?.src ?? config.assets.heroImage
      : config.assets.heroImage;

  return (
    <div style={{ backgroundColor: "var(--color-surface)" }}>
      <JsonLd data={jsonLd} />

      {/* Top split section: reduced top spacing + temple-arch saree placeholder */}
      <section className="mx-auto max-w-5xl px-4 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-12">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="hero-reveal md:col-span-7">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--color-bronze)" }}
            >
              Seasonal Privileges
            </p>
            <h1
              className="mt-2 font-heading text-4xl font-normal tracking-tight sm:text-5xl"
              style={{ color: "var(--color-accent)" }}
            >
              In-Store Offers
            </h1>
            <p
              className="mt-3 max-w-lg text-base leading-relaxed"
              style={{ color: "var(--color-ink-body)" }}
            >
              Current seasonal previews and private styling privileges at {config.name}.
            </p>
            <div className="mt-6">
              <WhatsAppOfferButton href={generalWaHref} label="Book on WhatsApp" />
            </div>
          </div>

          <div className="md:col-span-5">
            <TempleArchFrame businessName={config.name} imageSrc={archPlaceholderSrc} />
          </div>
        </div>
      </section>

      {activeOffers.length === 0 ? (
        <>
          <GoldDivider />
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
            <div className="rounded-2xl border p-8 text-center" style={cardStyle}>
              <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
                No active offers today
              </h2>
              <p className="mt-2 text-base" style={{ color: "var(--color-ink-body)" }}>
                Visit us in-store or message us on WhatsApp for today&apos;s highlights.
              </p>
              <div className="mt-6">
                <WhatsAppOfferButton href={generalWaHref} label="Message on WhatsApp" />
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {mainOffer && (
            <>
              <GoldDivider />
              <MainOfferCard
                offer={mainOffer}
                whatsapp={config.contact.whatsapp}
                businessName={config.name}
              />
            </>
          )}

          {weekendOffer && (
            <>
              <GoldDivider />
              <WeekendStylingSection
                offer={weekendOffer}
                whatsapp={config.contact.whatsapp}
                businessName={config.name}
              />
            </>
          )}

          {extraOffers.length > 0 && (
            <>
              <GoldDivider />
              <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-12">
                <div className="stagger-grid grid gap-5 md:grid-cols-2">
                  {extraOffers.map((offer) => (
                    <div key={offer.title} className="rounded-2xl border p-6 sm:p-7" style={cardStyle}>
                      {offer.validTill && (
                        <p
                          className="text-xs font-medium"
                          style={{ color: "var(--color-bronze)" }}
                        >
                          Valid till {formatOfferDate(offer.validTill)}
                        </p>
                      )}
                      <h2
                        className="mt-2 font-heading text-2xl font-normal"
                        style={{ color: "var(--color-accent)" }}
                      >
                        {offer.title}
                      </h2>
                      <p className="mt-2 text-base leading-relaxed" style={{ color: "var(--color-ink-body)" }}>
                        {offer.details}
                      </p>
                      <div className="mt-5">
                        <WhatsAppOfferButton
                          href={buildOfferWhatsAppUrl(config.contact.whatsapp, config.name, offer.title)}
                          label="Enquire on WhatsApp"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </>
      )}
    </div>
  );
}
