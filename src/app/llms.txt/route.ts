import { NextResponse } from "next/server";
import { getAllBlogPosts } from "@/lib/blog";
import { SITE, SITE_URL } from "@/lib/site";

export async function GET() {
  const posts = getAllBlogPosts();

  const blogLines = posts.map(
    (post) =>
      `- [${post.title}](${SITE_URL}/blog/${post.slug}.md): ${post.description}`
  );

  const body = `# ${SITE.brand}

> ${SITE.description}

Sahfee uses standard web cryptography (Ed25519 signatures embedded invisibly in JPEG COM metadata as \`SAHFEE:v1:\`) and 64-bit DCT perceptual hashing (pHash) to stop stolen listing photos and deposit scams automatically at upload—with zero blockchain, zero NFTs, and zero fakeable badges or watermarks stamped on photos. Instead of relying on spoofable visual stickers, Sahfee blocks stolen copies before publication and lets buyers verify any photo directly in one tap.

## Core Product & Live Verification
- [Sahfee Home](${SITE_URL}/): Overview, visual product showcase, and comparison matrix.
- [Interactive Marketplace Demo](${SITE.marketplaceDemoUrl}): Fictional high-value P2P electronics marketplace (Kova) demonstrating automatic upload-time pHash stolen-photo blocking, zero badges on photos, one-tap offline Ed25519 verification, and single-use QR ownership transfer.
- [Live Verification App](${SITE.liveDemoUrl}): Working mobile-first PWA for capturing live Ed25519-signed proofs.
- [Verify a Screenshot or Photo](${SITE.liveVerifyUrl}): Paste or upload any marketplace listing photo to check embedded Ed25519 signatures and 64-bit DCT pHash matches.
- [Public Ed25519 JWKS](${SITE.jwksUrl}): Public verification keys for offline WebCrypto proof validation.

## Enterprise & Licensing
- [Enterprise Marketplace Solutions](${SITE_URL}/enterprise): Managed Cloud pHash clusters, Private VPC / On-Premise deployments, automated moderation webhooks, and ROI calculator.
- [Pricing & Dual Licensing](${SITE_URL}/pricing): Free self-hosted AGPL-3.0 core, MIT-licensed embeddable SDK/widget, Managed Cloud ($249/mo+), and Enterprise commercial licensing.
- [Security & Threat Model](${SITE_URL}/security): Ed25519 architecture, EXIF-stripping defenses, anti-badge-spoofing UX, stolen-item revocation, in-transit delivery locks, salted CSPRNG 6-digit buyer delivery PINs, and marketplace carrier-webhook handovers.

## Developers & Open Source
- [Developer Documentation](${SITE_URL}/developers): 2-line \`<sahfee-badge>\` Web Component, \`@sahfee/sdk\` offline verification, REST API v1 endpoints, and 30-second Docker self-hosting.
- [Open-Source GitHub Repository](${SITE.githubUrl}): Server application (AGPL-3.0-only) and embeddable packages (MIT).
- [OpenAPI 3.1 Specification](${SITE.openApiUrl}): Complete REST API v1 contract.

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
