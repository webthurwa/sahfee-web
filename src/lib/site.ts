export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sahfee.tech"
).replace(/\/$/, "");

export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://app.sahfee.tech"
).replace(/\/$/, "");

export const DEMO_URL = (
  process.env.NEXT_PUBLIC_DEMO_URL || "https://demo.sahfee.tech"
).replace(/\/$/, "");

export const SITE = {
  brand: "Sahfee",
  domain: "sahfee.tech",
  tagline: "Stop Marketplace Photo Scams in 5 Seconds",
  description:
    "Sahfee is the open-source live photo authenticity, perceptual hash stolen-image detection, and single-use ownership transfer platform for peer-to-peer marketplaces.",
  email: "hello@sahfee.tech",
  enterpriseEmail: "enterprise@sahfee.tech",
  githubUrl: "https://github.com/webthurwa/sahfee",
  openApiUrl: "https://github.com/webthurwa/sahfee/blob/main/docs/openapi.yaml",
  liveDemoUrl: `${APP_URL}`,
  marketplaceDemoUrl: `${DEMO_URL}`,
  liveVerifyUrl: `${SITE_URL}/verify`,
  jwksUrl: `${SITE_URL}/.well-known/sahfee-keys.json`,
  embedScriptUrl: `${SITE_URL}/embed.js`,
  sameAs: ["https://github.com/webthurwa/sahfee"],
} as const;

export const NAV_LINKS = [
  { href: "/enterprise", label: "Enterprise" },
  { href: "/developers", label: "Developers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/security", label: "Security" },
  { href: "/blog", label: "Blog" },
] as const;

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "open-source",
    name: "Open Source",
    badge: "AGPL-3.0 + MIT SDK",
    price: "$0",
    period: "forever self-hosted",
    description:
      "Inspect, run, and self-host the complete Sahfee stack via Docker or Node.js with zero external API keys.",
    ctaLabel: "Deploy From GitHub",
    ctaHref: SITE.githubUrl,
    features: [
      "Full live photo capture & Ed25519 signing server",
      "64-bit DCT perceptual hash (pHash) reverse-image index",
      "Single-use QR & link ownership transfers",
      "MIT-licensed @sahfee/sdk & <sahfee-badge> widget",
      "Zero-config Docker Compose & local storage adapter",
      "Community GitHub support",
    ],
  },
  {
    id: "growth-cloud",
    name: "Managed Cloud",
    badge: "Most Popular",
    price: "$249",
    period: "/ month + usage",
    description:
      "Production-ready hosted verification API and multi-region pHash cluster for growing marketplaces and classifieds.",
    ctaLabel: "Start Cloud Pilot",
    ctaHref: "/enterprise?plan=managed-cloud#pilot-form",
    highlighted: true,
    features: [
      "Up to 100,000 verified proofs / month included",
      "Sub-50ms global perceptual hash lookup cluster",
      "Managed Ed25519 JWKS key rotation & CDN image delivery",
      "Real-time stolen-photo & duplicate-listing webhooks",
      "White-label <sahfee-badge> theming & custom domain",
      "Email & Slack engineering support (99.9% SLA)",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise & VPC",
    badge: "Commercial License",
    price: "Custom",
    period: "annual contract",
    description:
      "Commercial AGPL exemption, private VPC/on-premise deployment, and custom fraud pipeline integration for large platforms.",
    ctaLabel: "Talk to Enterprise Sales",
    ctaHref: "/enterprise?plan=enterprise-vpc#pilot-form",
    features: [
      "Commercial license (AGPL-3.0 copyleft exemption)",
      "Private VPC or on-premise PostgreSQL / S3 / R2 deployment",
      "Unlimited pHash corpus & dedicated Trust & Safety APIs",
      "Custom moderation webhooks & insurance claim workflows",
      "Security architecture review & compliance documentation",
      "Dedicated solutions engineer & 99.95% SLA",
    ],
  },
];

export const HOME_FAQS = [
  {
    question: "What is Sahfee and how does it stop marketplace photo scams?",
    answer:
      "Sahfee is a live photo authenticity and ownership verification platform for peer-to-peer marketplaces. When a seller captures a live photo, Sahfee signs a compact cryptographic proof with Ed25519, embeds it invisibly inside the JPEG metadata, and indexes a 64-bit perceptual hash (pHash). Even if a scammer screenshots or strips metadata from the listing photo, buyers and marketplaces can match it back to the original verified owner in milliseconds.",
  },
  {
    question: "Does Sahfee use blockchain, NFTs, or crypto wallets?",
    answer:
      "No. Sahfee uses zero blockchain, zero NFTs, zero gas fees, and zero crypto wallets. It relies strictly on standard web cryptography (Ed25519 public-key signatures via WebCrypto and standard JWKS endpoints at /.well-known/sahfee-keys.json) so anyone can verify photos offline in under a second on Mobile Safari or Chrome.",
  },
  {
    question: "What happens when Facebook Marketplace or WhatsApp strips EXIF metadata?",
    answer:
      "Platforms like Facebook Marketplace, Craigslist, and WhatsApp recompress uploaded images and strip EXIF/COM metadata. Sahfee solves this with 64-bit DCT perceptual hashing (pHash). Buyers paste or upload any screenshot into Sahfee Verify, and Sahfee matches the visual fingerprint against its Pigeonhole pHash index to detect stolen or reposted photos even after cropping or compression.",
  },
  {
    question: "Do sellers have to ruin their listing photos with ugly watermarks?",
    answer:
      "No. Exported Sahfee photos remain 100% clean by default because the Ed25519 proof receipt is embedded invisibly inside the JPEG COM segment (SAHFEE:v1:). Sellers who want a visual signal can optionally toggle a subtle corner badge, and marketplaces can render the MIT-licensed <sahfee-badge> Web Component next to any listing.",
  },
  {
    question: "How quickly can an enterprise marketplace integrate Sahfee?",
    answer:
      "Marketplaces can add verified listing badges in under 5 minutes with two lines of HTML using the MIT-licensed <sahfee-badge> widget. Full backend ingestion, automated stolen-photo screening, and offline Ed25519 verification take less than an afternoon using @sahfee/sdk and our OpenAPI 3.1 REST API.",
  },
  {
    question: "How is Sahfee licensed for open-source vs. commercial enterprise use?",
    answer:
      "Sahfee uses a dual-layer open-core license. The embeddable SDK (@sahfee/sdk), verification widget (@sahfee/widget), embed.js, and OpenAPI docs are MIT-licensed for unrestricted integration into any proprietary or open-source marketplace. The Sahfee server core is AGPL-3.0-only, with commercial licenses, Managed Cloud, and Private VPC deployments available for enterprise customers.",
  },
] as const;
