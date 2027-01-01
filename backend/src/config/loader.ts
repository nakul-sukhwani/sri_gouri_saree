import rawConfig from "./active-client.generated";
import { SiteConfig, type PublicSiteConfig } from "./site.schema";
import { assertThemeContrast } from "./theme-check";

let cachedConfig: SiteConfig | null = null;

export function parseSiteConfig(input: unknown): SiteConfig {
  const parsed = SiteConfig.parse(input);
  assertThemeContrast(parsed.theme);
  return parsed;
}

export function getServerConfig(): SiteConfig {
  if (process.env.NODE_ENV === "production" && cachedConfig) {
    return cachedConfig;
  }
  const parsed = parseSiteConfig(rawConfig);
  if (process.env.NODE_ENV === "production") cachedConfig = parsed;
  return parsed;
}

export function stripServerSecrets(config: SiteConfig): PublicSiteConfig {
  const { email: _serverOnlyEmail, ...publicContact } = config.contact;
  return {
    ...config,
    contact: publicContact,
  };
}

export function getPublicConfig(): PublicSiteConfig {
  return stripServerSecrets(getServerConfig());
}
