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
    "Sahfee stops online marketplace photo scams. Sellers snap a 5-second live photo, stolen screenshots get blocked automatically, and buyers verify items with zero watermarks or crypto.",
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
    name: "Self-Hosted (Free)",
    badge: "Open Source",
    price: "$0",
    period: "forever",
    description:
      "Download and run Sahfee on your own servers for free—great for developers, testing, and small communities.",
    ctaLabel: "Get Free on GitHub",
    ctaHref: SITE.githubUrl,
    features: [
      "Live seller photo capture & tamper-proof photo receipts",
      "Automatic stolen-photo & cropped screenshot detection",
      "One-time QR code ownership handovers at pickup",
      "Free embeddable Verified Badge for any website",
      "Quick Docker setup with zero external API keys needed",
      "Community support on GitHub",
    ],
  },
  {
    id: "growth-cloud",
    name: "Managed Cloud",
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
      "Custom-branded badges matching your site's look & domain",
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
      "Dedicated setup inside your own private cloud, custom fraud workflows, and a commercial license for large platforms.",
    ctaLabel: "Talk to Enterprise Sales",
    ctaHref: "/enterprise?plan=enterprise-vpc#pilot-form",
    features: [
      "Full commercial license (no open-source sharing required)",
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
    question: "Do sellers have to ruin their listing photos with ugly watermarks?",
    answer:
      "No. Listing photos stay 100% clean so buyers can inspect every detail. Sahfee hides its tamper-proof receipt invisibly inside the image file, and your marketplace simply displays a clean green Verified badge right next to the listing.",
  },
  {
    question: "How fast can my marketplace add Sahfee?",
    answer:
      "Your team can display live Sahfee Verified badges on listing pages in under 5 minutes by pasting two lines of HTML. Connecting automatic stolen-photo checks when sellers upload photos takes less than an afternoon.",
  },
  {
    question: "How is Sahfee priced and licensed?",
    answer:
      "You can self-host the open-source server for free (AGPL-3.0) and embed our free MIT-licensed badge and SDK into any commercial site. Growing marketplaces choose our Managed Cloud plan starting at $249/month so we handle all hosting and scaling, while large platforms can choose an Enterprise private-cloud plan with a commercial license.",
  },
] as const;
