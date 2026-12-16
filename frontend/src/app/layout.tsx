import { getPublicConfig } from "@locallift/backend";
import type { Metadata } from "next";
import { DM_Sans, Inter, Playfair_Display, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import type { CSSProperties, ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { TopBar } from "@/components/TopBar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", variable: "--font-playfair" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-space" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm" });

const FONT_VARS = {
  inter: inter.variable,
  playfair: playfair.variable,
  "space-grotesk": spaceGrotesk.variable,
  "dm-sans": dmSans.variable,
} as const;

const FONT_FAMILY_VARS = {
  inter: "var(--font-body)",
  playfair: "var(--font-playfair)",
  "space-grotesk": "var(--font-space)",
  "dm-sans": "var(--font-dm)",
} as const;

export function generateMetadata(): Metadata {
  const config = getPublicConfig();
  return {
    metadataBase: new URL(config.domain),
    title: `${config.name} | ${config.location.locality}, ${config.location.city}`,
    description: config.description,
    icons: { icon: config.assets.logo },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const config = getPublicConfig();
  const headingVarClass = FONT_VARS[config.theme.fontHeading];
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_ID;

  const themeStyle = {
    "--color-primary": config.theme.primary,
    "--color-accent": config.theme.accent,
    "--color-surface": config.theme.surface,
    "--color-surface-tint": config.theme.surfaceTint,
    "--color-dark-surface": config.theme.darkSurface,
    "--color-highlight": config.theme.highlight,
    "--font-heading": FONT_FAMILY_VARS[config.theme.fontHeading],
  } as CSSProperties;

  return (
    <html lang="en" className={`${inter.variable} ${headingVarClass}`}>
      <body style={themeStyle} className="min-h-screen antialiased">
        <div
          aria-hidden="true"
          className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left"
          style={{ backgroundColor: "var(--color-accent)" }}
        />
        <TopBar config={config} />
        <Header config={config} />
        <main>{children}</main>
        <Footer config={config} />
        <StickyMobileBar config={config} />
        {umamiId && (
          <Script
            src="/u/script.js"
            data-host-url="/u"
            data-website-id={umamiId}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
