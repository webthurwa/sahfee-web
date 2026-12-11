import { NextResponse } from "next/server";
import { getAllBlogPosts } from "@/lib/blog";
import { SITE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const posts = getAllBlogPosts();

  const blogLines = posts.map(
    (post) =>
      `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`
  );

  const body = `# ${SITE.brand}

> ${SITE.description}

Sahfee uses standard web cryptography (Ed25519 signatures embedded invisibly in JPEG COM metadata as \`SAHFEE:v1:\`) and 64-bit DCT perceptual hashing (pHash) to stop stolen listing photos and deposit scams automatically at upload—with zero blockchain, zero NFTs, and zero fakeable badges or watermarks stamped on photos. Instead of relying on spoofable visual stickers, Sahfee blocks stolen copies before publication and lets buyers verify any photo directly in one tap.

## Core Product & Live Verification
- [Sahfee Home](${SITE_URL}/): Overview, visual product showcase, and comparison matrix.
- [Interactive Marketplace Demo](${SITE.marketplaceDemoUrl}): Fictional high-value P2P electronics marketplace (Kova) demonstrating automatic upload-time pHash stolen-photo blocking, zero badges on photos, one-tap offline Ed25519 verification, and single-use QR ownership transfer.
- [Live Anchor Capture App](${SITE.liveCaptureUrl}): Browser-based Live Anchor capture (up to 8 gallery photos anchored by 1 live shot), proof inspection, and ownership handover—live today while the native Android app completes Google Play's 14-day closed testing rollout.
- [Verify a Screenshot or Photo](${SITE.liveVerifyUrl}): Paste or upload any marketplace listing photo to check embedded Ed25519 signatures and 64-bit DCT pHash matches.
- [Public Ed25519 JWKS](${SITE.jwksUrl}): Public verification keys for offline WebCrypto proof validation.

## Pricing & Enterprise
- [Enterprise Marketplace Solutions](${SITE_URL}/enterprise): Managed Cloud pHash clusters, Enterprise Private Cloud / self-hosted VPC deployments, automated moderation webhooks, and ROI calculator.
- [Pricing & Plans](${SITE_URL}/pricing): Free forever embeddable widget, buyer checks & offline SDK; Free Cloud tier ($0/mo, up to 1,000 verified photos/mo); Pro ($49/mo, up to 15,000 photos/mo); Growth ($249/mo, up to 100,000 photos/mo); and Enterprise Private Cloud / self-hosted VPC.
- [Security & Threat Model](${SITE_URL}/security): Independently verifiable Ed25519 + public JWKS architecture backed by an open-source AGPL-3.0-only server and MIT SDK, EXIF-stripping defenses, anti-badge-spoofing UX, stolen-item revocation, in-transit delivery locks, salted CSPRNG 6-digit buyer delivery PINs, and marketplace carrier-webhook handovers.

## Developers & Open Web Standards
- [Developer Documentation](${SITE_URL}/developers): Free 2-line \`<sahfee-badge>\` Web Component, free \`@sahfee/sdk\` offline Ed25519 verification, and REST API v1 upload-time stolen-photo blocking.
- [REST API v1 Discovery](${SITE.apiDiscoveryUrl}): Machine-readable REST API v1 contract and endpoint index.
- [Public Ed25519 JWKS](${SITE.jwksUrl}): Public verification keys for offline WebCrypto proof validation with zero vendor lock-in.

## Authoritative Guides & Blog (Clean Markdown)
${blogLines.join("\n")}

## Full Context & Syndication
- [Full Concatenated Context for LLMs](${SITE_URL}/llms-full.txt)
- [XML Sitemap](${SITE_URL}/sitemap.xml)
- [RSS Feed](${SITE_URL}/rss.xml)
- [JSON Feed](${SITE_URL}/feed.json)
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
