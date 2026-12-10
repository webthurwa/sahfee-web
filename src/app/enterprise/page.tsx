import type { Metadata } from "next";
import {
  ArrowUpRight,
  Building2,
  Check,
  Cloud,
  Cpu,
  ShieldCheck,
  Store,
  Webhook,
} from "lucide-react";
import { SITE, SITE_URL } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { FraudRoiCalculator } from "@/components/interactive/FraudRoiCalculator";
import { EnterpriseLeadForm } from "@/components/interactive/EnterpriseLeadForm";

export const metadata: Metadata = {
  title: "Enterprise Marketplace Anti-Fraud & Photo Verification",
  description:
    "Deploy Sahfee across P2P classifieds, authenticated resale platforms, and insurance workflows. Managed Cloud pHash clustering, Enterprise Private Cloud / self-hosted VPC, and 99.95% SLA.",
  alternates: { canonical: `${SITE_URL}/enterprise` },
};

export default async function EnterprisePage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const params = await searchParams;
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", item: SITE_URL },
    { name: "Enterprise", item: `${SITE_URL}/enterprise` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="bg-grid-radial border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Sahfee for Enterprise &amp; Marketplaces
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Stop deposit scams and stolen listing photos at marketplace scale.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Fake listings drive buyers away and bury your support team in
              disputes. Sahfee plugs straight into your listing upload flow to
              confirm real seller photos, block cropped stolen screenshots
              before they ever go live, and give buyers a one-tap live proof
              check instead of fakeable badges.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#pilot-form"
                className="inline-flex min-h-[48px] items-center rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
              >
                Request a 30-Day Pilot
              </a>
              <a
                href={SITE.marketplaceDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Store className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Try Live Marketplace Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DEPLOYMENT MODELS */}
      <section className="border-b border-white/10 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Three simple ways to run Sahfee
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <Cloud className="h-6 w-6 text-emerald-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">
                Managed Cloud (Fastest)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                We host and maintain everything for you. Fast global stolen-photo
                checking, instant upload-blocking alerts, custom-domain live
                verification, and zero server upkeep for your team.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <Building2 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">
                Private Cloud &amp; Self-Hosted VPC
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Keep 100% of in-memory photo verification and visual
                fingerprints inside your own AWS, Google Cloud, or Azure VPC
                with isolated tenant storage and zero raw photo retention.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <ShieldCheck className="h-6 w-6 text-emerald-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">
                Custom Workflows &amp; 99.95% SLA
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Tailor moderation thresholds, escrow webhooks, and insurance
                claim integrations to your marketplace, backed by security
                review documentation and a dedicated solutions engineer.
              </p>
            </div>
          </div>

          {/* Enterprise Capabilities */}
          <div className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-white/10 bg-[#07070b] p-6 sm:grid-cols-2 sm:p-8">
            <div className="flex items-start gap-3">
              <Webhook className="mt-1 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-white">
                  Automatic Stolen-Photo Blocking
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  Stop suspicious listings before they ever go live when an
                  uploaded photo matches a picture owned by another seller or
                  reported stolen.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Cpu className="mt-1 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-white">
                  Fast Checks That Never Slow Down Your Site
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  Verify real seller photos locally in milliseconds with no
                  extra page load lag—even during peak traffic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI CALCULATOR */}
      <section className="border-b border-white/10 bg-[#07070b] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FraudRoiCalculator />
        </div>
      </section>

      {/* PILOT LEAD CAPTURE FORM */}
      <section id="pilot-form" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Start a Pilot
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Talk directly with the Sahfee engineering team
            </h2>
            <p className="mt-2 text-sm text-zinc-300 sm:text-base">
              Tell us about your platform volume and fraud goals—or email{" "}
              <a
                href={`mailto:${SITE.enterpriseEmail}`}
                className="text-emerald-400 underline underline-offset-2"
              >
                {SITE.enterpriseEmail}
              </a>
              .
            </p>
          </div>

          <EnterpriseLeadForm defaultUseCase={params.plan || "managed-cloud"} />

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
            <li className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              1-business-day response
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Live sandbox credentials included
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Free test run on your own sample listing photos
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
