import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PRICING_TIERS, SITE_URL } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Pricing & Dual Open-Source Licensing",
  description:
    "Transparent pricing for Sahfee: free AGPL-3.0 self-hosted server, MIT-licensed embeddable SDK/widget, Managed Cloud API, and Enterprise Private VPC.",
  alternates: { canonical: `${SITE_URL}/pricing` },
};

const PRICING_FAQS = [
  {
    question: "Can we embed <sahfee-badge> and @sahfee/sdk in a closed-source app for free?",
    answer:
      "Yes. Both @sahfee/widget (<sahfee-badge>), @sahfee/sdk, embed.js, and our OpenAPI specifications are licensed under the permissive MIT License. You can embed them freely in any proprietary commercial marketplace.",
  },
  {
    question: "When do we need a Commercial Enterprise License?",
    answer:
      "If you modify the Sahfee server core (AGPL-3.0-only) and run it as a private hosted service without publishing your server modifications, or if your procurement team requires an AGPL exemption, SLA, and Private VPC support, choose our Enterprise tier.",
  },
  {
    question: "What counts as a verified proof on Managed Cloud?",
    answer:
      "One newly captured and Ed25519-signed listing photo proof (including its 64-bit pHash indexing and clean image hosting). Offline Ed25519 verifications by buyers or marketplaces are unlimited and free.",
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
            Pricing &amp; Licensing
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Open-source adoption. Enterprise-grade scale.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300 sm:text-lg">
            Self-host Sahfee forever for free, or let our team operate a
            high-throughput perceptual hash cluster and SLA-backed API for your
            marketplace.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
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
            Licensing &amp; Billing FAQ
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
