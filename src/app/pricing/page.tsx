import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ALWAYS_FREE_ITEMS, PRICING_TIERS, SITE_URL } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Pricing — Free Widget, Cloud Plans & Enterprise Private Cloud",
  description:
    "Simple, transparent pricing for Sahfee: free commercial verification widget & offline SDK, Free Cloud tier (1,000 photos/mo), Pro ($49/mo), Growth ($249/mo), and Enterprise Private Cloud.",
  alternates: { canonical: `${SITE_URL}/pricing` },
};

const PRICING_FAQS = [
  {
    question: "Can we embed Sahfee's verification widget and SDK in a commercial site for free?",
    answer:
      "Yes. Our tap-to-verify <sahfee-badge> widget, live buyer verification checks, and offline Ed25519 verification SDK (@sahfee/sdk) are completely free for commercial marketplaces with zero per-check fees.",
  },
  {
    question: "How do Free, Pro ($49/mo), and Growth ($249/mo) compare?",
    answer:
      "Free ($0/forever) gives you 1,000 verified listing photos/month on Sahfee Cloud so you can integrate and launch with zero servers. Pro ($49/mo) scales to 15,000 verified photos/month with real-time stolen-photo webhooks and custom branding. Growth ($249/mo) includes 100,000 verified photos/month, custom verification domains, carrier/escrow handover webhooks, Slack support, and a 99.9% uptime SLA.",
  },
  {
    question: "Can we self-host Sahfee inside our own AWS, Google Cloud, or Azure VPC?",
    answer:
      "Yes. Self-hosted and Private VPC deployments are included in our Enterprise tier so high-volume and regulated platforms keep 100% of in-memory photo verification and visual fingerprints strictly inside their own cloud account—with zero raw photo storage.",
  },
  {
    question: "What counts toward our monthly verified photo limit?",
    answer:
      "Each newly verified seller listing photo counts once (including upload-time stolen-photo scanning and fingerprint indexing, with zero raw photo storage). Live buyer verification checks, widget loads, and offline JWKS verifications are always unlimited and completely free.",
  },
];

export default function PricingPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", item: SITE_URL },
    { name: "Pricing", item: `${SITE_URL}/pricing` },
  ]);
  const faqJsonLd = buildFaqJsonLd(PRICING_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-grid-radial border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Pricing
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Start free. Scale effortlessly as your marketplace grows.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300 sm:text-lg">
            Our verification widget, buyer checks, and offline SDK are free
            forever. Start with 1,000 free verified photos/month on Sahfee
            Cloud, or scale to Pro, Growth, and Enterprise Private Cloud.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 rounded-3xl border border-emerald-500/30 bg-emerald-500/[0.06] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Always Free Forever &mdash; For Every Marketplace &amp; Buyer
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-zinc-200 sm:grid-cols-2">
              {ALWAYS_FREE_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl border p-7 ${
                  tier.highlighted
                    ? "border-emerald-500/50 bg-emerald-500/[0.06]"
                    : "border-white/10 bg-[#0c0c12]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xl font-bold text-white">{tier.name}</h2>
                    {tier.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          tier.highlighted
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-white/10 text-zinc-300"
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-white">
                      {tier.price}
                    </span>
                    <span className="text-xs text-zinc-400">{tier.period}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {tier.description}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  {tier.ctaHref.startsWith("http") ? (
                    <a
                      href={tier.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={tier.ctaHref}
                      className={`flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold ${
                        tier.highlighted
                          ? "bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
                          : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {PRICING_FAQS.map((faq) => (
              <details
                key={faq.question}
                name="sahfee-pricing-faq"
                className="group rounded-2xl border border-white/10 bg-[#0c0c12] px-5 py-4"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white">
                  <span>{faq.question}</span>
                  <span className="font-mono text-emerald-400 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-white/8 pt-3 text-sm leading-relaxed text-zinc-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
