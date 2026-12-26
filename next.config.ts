import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const base = process.env.NEST_API_URL || "http://127.0.0.1:3001";
    return [
      { source: "/api/backend/roles", destination: new URL("/roles", base).href },
      { source: "/api/backend/roles/options", destination: new URL("/roles/options", base).href },
      { source: "/api/backend/dicts/:code", destination: new URL("/dicts/:code", base).href },
      { source: "/api/backend/user", destination: new URL("/user", base).href },
      { source: "/api/backend/user/:id(\\d+)", destination: new URL("/user/:id", base).href },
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
