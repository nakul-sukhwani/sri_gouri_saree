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
  if (!cachedConfig) {
    cachedConfig = parseSiteConfig(rawConfig);
  }
  return cachedConfig;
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
