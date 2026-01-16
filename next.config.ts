import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "undraw.co",
      },
      {
        protocol: "https",
        hostname: "storyset.com",
      },
    ],
  },
};

export default nextConfig;
