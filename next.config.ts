import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only the verified review host may request dev resources over Wi-Fi.
  allowedDevOrigins: [process.env.MPANZI_DEV_HOST || "192.168.18.35"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
