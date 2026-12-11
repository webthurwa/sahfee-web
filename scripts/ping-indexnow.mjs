#!/usr/bin/env node
/**
 * Notifies IndexNow (Bing, ChatGPT Search, Perplexity ecosystem) of updated Sahfee URLs.
 * Usage:
 *   INDEXNOW_KEY=<your-32-char-hex-key> npm run indexnow
 * Make sure public/<INDEXNOW_KEY>.txt exists and contains <INDEXNOW_KEY>.
 */
import fs from "node:fs";
import path from "node:path";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://webthurwa.github.io/sahfee-web").replace(/\/$/, "");
const HOST = new URL(SITE_URL).host;
const KEY = process.env.INDEXNOW_KEY?.trim();

if (!KEY) {
  console.error("Missing INDEXNOW_KEY environment variable.");
  process.exit(1);
}

const blogDir = path.join(process.cwd(), "content", "blog");
const slugs = fs.existsSync(blogDir)
  ? fs
      .readdirSync(blogDir)
      .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
      .map((f) => f.replace(/\.mdx?$/, ""))
  : [];

const urlList = [
  `${SITE_URL}/`,
  `${SITE_URL}/enterprise`,
  `${SITE_URL}/pricing`,
  `${SITE_URL}/developers`,
  `${SITE_URL}/security`,
  `${SITE_URL}/about`,
  `${SITE_URL}/blog`,
  `${SITE_URL}/llms.txt`,
  ...slugs.map((slug) => `${SITE_URL}/blog/${slug}`),
];

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `${SITE_URL}/${KEY}.txt`,
  urlList,
};

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status} (${urlList.length} URLs submitted)`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
