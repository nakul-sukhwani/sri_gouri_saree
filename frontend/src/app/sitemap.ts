import { getPublicConfig } from "@locallift/backend";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const config = getPublicConfig();
  const routes = ["/", "/showcase", "/gallery", "/offers", "/about", "/contact", "/privacy"];

  return routes.map((route) => ({
    url: new URL(route, config.domain).toString(),
    lastModified: new Date(),
    changeFrequency: route === "/" || route === "/gallery" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
