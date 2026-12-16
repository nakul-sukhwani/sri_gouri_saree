import type { PublicSiteConfig } from "@locallift/backend";
import type { Metadata } from "next";

function truncate(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

export function buildMetadata(
  config: PublicSiteConfig,
  opts: { title?: string; description?: string; path: string }
): Metadata {
  const baseTitle = opts.title ?? `${config.name} in ${config.location.locality} | ${config.location.city}`;
  const title = truncate(baseTitle, 60);
  const description = truncate(opts.description ?? config.description, 155);
  const canonical = new URL(opts.path, config.domain).toString();
  const ogImage = config.assets.ogImage ?? config.assets.heroImage;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: config.name,
      type: "website",
      images: [{ url: new URL(ogImage, config.domain).toString() }],
    },
  };
}
