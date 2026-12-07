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
import { HOME_FAQS, PRICING_TIERS, SITE } from "@/lib/site";
import { buildFaqJsonLd, buildSoftwareApplicationJsonLd } from "@/lib/jsonld";
import { getAllBlogPosts } from "@/lib/blog";
import { ProofSandbox } from "@/components/interactive/ProofSandbox";
import { CodeCopyBlock } from "@/components/interactive/CodeCopyBlock";

const WIDGET_SNIPPET = `<script src="https://sahfee.tech/embed.js" defer></script>
<sahfee-badge proof-id="shf_8f2a9c41"></sahfee-badge>`;

const SDK_SNIPPET = `import { SahfeeClient, verifyProofOffline } from "@sahfee/sdk";

const client = new SahfeeClient({ baseUrl: "https://sahfee.tech" });
const { keys } = await client.fetchPublicKeys();
const proof = await client.getProof("shf_8f2a9c41");

const isValid = await verifyProofOffline(proof.signedProof, keys[0]);
console.log("Ed25519 signature valid:", isValid);`;

const COMPARISON_ROWS = [
  {
    feature: "Still works when Facebook/WhatsApp erases photo info",
    sahfee: true,
    watermarks: true,
    manualId: false,
    blockchain: false,
  },
  {
    feature: "Keeps seller photos 100% clean (no ugly stamps)",
    sahfee: true,
    watermarks: false,
    manualId: true,
    blockchain: true,
  },
  {
    feature: "Catches cropped screenshots of stolen listings",
    sahfee: true,
    watermarks: false,
    manualId: false,
    blockchain: false,
  },
  {
    feature: "No app download required for buyers (works in any browser)",
    sahfee: true,
    watermarks: true,
    manualId: false,
    blockchain: false,
  },
  {
    feature: "Tamper-proof verification anyone can trust",
    sahfee: true,
    watermarks: false,
    manualId: false,
    blockchain: true,
  },
  {
    feature: "Zero crypto wallets, gas fees, or NFTs",
    sahfee: true,
    watermarks: true,
    manualId: true,
    blockchain: false,
  },
  {
    feature: "One-tap QR code ownership handover at pickup",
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
              <span>Photo Verification for Online Marketplaces</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
              Stop Marketplace Photo Scams{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                in 5 Seconds.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Scammers steal real photos from online listings to trick buyers
              into sending fake deposits.{" "}
              <strong className="text-white">Sahfee</strong> proves the seller
              actually has the item, blocks stolen screenshots automatically,
              and hands over ownership with a simple QR code—with{" "}
              <strong className="text-white">
                zero ugly watermarks, no apps to download, and no crypto
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SITE.marketplaceDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-400 sm:w-auto"
              >
                <Store className="h-4 w-4" aria-hidden="true" />
                <span>Try Live Marketplace Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/enterprise#pilot-form"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10 sm:w-auto"
              >
                <span>Talk to Enterprise Sales</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Key credibility strip in plain English */}
            <dl className="mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-8 text-left sm:grid-cols-4">
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Clean Photos
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  Zero Watermarks
                </dd>
              </div>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Scam Protection
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  Catches Cropped Copies
                </dd>
              </div>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Fast Setup
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  2 Lines of HTML
                </dd>
              </div>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Zero Friction
                </dt>
                <dd className="mt-1 text-sm font-semibold text-emerald-400">
                  No App or Crypto
                </dd>
              </div>
            </dl>
          </div>

          {/* Interactive Verification Sandbox */}
          <div className="mt-12">
            <ProofSandbox />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              How Sahfee Works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Three simple steps that stop fake listings from photo to pickup
            </h2>
            <p className="mt-3 text-base text-zinc-300">
              Works right inside Safari and Chrome on any phone—nothing for
              buyers or sellers to download.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Camera className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono text-xs text-emerald-400">STEP 01</p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Seller Snaps a Live Photo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                The seller takes a quick live photo of the real item. Sahfee
                tucks an <strong className="text-white">invisible digital receipt</strong>{" "}
                inside the image file—keeping the photo 100% clean with zero
                ugly watermarks.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Fingerprint className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono text-xs text-emerald-400">STEP 02</p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Stolen Screenshots Get Blocked
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Even if a scammer screenshots a real listing, crops the edges,
                and reposts it at half price, Sahfee&apos;s{" "}
                <strong className="text-white">visual photo fingerprint</strong>{" "}
                recognizes the stolen picture in milliseconds and stops the scam.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <QrCode className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono text-xs text-emerald-400">STEP 03</p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Hand Over Ownership by QR Code
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                When the item sells, the seller shows a one-time QR code. The
                buyer scans it at pickup to claim ownership—so nobody can reuse
                those old photos again.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* BUILT FOR THE OPEN WEB (DEVELOPER & MARKETPLACE INTEGRATION) */}
      <section className="border-b border-white/10 bg-[#07070b] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Easy Setup for Any Marketplace
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Add verified trust badges to your site in minutes
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Your developers don&apos;t need to rebuild your website. Drop in
                a live green <strong className="text-white">Verified Badge</strong>{" "}
                with two lines of HTML, and connect automatic stolen-photo
                blocking in an afternoon.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Free to embed</strong> in any
                    commercial or open-source website (MIT license)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>
                    Automatically blocks or flags stolen photos when sellers
                    upload listings
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>
                    Verify photos instantly without slowing down your site—let
                    us host it or run it on your own servers
                  </span>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE.marketplaceDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                >
                  <Store className="h-4 w-4" aria-hidden="true" />
                  <span>See It Live on Demo Store</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/developers"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 px-4 text-sm font-medium text-zinc-200 hover:bg-white/5"
                >
                  <span>Developer Docs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <CodeCopyBlock
                title="Drop-in Verification Badge (@sahfee/widget — MIT)"
                language="HTML"
                code={WIDGET_SNIPPET}
              />
              <CodeCopyBlock
                title="Offline Cryptographic Verification (@sahfee/sdk — MIT)"
                language="TypeScript"
                code={SDK_SNIPPET}
              />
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
                Open Core + Enterprise Scale
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Start free with open source. Scale to millions of listings with
                Enterprise.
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

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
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
              Ready to stop fake photo scams on your marketplace?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-zinc-300">
              Explore our interactive demo store to see how Sahfee looks to real
              buyers and sellers, or book a quick pilot with our team.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SITE.marketplaceDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 sm:w-auto"
              >
                <Store className="h-4 w-4" aria-hidden="true" />
                <span>Try Live Marketplace Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/enterprise#pilot-form"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                <span>Talk to Enterprise Sales</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-5 text-xs text-zinc-400">
              Or try the standalone{" "}
              <a
                href={SITE.liveDemoUrl}
                className="text-zinc-200 underline underline-offset-2 hover:text-emerald-300"
              >
                Live Camera App
              </a>{" "}
              &middot;{" "}
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-200 underline underline-offset-2 hover:text-emerald-300"
              >
                Open-source on GitHub
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
