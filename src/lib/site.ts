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
    "Sahfee stops online marketplace photo scams with zero watermarks, zero accounts, and zero photo storage. Stolen photos are blocked automatically at upload, and buyers verify any photo live in one tap.",
  email: "hello@sahfee.tech",
  enterpriseEmail: "enterprise@sahfee.tech",
  apiDiscoveryUrl: `${SITE_URL}/api/v1`,
  liveDemoUrl: `${APP_URL}`,
  liveCaptureUrl: `${SITE_URL}/capture`,
  marketplaceDemoUrl: `${DEMO_URL}`,
  liveVerifyUrl: `${SITE_URL}/verify`,
  jwksUrl: `${SITE_URL}/.well-known/sahfee-keys.json`,
  embedScriptUrl: `${SITE_URL}/embed.js`,
  sameAs: [] as string[],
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
    id: "free",
    name: "Free",
    badge: "Widget & Sandbox",
    price: "$0",
    period: "forever",
    description:
      "Start verifying photos immediately on Sahfee Cloud—ideal for prototypes, developer sandboxes, and small communities.",
    ctaLabel: "Get Started Free",
    ctaHref: "/enterprise?plan=badge-integration#pilot-form",
    features: [
      "Up to 1,000 verified listing photos / month included",
      "Free embeddable tap-to-verify widget (<sahfee-badge>) for commercial use",
      "Unlimited free live buyer verification checks & offline SDK",
      "Instant browser live anchor capture + native Android/iOS capture & invisible Ed25519 receipts",
      "Automatic upload-time stolen-photo & cropped screenshot detection",
      "In-person QR & courier 6-digit PIN handovers",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Emerging Marketplaces",
    price: "$49",
    period: "/ month",
    description:
      "Turnkey stolen-photo protection for growing classifieds, local marketplaces, and boutique resale platforms.",
    ctaLabel: "Start Pro Pilot",
    ctaHref: "/enterprise?plan=managed-cloud#pilot-form",
    features: [
      "Up to 15,000 verified listing photos / month included",
      "Everything in Free, with zero server maintenance",
      "Shared cross-marketplace anti-scam fingerprint network",
      "Real-time webhook alerts when a stolen photo is reposted",
      "Custom-branded verification view & widget theming",
      "Direct email support (99.5% uptime SLA)",
    ],
  },
  {
    id: "growth-cloud",
    name: "Growth",
    badge: "Most Popular",
    price: "$249",
    period: "/ month + usage",
    description:
      "High-throughput anti-fraud protection built for scaling peer-to-peer marketplaces and authenticated resale platforms.",
    ctaLabel: "Start a 30-Day Pilot",
    ctaHref: "/enterprise?plan=managed-cloud#pilot-form",
    highlighted: true,
    features: [
      "Up to 100,000 verified listing photos / month included",
      "Instant cross-marketplace stolen-photo matching in milliseconds",
      "Custom verification domain matching your marketplace brand",
      "Automated carrier & escrow delivery handover webhooks",
      "Global edge hosting & uptime fully managed by Sahfee",
      "Priority email & Slack support (99.9% uptime SLA)",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Private Cloud",
    price: "Custom",
    period: "annual plan",
    description:
      "Dedicated self-hosted deployment inside your own private cloud, isolated fingerprint indexes, and custom fraud workflows.",
    ctaLabel: "Talk to Sales",
    ctaHref: "/enterprise?plan=enterprise-vpc#pilot-form",
    features: [
      "Private VPC / self-hosted deployment in AWS, Google Cloud, or Azure",
      "100% isolated private fingerprint index—photos never leave your cloud",
      "Unlimited photo scanning & PostgreSQL/pgvector + S3/R2 adapters",
      "Custom moderation rules, escrow & insurance claim integrations",
      "Security architecture review, DPA & compliance documentation",
      "Dedicated solutions engineer & 99.95% uptime SLA",
    ],
  },
];

export const ALWAYS_FREE_ITEMS = [
  "Embeddable <sahfee-badge> tap-to-verify widget (free for commercial sites)",
  "Unlimited live buyer verification checks in any browser (sahfee.tech/verify)",
  "Offline Ed25519 verification via public JWKS & @sahfee/sdk",
  "Instant Web Live Anchor capture today + free native Android app (completing Google Play 14-day closed testing) & iOS",
] as const;

export const HOME_FAQS = [
  {
    question: "What is Sahfee and how does it stop marketplace photo scams?",
    answer:
      "Sahfee proves that a seller actually has the item in front of them—without ever storing their photos. A seller captures 1 live anchor shot right in their browser (or natively in the Sahfee Android app, currently completing Google Play's mandatory 14-day closed testing review) to anchor up to 8 gallery photos. Sahfee tucks an invisible, tamper-proof Ed25519 receipt inside the photo, saves only a one-way visual fingerprint, and discards the image immediately. Even if a scammer screenshots and crops that photo, Sahfee recognizes it in milliseconds and blocks or flags the scam.",
  },
  {
    question: "Do buyers or sellers need an app, crypto wallet, or NFTs?",
    answer:
      "No crypto wallets, no NFTs, and no app download required. Both buyers and sellers can verify or capture live-anchored proofs right now inside Safari or Chrome on any phone or computer. Our native Android app (currently in Google Play's 14-day closed testing window) and iOS app add OS Share Sheet integration and hardware-isolated mobile capture.",
  },
  {
    question: "How does Web Live Anchor capture compare to the native Sahfee Android & iOS apps?",
    answer:
      "Web Live Anchor capture works immediately in any mobile or desktop browser with passive liveness, motion analysis, and Moiré screen-glare checks so anyone can test and use Sahfee with zero install while our native Android app completes Google Play's mandatory 14-day closed testing review. For maximum assurance against desktop virtual webcams/OBS, the native Android and iOS apps isolate capture inside the phone's hardware camera pipeline and integrate directly with the OS Share Sheet.",
  },
  {
    question: "What if a seller uploads photos from a laptop or doesn't have the mobile app yet?",
    answer:
      "Sahfee handles desktop and mobile sellers seamlessly in three ways: (1) photos already protected by Sahfee are recognized automatically when uploaded from a computer, (2) for unverified desktop uploads, sellers can snap 1 live anchor shot directly with their browser camera or scan a 5-second QR code with any iPhone or Android camera to verify in their mobile browser—updating the desktop page automatically without re-uploading, and (3) even standard unverified uploads are still screened automatically at upload to block stolen screenshots.",
  },
  {
    question: "What happens when Facebook Marketplace or WhatsApp strips photo info?",
    answer:
      "Sites like Facebook Marketplace, Craigslist, and WhatsApp erase hidden file info (EXIF) when photos are uploaded. Sahfee beats this with visual fingerprinting (perceptual hashing): even if a scammer takes a screenshot, crops the edges, and compresses the image, Sahfee still recognizes the picture and flags the impostor.",
  },
  {
    question: "Why doesn't Sahfee put a green badge or watermark on listing photos?",
    answer:
      "Any visual badge or watermark on a photo can be Photoshopped onto a stolen picture—training careless buyers to trust fake stickers. Sahfee keeps every photo 100% clean, hides a tamper-proof digital receipt inside the image file, blocks stolen copies automatically at upload on integrated sites, and lets buyers verify any photo live in one tap.",
  },
  {
    question: "How does handover work if a courier or shipping company delivers the item?",
    answer:
      "When an item ships or goes out with a courier, Sahfee locks the photo proof to In Transit so nobody can double-sell it while on the road. Ownership completes automatically when the marketplace's shipping carrier confirms delivery, or when the buyer inspects the package and shares a private, single-use 6-digit Delivery PIN (hashed server-side and locked after 5 wrong guesses) with the courier. If the package is returned undelivered, the seller cleanly cancels and unlocks it.",
  },
  {
    question: "How fast can my marketplace add Sahfee?",
    answer:
      "Your team can add automatic upload-time stolen-photo blocking and our free tap-to-verify listing widget in an afternoon using Sahfee's REST API v1, free offline verification SDK (@sahfee/sdk), and zero-dependency Web Component—with zero servers to provision.",
  },
  {
    question: "Is Sahfee open source, and can we still verify proofs independently?",
    answer:
      "Sahfee's core anti-fraud engine is proprietary commercial software—preventing organized scam rings from reverse-engineering detection heuristics—while our verification layer runs on open web standards (Ed25519, RFC 7517 public JWKS at /.well-known/sahfee-keys.json, and standard browser WebCrypto). Our embeddable widget, buyer verification flow, and offline verification SDK are completely free for commercial use, so any marketplace or buyer can independently validate proofs offline with zero vendor lock-in.",
  },
  {
    question: "Does Sahfee store my photos or keep a photo database?",
    answer:
      "No—Sahfee never stores your photos by design. Live verification and gallery checks happen in memory, after which Sahfee saves only tiny 8-byte visual fingerprints and immediately discards the raw images. Fingerprints are one-way like a thumbprint and can never be turned back into a photo, while still stopping scammers who repost stolen pictures across marketplaces. On Enterprise Private Cloud (self-hosted VPC), even those fingerprints stay 100% inside your own AWS, Google Cloud, or Azure account.",
  },
  {
    question: "What happens if hackers target Sahfee's own servers or Sahfee goes offline?",
    answer:
      "Existing verified photos keep verifying offline in milliseconds using cached public keys even during an outage. Sahfee stores zero raw listing photos, zero passwords, zero credit cards, and zero personal IDs; high-entropy owner secrets (HKDF-SHA256) and per-token salted 6-digit delivery PINs are stored only as one-way SHA-256 hashes verified in constant time; private signing keys stay isolated in cloud secret vaults (Secret Manager / KMS) with key rotation; and passive liveness checks, hardware-isolated native mobile apps (Android & iOS), and 3-minute Live Challenges prevent bots from poisoning the index.",
  },
  {
    question: "How is Sahfee priced?",
    answer:
      "Sahfee's tap-to-verify widget, buyer verification checks, and offline SDK are free forever. Our Free Cloud tier includes up to 1,000 verified listing photos/month at $0. Emerging marketplaces upgrade to Pro at $49/month (15,000 photos), scaling marketplaces choose Growth at $249/month (100,000 photos + custom domain & SLA), and large platforms choose Enterprise for Private Cloud / self-hosted VPC deployments and custom fraud workflows.",
  },
] as const;
