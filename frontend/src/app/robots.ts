import { getPublicConfig } from "@locallift/backend";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const config = getPublicConfig();
  const isProd = process.env.NEXT_PUBLIC_SITE_ENV === "production";

  if (!isProd) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin"] },
    sitemap: new URL("/sitemap.xml", config.domain).toString(),
  };
}
