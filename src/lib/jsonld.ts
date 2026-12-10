import { SITE, SITE_URL } from "./site";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function buildOrganizationAndWebsiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.brand,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.svg`,
        },
        email: SITE.email,
        ...(SITE.sameAs.length > 0 ? { sameAs: [...SITE.sameAs] } : {}),
        description: SITE.description,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE.brand} — ${SITE.tagline}`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
    ],
  };
}

export function buildSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: SITE.brand,
    applicationCategory: "SecurityApplication",
    applicationSubCategory: "Marketplace Fraud Prevention & Photo Authenticity",
    operatingSystem: "Android (Capture App), Web, iOS Safari, Android Chrome (Verification), REST API, Cloud & Private VPC",
    url: SITE_URL,
    softwareVersion: "1.0.0",
    description: SITE.description,
    publisher: { "@id": `${SITE_URL}/#organization` },
    featureList: [
      "Ed25519 cryptographic live photo signing with invisible JPEG COM metadata (zero badges or watermarks stamped on photos)",
      "Automatic upload-time 64-bit DCT perceptual hash (pHash) stolen-image and cropped-screenshot blocking",
      "Free embeddable tap-to-verify <sahfee-badge> Web Component encouraging active buyer checks instead of fakeable visual stickers",
      "In-transit delivery locking with CSPRNG 6-digit buyer delivery PINs (5-attempt lockout), marketplace carrier-webhook auto-handover, and single-use in-person QR transfers",
      "Offline WebCrypto verification via /.well-known/sahfee-keys.json JWKS and free @sahfee/sdk verification library",
      "Managed Cloud SaaS tiers and Enterprise Private VPC / self-hosted deployment",
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Free — Widget & Cloud Sandbox",
        description:
          "Up to 1,000 verified listing photos/month, free embeddable verification widget, unlimited buyer checks, and offline SDK.",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/pricing`,
      },
      {
        "@type": "Offer",
        name: "Pro Cloud",
        description:
          "Up to 15,000 verified listing photos/month, cross-marketplace anti-scam network, real-time moderation webhooks, and custom branding.",
        price: "49",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/pricing`,
      },
      {
        "@type": "Offer",
        name: "Growth Cloud",
        description:
          "Up to 100,000 verified listing photos/month, custom verification domain, carrier/escrow auto-handover webhooks, and 99.9% uptime SLA.",
        price: "249",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/pricing`,
      },
    ],
  };
}

export function buildFaqJsonLd(faqs: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

export function buildBlogPostingJsonLd(params: {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  category: string;
  tags: string[];
  wordCount: number;
  faqs?: FaqItem[];
}) {
  const url = `${SITE_URL}/blog/${params.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: params.title,
      description: params.description,
      url,
      datePublished: params.publishedAt,
      dateModified: params.updatedAt,
      wordCount: params.wordCount,
      articleSection: params.category,
      keywords: params.tags.join(", "),
      inLanguage: "en-US",
      author: {
        "@type": "Person",
        name: params.author,
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
      image: `${url}/opengraph-image`,
    },
    buildBreadcrumbJsonLd([
      { name: "Home", item: SITE_URL },
      { name: "Blog", item: `${SITE_URL}/blog` },
      { name: params.title, item: url },
    ]),
  ];

  if (params.faqs && params.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: params.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
