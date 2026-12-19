import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/en/:path*", destination: "/", permanent: false },
      { source: "/es/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
