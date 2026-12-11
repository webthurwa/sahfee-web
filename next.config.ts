import type { NextConfig } from "next";

const APP_ORIGIN = (
  process.env.NEXT_PUBLIC_APP_URL || "https://app.sahfee.tech"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      // Clean Markdown endpoints for AI agents, RAG pipelines, and GEO
      {
        source: "/blog/:slug.md",
        destination: "/api/markdown/blog/:slug",
      },
      // Transparent apex-domain proxy to the Sahfee verification engine
      // Keeps short proof links (sahfee.tech/p/[id]) and JWKS discovery working
      // while keeping marketing and core verification deployments cleanly separated.
      {
        source: "/p/:id*",
        destination: `${APP_ORIGIN}/p/:id*`,
      },
      {
        source: "/capture",
        destination: `${APP_ORIGIN}/capture`,
      },
      {
        source: "/session/:id*",
        destination: `${APP_ORIGIN}/session/:id*`,
      },
      {
        source: "/agent/:token*",
        destination: `${APP_ORIGIN}/agent/:token*`,
      },
      {
        source: "/verify",
        destination: `${APP_ORIGIN}/verify`,
      },
      {
        source: "/claim/:token*",
        destination: `${APP_ORIGIN}/claim/:token*`,
      },
      {
        source: "/api/v1/:path*",
        destination: `${APP_ORIGIN}/api/v1/:path*`,
      },
      {
        source: "/.well-known/sahfee-keys.json",
        destination: `${APP_ORIGIN}/.well-known/sahfee-keys.json`,
      },
      {
        source: "/embed.js",
        destination: `${APP_ORIGIN}/embed.js`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
