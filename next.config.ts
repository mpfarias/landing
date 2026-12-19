import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Retired ebook routes; keep language paths available for a future portfolio localization.
    return ["pt-br", "en", "es"].map((locale) => ({
      source: `/${locale}/:path*`,
      destination: "/",
      permanent: false,
    }));
  },
};

export default nextConfig;
