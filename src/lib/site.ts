export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(
  /\/$/,
  ""
);

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://webthurwa.github.io/sahfee-web"
).replace(/\/$/, "");

export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://webthurwa.github.io/sahfee"
).replace(/\/$/, "");

export const DEMO_URL = (
  process.env.NEXT_PUBLIC_DEMO_URL ||
  "https://webthurwa.github.io/sahfee-marketplace-demo"
).replace(/\/$/, "");

export const GITHUB_URL = "https://github.com/webthurwa/sahfee";

export const SITE = {
  brand: "Sahfee",
  domain: "webthurwa.github.io/sahfee-web",
  tagline: "Stop Marketplace Photo Scams in 5 Seconds",
  description:
    "Open-source photo authenticity and stolen-image detection for peer-to-peer marketplaces—zero watermarks, zero accounts, and zero photo storage.",
  githubUrl: GITHUB_URL,
  issuesUrl: `${GITHUB_URL}/issues`,
  securityUrl: `${GITHUB_URL}/security/advisories`,
  apiDiscoveryUrl: `${APP_URL}/openapi.yaml`,
  liveDemoUrl: APP_URL,
  liveCaptureUrl: `${GITHUB_URL}#30-second-quickstart-zero-config`,
  marketplaceDemoUrl: DEMO_URL,
  liveVerifyUrl: APP_URL,
  jwksUrl: `${GITHUB_URL}#2-offline-cryptographic-verification-sahfeesdk--mit`,
  embedScriptUrl: `${APP_URL}/embed.js`,
  sameAs: [GITHUB_URL] as string[],
} as const;

export const NAV_LINKS = [
  { href: "/enterprise", label: "Deploy" },
  { href: "/developers", label: "Developers" },
  { href: "/pricing", label: "Licensing" },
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
    id: "sdk-widget",
    name: "SDK & Widget",
    badge: "MIT License",
    price: "$0",
    period: "forever",
    description:
      "Embeddable tap-to-verify widget, offline Ed25519 SDK, and OpenAPI 3.1 specification—permissive MIT license for any site.",
    ctaLabel: "Read Developer Docs",
    ctaHref: "/developers",
    features: [
      "Permissive MIT license for open-source and commercial marketplaces",
      "Embeddable <sahfee-badge> Web Component rendered outside photos",
      "Zero-dependency @sahfee/sdk offline WebCrypto Ed25519 verifier",
      "OpenAPI 3.1 protocol specification & browser offline verifier",
      "Zero external accounts, tracking, or vendor lock-in",
      "Hosted statically on GitHub Pages with source on GitHub",
    ],
  },
  {
    id: "self-hosted",
    name: "Self-Hosted Server",
    badge: "AGPL-3.0-only",
    price: "$0",
    period: "open source",
    description:
      "Full live anchor capture, 64-bit pHash stolen-photo blocking, transfers, and Live Challenges via Docker or Node.js.",
    ctaLabel: "Deploy via GitHub",
    ctaHref: `${GITHUB_URL}#30-second-quickstart-zero-config`,
    highlighted: true,
    features: [
      "1-command Docker run from ghcr.io/webthurwa/sahfee:latest",
      "Zero-config local disk & Pigeonhole pHash index out of the box",
      "Optional Firebase Firestore + Cloud Storage adapter included",
      "Browser Live Anchor capture + cross-device QR handoffs (/session/[id])",
      "In-person QR & courier 6-digit PIN handovers with 5-attempt lockout",
      "Hash-only zero photo storage & cascading right-to-erasure by default",
    ],
  },
  {
    id: "mobile-apps",
    name: "Android & iOS",
    badge: "Open Source",
    price: "$0",
    period: "GitHub Releases",
    description:
      "Hardware-isolated native mobile capture & OS Share Sheet apps that connect to any self-hosted Sahfee server URL.",
    ctaLabel: "View Android Releases",
    ctaHref: "https://github.com/webthurwa/sahfee-android/releases",
    features: [
      "Point directly at your own or community Sahfee server URL",
      "OS Share Sheet: Protect with Sahfee & Check with Sahfee",
      "Gallery multi-select (up to 8 photos) + 1 live anchor shot",
      "Keystore / Keychain HKDF-SHA256 vault & SHF1 Recovery Cards",
      "Offline Ed25519 signature verification directly on device",
      "Signed Android APKs published via GitHub Releases",
    ],
  },
  {
    id: "enterprise",
    name: "Commercial / VPC",
    badge: "Optional License",
    price: "Custom",
    period: "via GitHub",
    description:
      "For private-network deployments that prefer a commercial license without AGPL-3.0 network copyleft obligations.",
    ctaLabel: "Open Inquiry on GitHub",
    ctaHref: "/enterprise#pilot-form",
    features: [
      "Commercial license option for closed-source private forks",
      "100% isolated private fingerprint index inside your own VPC",
      "Pluggable ProofStorageAdapter for PostgreSQL, SQLite, or S3/R2",
      "Custom moderation rules, escrow & carrier webhook integrations",
      "Architecture & threat-model guidance",
      "Direct maintainer coordination via GitHub",
    ],
  },
];

export const ALWAYS_FREE_ITEMS = [
  "Embeddable <sahfee-badge> tap-to-verify widget & @sahfee/sdk (MIT License)",
  "Browser offline Ed25519 JPEG verifier on GitHub Pages (webthurwa.github.io/sahfee)",
  "Self-hostable Sahfee server & multi-arch Docker image on GHCR (AGPL-3.0-only)",
  "Open-source Android & iOS companion apps with configurable server URLs",
] as const;

export const HOME_FAQS = [
  {
    question: "What is Sahfee and how does it stop marketplace photo scams?",
    answer:
      "Sahfee proves that a seller actually has the item in front of them—without ever storing their photos. A seller captures 1 live anchor shot in their browser (or natively in the Sahfee Android or iOS apps) to anchor up to 8 gallery photos. Sahfee tucks an invisible, tamper-proof Ed25519 receipt inside the photo, saves only a one-way visual fingerprint, and discards the image immediately. Even if a scammer screenshots and crops that photo, Sahfee recognizes it in milliseconds and blocks or flags the scam.",
  },
  {
    question: "Do buyers or sellers need an app, crypto wallet, or NFTs?",
    answer:
      "No crypto wallets, no NFTs, and no mandatory app download. Both buyers and sellers can verify or capture live-anchored proofs inside Safari or Chrome on any phone or computer against a self-hosted Sahfee instance, and anyone can verify embedded Ed25519 JPEG receipts offline on GitHub Pages. Native Android and iOS apps add OS Share Sheet integration and hardware-isolated mobile capture.",
  },
  {
    question: "How does Web Live Anchor capture compare to the native Sahfee Android & iOS apps?",
    answer:
      "Web Live Anchor capture works immediately in any mobile or desktop browser with passive liveness, motion analysis, and Moiré screen-glare checks so anyone can capture and verify with zero install. For maximum assurance against desktop virtual webcams/OBS, the open-source Android and iOS apps isolate capture inside the phone's hardware camera pipeline and integrate directly with the OS Share Sheet.",
  },
  {
    question: "What if a seller uploads photos from a laptop or doesn't have the mobile app yet?",
    answer:
      "Sahfee handles desktop and mobile sellers seamlessly in three ways: (1) photos already protected by Sahfee are recognized automatically when uploaded from a computer, (2) for unverified desktop uploads, sellers can snap 1 live anchor shot directly with their browser camera or scan a 5-second QR code with any iPhone or Android camera to verify in their mobile browser—updating the desktop page automatically without re-uploading, and (3) even standard unverified uploads are still screened automatically at upload to block stolen screenshots.",
  },
  {
    question: "What happens when Facebook Marketplace or WhatsApp strips photo info?",
    answer:
      "Sites like Facebook Marketplace, Craigslist, and WhatsApp erase hidden file info (EXIF/COM) when photos are uploaded. Sahfee beats this with visual fingerprinting (64-bit DCT perceptual hashing): even if a scammer takes a screenshot, crops the edges, and compresses the image, a Sahfee server still recognizes the picture and flags the impostor.",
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
    question: "How fast can my marketplace deploy and integrate Sahfee?",
    answer:
      "You can spin up your own sovereign Sahfee server in 30 seconds via Docker (ghcr.io/webthurwa/sahfee:latest) and wire upload-time stolen-photo blocking plus the MIT-licensed <sahfee-badge> widget and @sahfee/sdk offline verifier in an afternoon.",
  },
  {
    question: "Is Sahfee open source, and how is it licensed?",
    answer:
      "Yes—Sahfee is 100% open source on GitHub (github.com/webthurwa/sahfee) under a dual-layer license. The embeddable <sahfee-badge> widget, @sahfee/sdk offline Ed25519 verifier, and OpenAPI 3.1 specification are MIT-licensed so any open-source or commercial marketplace can integrate them freely. The self-hostable Sahfee server application is licensed under GNU AGPL-3.0-only, with optional commercial licensing available via GitHub for private closed-source forks.",
  },
  {
    question: "Does Sahfee store my photos or keep a photo database?",
    answer:
      "No—Sahfee defaults to hash-only mode across all clients and never stores raw listing photos by design. Live verification and gallery checks happen in memory, after which Sahfee saves only tiny 8-byte visual fingerprints and immediately discards the raw images. Fingerprints are one-way and can never be turned back into a photo, while still stopping scammers who repost stolen pictures.",
  },
  {
    question: "What happens if a Sahfee server goes offline?",
    answer:
      "Existing verified photos keep verifying offline in milliseconds using cached Ed25519 public keys (RFC 7517 JWKS) and standard browser WebCrypto—even during an outage or after a server retires. High-entropy owner secrets (HKDF-SHA256) and per-token salted 6-digit delivery PINs are stored only as one-way SHA-256 hashes verified in constant time.",
  },
  {
    question: "How much does it cost to run Sahfee?",
    answer:
      "Sahfee is completely free and open source. You can run the browser offline verifier and static docs for $0 on GitHub Pages, pull the pre-built multi-arch Docker image from GitHub Container Registry, and self-host the verification server on your own hardware or cloud provider with zero SaaS fees.",
  },
] as const;
