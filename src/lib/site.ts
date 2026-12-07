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
    "Sahfee stops online marketplace photo scams without fakeable badges or watermarks. Stolen photos are blocked automatically at upload, and buyers verify any photo live in one tap.",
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
    name: "Starter",
    badge: "Self-Hosted",
    price: "$0",
    period: "forever",
    description:
      "Run Sahfee on your own servers for free—ideal for testing, prototypes, and small communities.",
    ctaLabel: "View on GitHub",
    ctaHref: SITE.githubUrl,
    features: [
      "Live seller photo capture & invisible photo receipts",
      "Automatic stolen-photo & cropped screenshot detection",
      "In-person QR, courier 6-digit PIN & auto-delivery handovers",
      "Free embeddable tap-to-verify check for any website",
      "Quick Docker setup with zero external API keys needed",
      "Community support on GitHub",
    ],
  },
  {
    id: "growth-cloud",
    name: "Cloud",
    badge: "Most Popular",
    price: "$249",
    period: "/ month + usage",
    description:
      "We run everything for you. Fast, reliable stolen-photo protection built for growing marketplaces and classifieds.",
    ctaLabel: "Start a 30-Day Pilot",
    ctaHref: "/enterprise?plan=managed-cloud#pilot-form",
    highlighted: true,
    features: [
      "Up to 100,000 verified listing photos / month included",
      "Instant stolen-photo matching across your entire site",
      "Automatic alerts when someone reposts a stolen photo",
      "Custom-branded verification flow matching your domain",
      "Zero server maintenance—global hosting & uptime managed",
      "Direct email & Slack support (99.9% uptime SLA)",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Custom Scale",
    price: "Custom",
    period: "annual plan",
    description:
      "Dedicated setup inside your own private cloud, custom fraud workflows, and full commercial support for large platforms.",
    ctaLabel: "Talk to Sales",
    ctaHref: "/enterprise?plan=enterprise-vpc#pilot-form",
    features: [
      "Dedicated commercial license for private customization",
      "Run privately inside your own AWS, Google Cloud, or Azure",
      "Unlimited photo scanning & dedicated Trust & Safety tools",
      "Custom moderation rules & insurance claim integrations",
      "Security review & compliance documentation included",
      "Dedicated solutions engineer & 99.95% uptime SLA",
    ],
  },
];

export const HOME_FAQS = [
  {
    question: "What is Sahfee and how does it stop marketplace photo scams?",
    answer:
      "Sahfee proves that a seller actually has the item in front of them. When a seller takes a live photo, Sahfee tucks an invisible, tamper-proof digital receipt inside the photo and saves a visual fingerprint. Even if a scammer screenshots and crops that photo to post a fake listing, Sahfee recognizes it in milliseconds and blocks or flags the scam.",
  },
  {
    question: "Do buyers or sellers need an app, crypto wallet, or NFTs?",
    answer:
      "No. Sahfee uses zero blockchain, zero NFTs, and zero crypto wallets—and buyers never have to download an app. Everything works instantly inside Safari or Chrome on any phone or computer using standard web security.",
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
      "Your team can add automatic upload-time stolen-photo blocking and a one-tap live photo verification check in an afternoon using our REST API, MIT-licensed SDK, and embeddable verification component.",
  },
  {
    question: "Does Sahfee keep a database of private photos from every marketplace?",
    answer:
      "Marketplaces choose how they run Sahfee. On Starter (self-hosted) or Enterprise Private Cloud, everything stays strictly on your own servers. On Sahfee Cloud's shared anti-scam network, cross-marketplace matching only needs tiny 8-byte visual fingerprints—which are one-way like a thumbprint and can never be turned back into a photo, while stopping a scammer who steals a picture on Site A from reposting it on Site B.",
  },
  {
    question: "What happens if hackers target Sahfee's own servers or Sahfee goes offline?",
    answer:
      "Existing verified photos keep verifying offline in milliseconds using cached public keys even during an outage. Sahfee stores zero passwords, credit cards, or personal IDs; owner secrets and 6-digit delivery PINs are stored only as one-way salted hashes; private signing keys stay locked in cloud KMS vaults with rotation; and live capture checks, API keys, and rate limits prevent bots from poisoning the index.",
  },
  {
    question: "How is Sahfee priced?",
    answer:
      "Starter is free to self-host from GitHub so any team can test Sahfee right away. Growing marketplaces choose our Cloud plan starting at $249/month so we handle all hosting, speed, and uptime—and large platforms choose Enterprise for private cloud deployments, custom fraud rules, and dedicated SLAs.",
  },
] as const;
