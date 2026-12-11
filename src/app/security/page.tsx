import type { Metadata } from "next";
import Link from "next/link";
import { Fingerprint, KeyRound, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Security, Cryptography & Threat Model",
  description:
    "How Sahfee secures marketplace photo authenticity using Ed25519 signatures, invisible JPEG COM receipts, 64-bit DCT perceptual hashing, and single-use transfer tokens.",
  alternates: { canonical: `${SITE_URL}/security` },
};

const THREATS = [
  {
    attack: "Image Hijacking & Ghost Listings",
    mechanism:
      "Scammer downloads a real seller's listing photos and reposts them at 50% off to collect fake deposits.",
    defense:
      "64-bit DCT perceptual hash (4×16-bit Pigeonhole index) matches the hijacked image back to the original verified proof in milliseconds—flagging ownership mismatch immediately.",
  },
  {
    attack: "EXIF Stripping & Screenshot Cropping",
    mechanism:
      "Facebook Marketplace, WhatsApp, and phone screenshots strip all EXIF/COM metadata and recompress pixels.",
    defense:
      "Sahfee never relies solely on file metadata. When embedded SAHFEE:v1: Ed25519 receipts are absent, verification falls back seamlessly to Hamming-distance pHash matching.",
  },
  {
    attack: "Photoshopped 'Verified' Badges & Fake Stickers",
    mechanism:
      "A scammer screenshots a trust badge or watermark, pastes it onto a stolen photo, and relies on careless buyers trusting the visual cue without checking.",
    defense:
      "Sahfee never stamps badges or watermarks onto photos. Stolen copies are blocked automatically at upload on integrated sites, and buyers always verify live against Ed25519 keys or the pHash registry.",
  },
  {
    attack: "Stolen Item Resale",
    mechanism:
      "A thief steals a physical item previously verified on Sahfee and attempts to resell it locally.",
    defense:
      "The legitimate owner marks the proof stolen using their ownerSecret (PATCH /api/v1/proofs/[id]). Every buyer verification check or upload gate immediately flips to a red stolen-item block.",
  },
  {
    attack: "In-Transit Double-Selling & Fake Courier Delivery Confirmation",
    mechanism:
      "A seller reposts an item while a courier is delivering it, or a rogue courier tries to mark an item delivered without handing it to the buyer.",
    defense:
      "Delivery transfers lock the proof to in_transit immediately (blocking reposts). For third-party couriers, Sahfee generates a CSPRNG 6-digit PIN sent privately to the buyer only, stores only a token-salted SHA-256 hash verified in constant time, and locks out after 5 wrong attempts—or releases automatically via authenticated marketplace escrow/carrier webhooks.",
  },
  {
    attack: "Virtual Webcams, Screen Injection & Browser Spoofing",
    mechanism:
      "Scammers run OBS virtual cameras, screen replays, or browser extensions on desktop browsers to try passing live photo checks without holding the item.",
    defense:
      "Sahfee uses tiered capture assurance. On the web, camera permissions are strictly same-origin (Permissions-Policy: camera=(self), never requested on verification pages) and Instant Web Live Anchor capture runs passive liveness, motion analysis, and Moiré screen-glare detection for zero-install access today. For hardware-hardened protection against desktop virtual cameras, the native Sahfee Android app (completing Google Play's 14-day closed testing rollout) and iOS app isolate capture inside native mobile camera pipelines, paired with 5-second Cross-Device QR Handoff (POST /api/v1/sessions) and 3-minute Live Challenge overrides.",
  },
  {
    attack: "Fraudulent Ownership Claims & Disputed Listings",
    mechanism:
      "A bad actor attempts to register a proof for an item that another legitimate owner physically possesses.",
    defense:
      "Anyone physically holding the item can initiate a 3-minute Live Challenge right in their browser or via the Sahfee mobile app (POST /api/v1/proofs/[id]/challenge). Passing live capture + visual consistency checks immediately flips the challenged proof to disputed, locks transfers, and automatically revokes it (revoked_by_challenge) if the original claimant cannot pass a 24-hour counter-challenge.",
  },
  {
    attack: "Unauthorized Brokers & Stale Agent Listings After Sale",
    mechanism:
      "Brokers repost a seller's photos without authorization—or keep advertising a car or property after the owner has already sold it.",
    defense:
      "Owners issue time-bounded Authorized Agent links under a single Master Proof (POST /api/v1/proofs/[id]/agents). Buyers see transparent broker attribution, and the instant the owner completes a transfer or flags the item stolen, an automatic sale kill-switch closes every linked agent authorization and child proof.",
  },
  {
    attack: "Server Outage (DDoS), Database Breach, or Index Poisoning",
    mechanism:
      "Attackers try to knock verification servers offline, steal stored secrets/PINs from the database, forge past records, or spam millions of scraped stock photos to poison the lookup index.",
    defense:
      "Offline Ed25519 verification via cached JWKS keeps existing listings verifiable during outages. Sahfee never stores raw listing photos (hash_only by default, plus cascading POST /api/v1/proofs/erase erasure), PII, or financial records—only irreversible 8-byte visual fingerprints, SHA-256 hashes of high-entropy HKDF-SHA256/CSPRNG ownerSecrets, and per-token salted SHA-256 hashes of 6-digit delivery PINs verified in constant time. Private signing keys live in cloud secret vaults (Secret Manager / KMS) with kid rotation; tampered records fail Ed25519 signature checks; and passive liveness checks, native mobile hardware pipelines, rate limits, and isolated tenant pools block index poisoning.",
  },
  {
    attack: "Replay of Old Ownership Transfer Links",
    mechanism:
      "An attacker reuses a previously shared custody transfer URL to hijack a digital passport.",
    defense:
      "Transfer tokens are cryptographically random, single-use, and time-limited. Redeeming a token atomically rotates ownership and invalidates the token forever.",
  },
];

export default function SecurityPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", item: SITE_URL },
    { name: "Security", item: `${SITE_URL}/security` },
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
              Security Architecture
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Verifiable cryptography. Hardened anti-fraud engine.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Sahfee pairs independently verifiable open web standards (Ed25519,
              public JWKS, and browser WebCrypto) with a fully auditable
              open-source server (AGPL-3.0-only) and MIT-licensed SDK—so buyers
              and engineers can inspect every line of code and verify proofs
              offline with zero black boxes.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
            <KeyRound className="h-6 w-6 text-emerald-400" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-white">
              Ed25519 + Public JWKS
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Canonical JSON proof manifests are signed with Ed25519 private
              keys and verifiable offline anywhere via{" "}
              <code className="text-emerald-300">
                /.well-known/sahfee-keys.json
              </code>{" "}
              and standard browser WebCrypto.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
            <Fingerprint className="h-6 w-6 text-emerald-400" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-white">
              Invisible JPEG COM Embedding
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Proofs travel inside standard JPEG comment segments (
              <code className="text-emerald-300">SAHFEE:v1:</code>), keeping
              image pixels 100% clean while the native mobile pipeline
              re-encodes captures without raw GPS EXIF coordinates so sellers
              never leak home addresses.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6">
            <Lock className="h-6 w-6 text-emerald-400" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-white">
              Zero Photo Storage &amp; Zero PII
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Sahfee never stores raw listing photos, passwords, or government
              IDs (<code className="text-emerald-300">hash_only</code> by
              default). Live captures are signed in memory, indexed as
              irreversible visual fingerprints, and discarded immediately—with
              full cascading erasure (<code className="text-emerald-300">POST /api/v1/proofs/erase</code>)
              and client-encrypted AES-256-GCM backup vaults.
            </p>
          </article>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            Threat Model Matrix
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            How Sahfee defends against real-world marketplace attack vectors
          </h2>

          <div className="mt-8 space-y-4">
            {THREATS.map((threat) => (
              <div
                key={threat.attack}
                className="rounded-2xl border border-white/10 bg-[#0c0c12] p-6"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {threat.attack}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400">
                      <strong className="text-zinc-200">Attack:</strong>{" "}
                      {threat.mechanism}
                    </p>
                    <p className="mt-1.5 text-sm text-zinc-200">
                      <strong className="text-emerald-400">
                        Sahfee Mitigation:
                      </strong>{" "}
                      {threat.defense}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/enterprise#pilot-form"
              className="inline-flex min-h-[48px] items-center rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              Request Enterprise Security Review
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
