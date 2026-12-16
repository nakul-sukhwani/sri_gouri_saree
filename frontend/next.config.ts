import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@locallift/backend"],
  trailingSlash: false,
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: true,
  },
  async rewrites() {
    return [
      { source: "/u/script.js", destination: "https://cloud.umami.is/script.js" },
      { source: "/u/api/send", destination: "https://cloud.umami.is/api/send" },
    ];
  },
};

export default nextConfig;
