import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, Store } from "lucide-react";
import { SITE, SITE_URL } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "About Sahfee — Our Mission & Open-Standards Philosophy",
  description:
    "Why we built Sahfee to restore clean, pure, authentic trust to peer-to-peer marketplaces using standard web cryptography instead of Web3 friction.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", item: SITE_URL },
    { name: "About", item: `${SITE_URL}/about` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="bg-grid-radial border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Clean. Pure. Authentic.
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Restoring trust to peer-to-peer commerce without friction.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
            Every day, millions of buyers hesitate before buying a used laptop,
            bicycle, camera, or car online because a single stolen photo can
            turn a great deal into a vanished deposit.{" "}
            <strong className="text-white">Sahfee</strong> (meaning{" "}
            <em>clean, pure, authentic</em>) exists to make proof of physical
            possession effortless for both everyday sellers and the marketplaces
            that serve them.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 text-sm leading-relaxed text-zinc-300 sm:px-6 sm:text-base">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Why we built Sahfee for everyday buyers—not crypto experts
            </h2>
            <p className="mt-3">
              Earlier tools tried to force normal marketplace shoppers into
              crypto wallets and NFTs—or stamped ugly watermarks across product
              photos. Neither works in real life. When someone taps a listing on
              their phone, it needs to load in under a second and show a simple
              green or red answer.
            </p>
            <p className="mt-3">
              Sahfee combines two proven, invisible tools: a{" "}
              <strong className="text-white">tamper-proof digital receipt</strong>{" "}
              tucked silently inside the photo, and a{" "}
              <strong className="text-white">visual photo fingerprint</strong>{" "}
              that still catches stolen pictures even after screenshotting or
              cropping.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Verifiable standards at the edge. Built to scale.
            </h2>
            <p className="mt-3">
              Trust should never depend on blind faith or vendor lock-in.
              That&apos;s why Sahfee signs every proof with standard Ed25519
              cryptography, publishes public keys at{" "}
              <a
                href={SITE.jwksUrl}
                className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300"
              >
                /.well-known/sahfee-keys.json
              </a>
              , and offers our tap-to-verify widget and offline verification SDK
              free for commercial use. Behind the scenes, our proprietary
              anti-fraud engine keeps detection rules ahead of organized scam
              rings—while our Free, Pro, Growth, and Enterprise Private Cloud
              plans let marketplaces scale effortlessly.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-white/10 pt-8">
            <a
              href={SITE.marketplaceDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              <Store className="h-4 w-4" aria-hidden="true" />
              <span>Try Live Marketplace Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/enterprise#pilot-form"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              <span>Partner With Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
