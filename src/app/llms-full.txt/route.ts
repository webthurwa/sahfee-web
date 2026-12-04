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
Live App: ${SITE.liveDemoUrl}
Open-Source Repository: ${SITE.githubUrl}
Enterprise Contact: ${SITE.enterpriseEmail}

## Brand & Product Summary
${SITE.description}

Sahfee guarantees physical possession, authentic ownership, and fraud-free transfer of items sold on peer-to-peer marketplaces (Facebook Marketplace, Craigslist, OfferUp, regional classifieds, and authenticated resale platforms).

Key technical guarantees:
- **Zero Web3/NFTs:** Uses standard Ed25519 cryptography and WebCrypto, published via \`/.well-known/sahfee-keys.json\`.
- **100% Clean Photos:** Invisible proof receipt embedded inside JPEG COM segment (\`SAHFEE:v1:\`); optional corner badge toggle.
- **Perceptual Hash Reverse-Image Armor:** 64-bit DCT pHash indexed with a 4x16-bit Pigeonhole index survives EXIF stripping, WhatsApp/Facebook recompression, and screenshot cropping.
- **Single-Use QR Transfers:** Expiring one-time ownership handoff links (\`/claim/[token]\`) and scannable pickup QR codes.
- **2-Line Marketplace Integration:** MIT-licensed \`<sahfee-badge>\` Web Component and \`@sahfee/sdk\` offline verification library.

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
