import { NextResponse } from "next/server";
import { getAllBlogPosts } from "@/lib/blog";
import { ALWAYS_FREE_ITEMS, HOME_FAQS, PRICING_TIERS, SITE, SITE_URL } from "@/lib/site";

export async function GET() {
  const posts = getAllBlogPosts();

  const alwaysFreeSection = ALWAYS_FREE_ITEMS.map((item) => `- ${item}`).join(
    "\n"
  );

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
REST API Discovery: ${SITE.apiDiscoveryUrl}
Public Ed25519 JWKS: ${SITE.jwksUrl}
Enterprise Contact: ${SITE.enterpriseEmail}

## Brand & Product Summary
${SITE.description}

Sahfee guarantees physical possession, authentic ownership, and fraud-free transfer of items sold on peer-to-peer marketplaces (Facebook Marketplace, Craigslist, OfferUp, regional classifieds, and authenticated resale platforms).

Key technical & UX guarantees:
- **Zero Badges or Watermarks on Photos (Anti-Spoofing UX):** Scammers can Photoshop fake "Verified" badges onto stolen photos. Sahfee keeps every photo 100% clean with an invisible proof receipt inside the JPEG COM segment (\`SAHFEE:v1:\`), blocks stolen uploads automatically before buyers ever see them, and encourages buyers to tap and verify live proof directly.
- **Open Verification Standards, Proprietary Anti-Fraud Engine:** Sahfee's core anti-fraud and perceptual-hash detection engine is proprietary commercial software (preventing scam rings from reverse-engineering heuristics), while every proof is signed with standard Ed25519 cryptography and independently verifiable offline via \`/.well-known/sahfee-keys.json\` and browser WebCrypto—zero Web3, zero NFTs, and zero vendor lock-in.
- **Automatic Perceptual Hash Upload Blocking:** 64-bit DCT pHash indexed with a 4x16-bit Pigeonhole index survives EXIF stripping, WhatsApp/Facebook recompression, and screenshot cropping.
- **In-Person & Third-Party Courier Handovers:** Supports local single-use QR pickup AND shipped/courier deliveries via an \`in_transit\` lock (preventing double-selling while en route), marketplace carrier/escrow delivery webhooks (auto-transfer on delivery), and CSPRNG 6-digit buyer Delivery PINs (stored only as per-token salted SHA-256 hashes, verified in constant time, and locked after 5 failed attempts; cancellable via \`DELETE /api/v1/claims/[token]\` if returned undelivered).
- **Native Mobile Capture + Cross-Device QR Handoff (Zero Browser Spoofing):** Because web browsers can be spoofed with virtual webcams, live proofs are captured exclusively in the native Sahfee Android app (iOS coming soon). For sellers uploading unverified photos on a desktop web marketplace, \`POST /api/v1/sessions\` creates an ephemeral QR handoff so the seller scans with their phone, snaps 1 live anchor shot, and watches the desktop listing flip to Verified automatically—while buyers always verify in any browser with zero app download.
- **Easy Marketplace Integration:** REST API v1 upload gate (\`POST /api/v1/verify\`), Cross-Device QR Handoff (\`POST /api/v1/sessions\`), free commercial \`@sahfee/sdk\` offline verification library, and free embeddable tap-to-verify \`<sahfee-badge>\` Web Component rendered outside photos.

---

## Always Free Forever (All Marketplaces & Buyers)

${alwaysFreeSection}

## Pricing & Plans (Freemium Cloud & Enterprise Private Cloud)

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
