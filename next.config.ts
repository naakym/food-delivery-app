import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  // logging: {
  //   fetches: { fullUrl: true },
  // },
  experimental: {
    useCache: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "places.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "pepgixazpgvtywouznbf.supabase.co",
      },
    ],
  },
};

export default nextConfig;
