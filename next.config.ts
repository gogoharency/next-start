import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const base = process.env.NEST_API_URL || "http://127.0.0.1:3001";
    return [
      { source: "/api/backend/roles", destination: new URL("/roles", base).href },
    ];
  },
  output: 'standalone', 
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
