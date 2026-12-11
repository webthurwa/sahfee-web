import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "*",
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Claude-SearchBot",
          "Applebot-Extended",
        ],
        allow: [
          "/",
          "/enterprise",
          "/pricing",
          "/developers",
          "/security",
          "/about",
          "/blog",
          "/blog/",
          "/llms.txt",
          "/llms-full.txt",
          "/rss.xml",
          "/feed.json",
        ],
        disallow: ["/_next/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
