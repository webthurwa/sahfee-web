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
        sameAs: [...SITE.sameAs],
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
    operatingSystem: "Web, iOS Safari, Android Chrome, Docker, Node.js",
    url: SITE_URL,
    downloadUrl: SITE.githubUrl,
    softwareVersion: "0.1.0",
    license: "https://www.gnu.org/licenses/agpl-3.0.en.html",
    description: SITE.description,
    publisher: { "@id": `${SITE_URL}/#organization` },
    featureList: [
      "Ed25519 cryptographic live photo signing with invisible JPEG COM metadata (zero badges or watermarks stamped on photos)",
      "Automatic upload-time 64-bit DCT perceptual hash (pHash) stolen-image and cropped-screenshot blocking",
      "One-tap live photo verification encouraging active buyer checks instead of fakeable visual stickers",
      "In-transit delivery locking with CSPRNG 6-digit buyer delivery PINs (5-attempt lockout), marketplace carrier-webhook auto-handover, and single-use in-person QR transfers",
      "Offline WebCrypto verification via /.well-known/sahfee-keys.json JWKS and MIT-licensed @sahfee/sdk",
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Open Source Self-Hosted",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: "Managed Cloud",
        price: "249",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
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
