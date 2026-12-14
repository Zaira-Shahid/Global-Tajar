import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dynamic pages (e.g. /contact with ?product=) must keep <title>/<meta description> in <head> for every client, not streamed into <body>.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.shopify.com", pathname: "/s/files/**" },
      { protocol: "https", hostname: "globaltajar.com", pathname: "/images/**" },
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
    ],
  },
};

export default nextConfig;
