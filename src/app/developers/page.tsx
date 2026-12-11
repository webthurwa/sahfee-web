import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Store, Terminal } from "lucide-react";
import { SITE, SITE_URL } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { CodeCopyBlock } from "@/components/interactive/CodeCopyBlock";

export const metadata: Metadata = {
  title: "Developers — Free Widget, Offline SDK & REST API v1",
  description:
    "Integrate Sahfee live photo proofs into any marketplace using the free <sahfee-badge> Web Component, @sahfee/sdk offline Ed25519 verification, and REST API v1.",
  alternates: { canonical: `${SITE_URL}/developers` },
};

const API_ENDPOINTS = [
  { method: "POST", path: "/api/v1/proofs", purpose: "Create & Ed25519-sign a verified live photo proof (web or native mobile capture, hash_only default)" },
  { method: "POST", path: "/api/v1/proofs/batch", purpose: "Verify up to 8 gallery photos anchored by 1 live anchor shot (browser or mobile)" },
  { method: "POST", path: "/api/v1/sessions", purpose: "Start a 10-minute Cross-Device QR Handoff session (returns web handoffUrl + native deepLinkUrl)" },
  { method: "GET", path: "/api/v1/sessions/[id]", purpose: "Poll desktop handoff session status until phone or browser completes live anchor" },
  { method: "POST", path: "/api/v1/sessions/[id]/complete", purpose: "Complete desktop QR handoff from any mobile browser (/session/[id]) or native Sahfee Android app" },
  { method: "GET", path: "/api/v1/proofs/[id]", purpose: "Fetch public proof metadata & custody state" },
  { method: "PATCH", path: "/api/v1/proofs/[id]", purpose: "Report an item stolen (ownerSecret required; cascades to child proofs & agents)" },
  { method: "POST", path: "/api/v1/proofs/erase", purpose: "Cascading right-to-erasure across owned proofs, fingerprints, claims, agents & vault" },
  { method: "POST", path: "/api/v1/proofs/[id]/transfer", purpose: "Start in-person QR or in_transit courier delivery (optional 6-digit buyer PIN)" },
  { method: "POST", path: "/api/v1/claims/[token]", purpose: "Redeem handover via QR, 6-digit buyer delivery PIN, or carrier delivery webhook" },
  { method: "DELETE", path: "/api/v1/claims/[token]", purpose: "Cancel undelivered in_transit handover and unlock proof back to verified" },
  { method: "POST", path: "/api/v1/proofs/[id]/challenge", purpose: "Start a 3-minute Live Challenge dispute or 24h owner counter-challenge" },
  { method: "POST", path: "/api/v1/proofs/[id]/agents", purpose: "Authorize a broker/agent under a Master Proof with automatic sale kill-switch" },
  { method: "POST", path: "/api/v1/verify", purpose: "Verify photo (embedded Ed25519 + 64-bit pHash fallback) or proof link/ID" },
  { method: "GET/PUT/DELETE", path: "/api/v1/vaults/[vaultId]", purpose: "Sync or delete opaque client-encrypted AES-256-GCM ownership keyring blob" },
  { method: "GET", path: "/.well-known/sahfee-keys.json", purpose: "Public Ed25519 JWKS for offline WebCrypto verification" },
];

export default function DevelopersPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", item: SITE_URL },
    { name: "Developers", item: `${SITE_URL}/developers` },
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
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Terminal className="h-4 w-4" aria-hidden="true" />
              Developer Documentation
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Open web standards for photo authenticity.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Standard Ed25519 signatures, public JWKS keys, a free
              zero-dependency verification widget, and a clean REST API v1.
              Instant Web Live Anchor capture works right now in any browser (including
              cross-device QR handoffs via <code className="text-emerald-300">/session/[id]</code>)
              while our native Android app completes Google Play&apos;s 14-day closed testing
              review for hardware-isolated mobile capture. Start free on Sahfee Cloud
              with 1,000 verified photos/month or deploy inside your own Enterprise Private VPC.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE.marketplaceDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
              >
                <Store className="h-4 w-4" aria-hidden="true" />
                <span>Live Marketplace Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/enterprise?plan=badge-integration#pilot-form"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <span>Get Free API Access</span>
              </Link>
              <a
                href="#api-endpoints"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <span>REST API v1 Reference</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CodeCopyBlock
              title="1. MIT Tap-to-Verify Listing Widget (<sahfee-badge>)"
              language="HTML"
              code={`<!-- MIT-licensed — render outside the photo -->
<script src="https://webthurwa.github.io/sahfee/embed.js" defer></script>
<sahfee-badge
  proof-id="shf_8f2a9c41"
  api-base="https://your-sahfee-server.example.com"
  theme="dark"
></sahfee-badge>`}
            />
            <CodeCopyBlock
              title="2. Upload-Time Stolen-Photo Gate (REST API v1)"
              language="Bash"
              code={`curl -X POST https://your-sahfee-server.example.com/api/v1/verify \\
  -H "Content-Type: application/json" \\
  -d '{ "imageDataUrl": "data:image/jpeg;base64,...", "pHash": "<16-hex-dct-phash>", "claimedSeller": "maya_studio" }'
# Returns verdict: authentic | in_transit | stolen_or_reused | reported_stolen | disputed | unverified`}
            />
          </div>

          <div id="offline-sdk" className="scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CodeCopyBlock
              title="3. Cross-Device Desktop-to-Phone QR Handoff (REST API v1)"
              language="TypeScript"
              code={`// Seller uploaded unverified gallery photos on desktop web:
const res = await fetch("https://your-sahfee-server.example.com/api/v1/sessions", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    itemTitle: listing.title,
    ownerLabel: currentUser.handle,
    marketplaceName: "YourMarketplace",
    pendingPhotos: [{ pHashHex, visualDescriptor }],
  }),
});
const { session, handoffUrl, deepLinkUrl } = await res.json();
// Render handoffUrl as a QR code (works in any iPhone/Android browser; deepLinkUrl opens native app)
// Poll GET /api/v1/sessions/\${session.sessionId} — desktop flips to "Verified ✓" automatically.`}
            />
            <CodeCopyBlock
              title="4. MIT Offline Cryptographic Verification (@sahfee/sdk)"
              language="TypeScript"
              code={`import {
  SahfeeClient,
  verifyProofOffline,
  extractProofFromJpeg,
} from "@sahfee/sdk";

const client = new SahfeeClient({ baseUrl: "https://your-sahfee-server.example.com" });
const { keys } = await client.fetchPublicKeys();

// Option A: Verify proof fetched from API
const proof = await client.getProof("shf_8f2a9c41");
const validFromApi = await verifyProofOffline(proof.signedProof, keys[0]);

// Option B: Extract invisible SAHFEE:v1: receipt directly from a JPEG buffer
const extracted = extractProofFromJpeg(jpegBytes);
const validFromImage = extracted
  ? await verifyProofOffline(extracted, keys[0])
  : false;`}
            />
          </div>
        </div>
      </section>

      <section id="api-endpoints" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-white">REST API v1 Endpoints</h2>
          <p className="mt-2 text-sm text-zinc-300">
            Machine-readable discovery is live at{" "}
            <code className="text-emerald-300">GET /api/v1</code> and public
            keys are published at{" "}
            <code className="text-emerald-300">
              GET /.well-known/sahfee-keys.json
            </code>
            .
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-white/12 bg-[#0c0c12]">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-zinc-400">
                  <th className="px-5 py-3.5">Method</th>
                  <th className="px-5 py-3.5">Endpoint</th>
                  <th className="px-5 py-3.5">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {API_ENDPOINTS.map((ep) => (
                  <tr key={`${ep.method}-${ep.path}`}>
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-400">
                      {ep.method}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-white">
                      {ep.path}
                    </td>
                    <td className="px-5 py-3.5 text-zinc-300">{ep.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#0c0c12] p-6 sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-bold text-white">
                Need custom storage adapters or dedicated pHash scaling?
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                Our Enterprise tier includes PostgreSQL/pgvector &amp; S3/R2
                adapters, Private VPC deployment, and dedicated engineering
                support.
              </p>
            </div>
            <Link
              href="/enterprise#pilot-form"
              className="mt-4 inline-flex min-h-[44px] shrink-0 items-center rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 sm:mt-0"
            >
              Contact Engineering
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
