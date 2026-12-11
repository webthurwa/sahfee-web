import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Fingerprint,
  QrCode,
  ShieldCheck,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import { ALWAYS_FREE_ITEMS, HOME_FAQS, PRICING_TIERS, SITE } from "@/lib/site";
import { buildFaqJsonLd, buildSoftwareApplicationJsonLd } from "@/lib/jsonld";
import { getAllBlogPosts } from "@/lib/blog";
import { ProofSandbox } from "@/components/interactive/ProofSandbox";
import { CodeCopyBlock } from "@/components/interactive/CodeCopyBlock";

const UPLOAD_GATE_SNIPPET = `// Automatically block stolen or cropped photos at upload time
const res = await fetch("https://your-sahfee-server.example.com/api/v1/verify", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ imageDataUrl, claimedSeller: user.handle }),
});
const { verdict } = await res.json();
if (verdict === "stolen_or_reused" || verdict === "reported_stolen") {
  return Response.json({ error: "Stolen listing photo blocked" }, { status: 403 });
}`;

const COMPARISON_ROWS = [
  {
    feature: "Zero photo storage on Sahfee servers (one-way fingerprints only)",
    sahfee: true,
    watermarks: true,
    manualId: false,
    blockchain: false,
  },
  {
    feature: "Zero fakeable badges or stamps on photos (scammers can't Photoshop it)",
    sahfee: true,
    watermarks: false,
    manualId: true,
    blockchain: true,
  },
  {
    feature: "Blocks stolen & cropped screenshots automatically at upload",
    sahfee: true,
    watermarks: false,
    manualId: false,
    blockchain: false,
  },
  {
    feature: "Still works when Facebook/WhatsApp erases photo info",
    sahfee: true,
    watermarks: true,
    manualId: false,
    blockchain: false,
  },
  {
    feature: "Keeps seller photos 100% clean (no ugly overlays)",
    sahfee: true,
    watermarks: false,
    manualId: true,
    blockchain: true,
  },
  {
    feature: "No app download required for buyers (1-tap live check in browser)",
    sahfee: true,
    watermarks: true,
    manualId: false,
    blockchain: false,
  },
  {
    feature: "Zero crypto wallets, gas fees, or NFTs",
    sahfee: true,
    watermarks: true,
    manualId: true,
    blockchain: false,
  },
  {
    feature: "In-person QR, courier 6-digit PIN, or auto-delivery handover",
    sahfee: true,
    watermarks: false,
    manualId: false,
    blockchain: true,
  },
];

export default function HomePage() {
  const latestPosts = getAllBlogPosts().slice(0, 3);
  const softwareJsonLd = buildSoftwareApplicationJsonLd();
  const faqJsonLd = buildFaqJsonLd(HOME_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="bg-grid-radial relative overflow-hidden border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Photo Trust for Marketplaces</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.06]">
              Real photos.{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Zero doubt.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-xl">
              Zero watermarks. Zero accounts. Zero photo storage. Sahfee proves
              an item is real with one live photo, blocks stolen copies
              automatically, and never keeps your images.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SITE.marketplaceDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-400 sm:w-auto"
              >
                <Store className="h-4 w-4" aria-hidden="true" />
                <span>Try Marketplace Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE.liveCaptureUrl}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 text-sm font-semibold text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20 sm:w-auto"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>Capture Live Anchor</span>
              </a>

              <Link
                href="/enterprise#pilot-form"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10 sm:w-auto"
              >
                <span>Talk to Sales</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="mx-auto mt-4 max-w-xl text-xs text-zinc-400">
              <strong className="text-zinc-200">Live in any browser today:</strong>{" "}
              Instant Web Live Anchor capture &amp; verification work right now with zero install while our native Android app completes Google Play&apos;s mandatory 14-day closed testing rollout (native iOS following).
            </p>
          </div>

          {/* Apple-style Visual Product Showcase */}
          <div className="mt-12 sm:mt-14">
            <ProofSandbox />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Instant live capture in any browser. Hardware-hardened on mobile.
            </h2>
            <p className="mt-3 text-base text-zinc-300">
              Sellers can anchor up to 8 gallery photos with 1 live shot right
              in their browser today—or scan a 5-second QR handoff from any
              iPhone or Android camera. Our native Android app (currently in
              Google Play&apos;s 14-day closed testing window) and iOS app add
              OS Share Sheet integration and hardware-isolated camera pipelines,
              while buyers always verify in under a second with zero app
              install.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Camera className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono text-xs text-emerald-400">01</p>
              <h3 className="mt-1 text-lg font-bold text-white">
                One live photo. Zero photo storage.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Verify up to 8 gallery photos with 1 live anchor shot right in
                your browser, via an any-phone QR handoff from a laptop upload,
                or natively in the Sahfee Android app (Play Store 14-day closed
                testing). Proof is tucked invisibly inside the file and Sahfee
                never stores your photos.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Fingerprint className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono text-xs text-emerald-400">02</p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Block fakes automatically.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                When a scammer uploads a stolen or cropped screenshot, Sahfee
                recognizes it in milliseconds and blocks the listing before any
                buyer ever sees it.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <QrCode className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono text-xs text-emerald-400">03</p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Hand over in person or by courier.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Lock items <strong className="text-white">In Transit</strong>{" "}
                while shipping so nobody can double-sell them. Finalize
                ownership via a 6-digit buyer delivery PIN, automatic carrier
                delivery webhook, or in-person QR scan.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* BUILT FOR YOUR ENGINEERS, TOO */}
      <section className="border-b border-white/10 bg-[#07070b] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Built for Your Engineers, Too
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                One API call to block stolen photos at upload.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Screen every listing photo automatically before it publishes,
                and give buyers a one-tap live verification check outside the
                photo—no fakeable stickers and no frontend rebuild required.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/developers"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  <span>Developer Docs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 px-4 text-sm font-medium text-zinc-200 hover:bg-white/5"
                >
                  <span>Free Widget &amp; Plans</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CodeCopyBlock
                title="Automatic Upload-Time Scam Gate"
                language="TypeScript"
                code={UPLOAD_GATE_SNIPPET}
              />
              <p className="mt-3 text-xs text-zinc-400">
                Under the hood: standard WebCrypto Ed25519 signatures, 64-bit
                perceptual hashing, and a clean REST API v1.{" "}
                <Link
                  href="/security"
                  className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300"
                >
                  Read our security model
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE (HIGH-SIGNAL AEO + JUDGE CLARITY) */}
      <section className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Why Sahfee Wins
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Real protection without ugly watermarks or crypto headaches
            </h2>
            <p className="mt-3 text-base text-zinc-300">
              Everyday buyers won&apos;t set up a crypto wallet to buy a used
              laptop, and sellers hate covering product photos with giant
              stamps. Sahfee stops scams quietly in the background.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/12 bg-[#0c0c12]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-zinc-300">
                  <th className="px-5 py-4 font-semibold">Capability</th>
                  <th className="px-5 py-4 font-bold text-emerald-400">
                    Sahfee
                  </th>
                  <th className="px-5 py-4 font-semibold">Visible Watermarks</th>
                  <th className="px-5 py-4 font-semibold">Manual ID Checks</th>
                  <th className="px-5 py-4 font-semibold">Blockchain / NFTs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-medium text-zinc-200">
                      {row.feature}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Yes
                      </span>
                    </td>
                    <td className="px-5 py-4 text-zinc-400">
                      {row.watermarks ? (
                        <Check className="h-4 w-4 text-zinc-300" aria-label="Yes" />
                      ) : (
                        <X className="h-4 w-4 text-zinc-600" aria-label="No" />
                      )}
                    </td>
                    <td className="px-5 py-4 text-zinc-400">
                      {row.manualId ? (
                        <Check className="h-4 w-4 text-zinc-300" aria-label="Yes" />
                      ) : (
                        <X className="h-4 w-4 text-zinc-600" aria-label="No" />
                      )}
                    </td>
                    <td className="px-5 py-4 text-zinc-400">
                      {row.blockchain ? (
                        <Check className="h-4 w-4 text-zinc-300" aria-label="Yes" />
                      ) : (
                        <X className="h-4 w-4 text-zinc-600" aria-label="No" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* COMMERCIAL / ENTERPRISE TIERS PREVIEW */}
      <section className="border-b border-white/10 bg-[#07070b] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Simple Pricing
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Start free. Scale effortlessly as your marketplace grows.
              </h2>
            </div>
            <Link
              href="/pricing"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              <span>Compare all plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.05] px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Always Free Forever &mdash; Included on Every Plan
            </p>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 text-xs text-zinc-200 sm:grid-cols-2">
              {ALWAYS_FREE_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  tier.highlighted
                    ? "border-emerald-500/50 bg-emerald-500/[0.06]"
                    : "border-white/10 bg-[#0c0c12]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">{tier.name}</h3>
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
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-white">
                      {tier.price}
                    </span>
                    <span className="text-xs text-zinc-400">{tier.period}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {tier.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-zinc-200">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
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
                      className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={tier.ctaHref}
                      className={`flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition-colors ${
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

      {/* LATEST FROM THE BLOG */}
      {latestPosts.length > 0 && (
        <section className="border-b border-white/10 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Engineering &amp; Anti-Fraud Insights
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                  Latest from the Sahfee Blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
              >
                <span>Read all guides</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {latestPosts.map((post) => (
                <article
                  key={post.slug}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0c12] p-6 transition-colors hover:border-emerald-500/35"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-300">
                        {post.category}
                      </span>
                      <span>{post.readingTimeMinutes} min read</span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-emerald-300"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {post.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-xs text-zinc-400">
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-semibold text-emerald-400 hover:text-emerald-300"
                    >
                      Read guide &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ SECTION (AEO + ZERO-JS ACCESSIBLE DETAILS) */}
      <section className="border-b border-white/10 bg-[#07070b] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Everything buyers, marketplaces, and engineers ask about Sahfee
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.question}
                name="sahfee-home-faq"
                className="group rounded-2xl border border-white/10 bg-[#0c0c12] px-5 py-4"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-white">
                  <span>{faq.question}</span>
                  <span className="shrink-0 font-mono text-emerald-400 transition-transform group-open:rotate-45">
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

      {/* FINAL CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-emerald-500/15 via-[#0c0c12] to-[#0c0c12] p-8 text-center sm:p-14">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Bring real photo trust to your marketplace.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-zinc-300">
              Try the interactive demo store to see Sahfee in action, or talk
              with our team about rolling it out on your site.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SITE.marketplaceDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 sm:w-auto"
              >
                <Store className="h-4 w-4" aria-hidden="true" />
                <span>Try Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/enterprise#pilot-form"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                <span>Talk to Sales</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-5 text-xs text-zinc-400">
              <a
                href={SITE.liveCaptureUrl}
                className="text-zinc-300 underline underline-offset-2 hover:text-emerald-300"
              >
                Live Anchor Capture App
              </a>{" "}
              &middot;{" "}
              <a
                href={SITE.liveVerifyUrl}
                className="text-zinc-300 underline underline-offset-2 hover:text-emerald-300"
              >
                Free Photo Verifier
              </a>{" "}
              &middot;{" "}
              <Link
                href="/developers"
                className="text-zinc-300 underline underline-offset-2 hover:text-emerald-300"
              >
                Free Embeddable Widget
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
