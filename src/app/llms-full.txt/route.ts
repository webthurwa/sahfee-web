import { NextResponse } from "next/server";
import { getAllBlogPosts } from "@/lib/blog";
import { HOME_FAQS, PRICING_TIERS, SITE, SITE_URL } from "@/lib/site";

export async function GET() {
  const posts = getAllBlogPosts();

  const pricingSection = PRICING_TIERS.map(
    (tier) =>
      `### ${tier.name} (${tier.price} ${tier.period})\n${tier.description}\n${tier.features
        .map((f) => `- ${f}`)
        .join("\n")}`
  ).join("\n\n");

  const faqSection = HOME_FAQS.map(
    (faq) => `### ${faq.question}\n${faq.answer}`
  ).join("\n\n");

  const articlesSection = posts
    .map(
      (post) =>
        `## Article: ${post.title}\nURL: ${SITE_URL}/blog/${post.slug}\nPublished: ${post.publishedAt} | Updated: ${post.updatedAt} | Category: ${post.category}\n\n> Summary: ${post.directAnswer}\n\n${post.content.trim()}`
    )
    .join("\n\n---\n\n");

  const body = `# ${SITE.brand} — Full Knowledge Corpus (llms-full.txt)

Canonical Site: ${SITE_URL}
Interactive Marketplace Demo: ${SITE.marketplaceDemoUrl}
Live App: ${SITE.liveDemoUrl}
Open-Source Repository: ${SITE.githubUrl}
Enterprise Contact: ${SITE.enterpriseEmail}

## Brand & Product Summary
${SITE.description}

Sahfee guarantees physical possession, authentic ownership, and fraud-free transfer of items sold on peer-to-peer marketplaces (Facebook Marketplace, Craigslist, OfferUp, regional classifieds, and authenticated resale platforms).

Key technical & UX guarantees:
- **Zero Badges or Watermarks on Photos (Anti-Spoofing UX):** Scammers can Photoshop fake "Verified" badges onto stolen photos. Sahfee keeps every photo 100% clean with an invisible proof receipt inside the JPEG COM segment (\`SAHFEE:v1:\`), blocks stolen uploads automatically before buyers ever see them, and encourages buyers to tap and verify live proof directly.
- **Zero Web3/NFTs:** Uses standard Ed25519 cryptography and WebCrypto, published via \`/.well-known/sahfee-keys.json\`.
- **Automatic Perceptual Hash Upload Blocking:** 64-bit DCT pHash indexed with a 4x16-bit Pigeonhole index survives EXIF stripping, WhatsApp/Facebook recompression, and screenshot cropping.
- **In-Person & Third-Party Courier Handovers:** Supports local single-use QR pickup AND shipped/courier deliveries via an \`in_transit\` lock (preventing double-selling while en route), marketplace carrier/escrow delivery webhooks (auto-transfer on delivery), and CSPRNG 6-digit buyer Delivery PINs (stored only as per-token salted SHA-256 hashes, verified in constant time, and locked after 5 failed attempts; cancellable via \`DELETE /api/v1/claims/[token]\` if returned undelivered).
- **Easy Marketplace Integration:** REST API v1 upload gate (\`POST /api/v1/verify\`), MIT-licensed \`@sahfee/sdk\` offline verification library, and optional tap-to-verify \`<sahfee-badge>\` Web Component rendered outside photos.

---

## Pricing & Commercial Licensing

${pricingSection}

---

## Frequently Asked Questions

${faqSection}

---

# Published Engineering & Anti-Fraud Articles

${articlesSection}
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
