"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Fingerprint,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { SITE } from "@/lib/site";

type ScenarioId = "verified" | "stolen-screenshot" | "custody-transferred";

interface Scenario {
  id: ScenarioId;
  tabLabel: string;
  shortTag: string;
  statusTone: "emerald" | "red" | "amber";
  verdictTitle: string;
  verdictSubtitle: string;
  itemTitle: string;
  listingPrice: string;
  sellerLabel: string;
  captureTime: string;
  detectionMethod: string;
  latencyMs: string;
  exifState: string;
  pHashHex: string;
  hammingDistance: string;
  keyId: string;
  proofId: string;
  explanation: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "verified",
    tabLabel: "1. Real Seller Photo",
    shortTag: "Real",
    statusTone: "emerald",
    verdictTitle: "Verified Real Seller Photo",
    verdictSubtitle:
      "Confirmed: the seller snapped this photo live with the item right in front of them.",
    itemTitle: "MacBook Pro 16-inch M4 Max (Space Black)",
    listingPrice: "$2,650 · Local Pickup",
    sellerLabel: "Verified Original Owner",
    captureTime: "Taken live 14 minutes ago",
    detectionMethod: "Invisible JPEG COM (SAHFEE:v1:) + Ed25519 WebCrypto",
    latencyMs: "Checked in 2 ms",
    exifState: "100% clean photo (no ugly watermark)",
    pHashHex: "e4b89c3a71d05f22",
    hammingDistance: "0 / 64 bits (100% exact)",
    keyId: "sahfee-ed25519-2026-01",
    proofId: "shf_8f2a9c41",
    explanation:
      "The seller snapped a 5-second live photo before listing. The photo stays completely clean so buyers can inspect every detail, while carrying an invisible digital receipt that proves it's genuine.",
  },
  {
    id: "stolen-screenshot",
    tabLabel: "2. Stolen Screenshot",
    shortTag: "Scam Caught",
    statusTone: "red",
    verdictTitle: "Stolen Listing Photo Caught",
    verdictSubtitle:
      "This photo was cropped and reposted by a different account—it belongs to another seller.",
    itemTitle: "MacBook Pro 16-inch M4 Max — MUST GO TODAY",
    listingPrice: "$1,150 · Deposit Requested",
    sellerLabel: "Impostor · Belongs to another verified owner",
    captureTime: "Original photo taken 2 days earlier in another city",
    detectionMethod: "64-bit DCT Perceptual Hash (4×16-bit Pigeonhole Index)",
    latencyMs: "Caught in 7 ms",
    exifState: "Hidden file info erased + cropped 12% screenshot",
    pHashHex: "e4b89c3b71d05e22",
    hammingDistance: "3 / 64 bits (95.3% visual match)",
    keyId: "sahfee-ed25519-2026-01",
    proofId: "shf_8f2a9c41",
    explanation:
      "Even when a scammer screenshots a real listing, crops the edges, and uploads it to a site that wipes file info, Sahfee still recognizes the picture itself and blocks the scam before a buyer loses their deposit.",
  },
  {
    id: "custody-transferred",
    tabLabel: "3. Item Sold & Handed Over",
    shortTag: "Sold",
    statusTone: "amber",
    verdictTitle: "Already Sold to a New Owner",
    verdictSubtitle:
      "The seller already passed ownership to a buyer via QR code. Old listings are automatically flagged.",
    itemTitle: "MacBook Pro 16-inch M4 Max (Space Black)",
    listingPrice: "Sold & Handed Over via QR Code",
    sellerLabel: "New Owner Active · Old Seller Removed",
    captureTime: "Handed over 3 hours ago at pickup",
    detectionMethod: "Signed Custody Ledger + Single-Use Transfer Token",
    latencyMs: "Checked in 11 ms",
    exifState: "Transferred to new buyer via one-time QR code",
    pHashHex: "e4b89c3a71d05f22",
    hammingDistance: "0 / 64 bits (exact match)",
    keyId: "sahfee-ed25519-2026-01",
    proofId: "shf_8f2a9c41",
    explanation:
      "At pickup, the seller shows a one-time QR code. The buyer scans it to take over the verified photo, so nobody can reuse those old photos to scam the next person.",
  },
];

export function ProofSandbox() {
  const [selectedId, setSelectedId] = useState<ScenarioId>("verified");
  const active =
    SCENARIOS.find((scenario) => scenario.id === selectedId) ?? SCENARIOS[0];

  const toneStyles = {
    emerald: {
      border: "border-emerald-500/40",
      badgeBg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/35",
      bannerBg: "bg-emerald-500/10 border-emerald-500/30 text-emerald-200",
      icon: <ShieldCheck className="h-6 w-6 text-emerald-400" aria-hidden="true" />,
      dot: "bg-emerald-400",
    },
    red: {
      border: "border-red-500/45",
      badgeBg: "bg-red-500/15 text-red-300 border-red-500/35",
      bannerBg: "bg-red-500/10 border-red-500/35 text-red-200",
      icon: <ShieldAlert className="h-6 w-6 text-red-400" aria-hidden="true" />,
      dot: "bg-red-400",
    },
    amber: {
      border: "border-amber-500/40",
      badgeBg: "bg-amber-500/15 text-amber-200 border-amber-500/35",
      bannerBg: "bg-amber-500/10 border-amber-500/30 text-amber-100",
      icon: <AlertTriangle className="h-6 w-6 text-amber-400" aria-hidden="true" />,
      dot: "bg-amber-400",
    },
  }[active.statusTone];

  return (
    <section
      aria-label="Interactive Sahfee verification simulator"
      className="rounded-3xl border border-white/12 bg-[#0c0c12] p-4 shadow-2xl shadow-black/60 sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Quick Preview — How Sahfee Responds
          </p>
          <p className="mt-0.5 text-sm text-zinc-300">
            Click each tab to see how Sahfee handles a real seller photo, a
            scammer&apos;s cropped screenshot, or an item that already sold.
          </p>
        </div>
        <a
          href={SITE.marketplaceDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
        >
          <span>Try It in Live Demo Store</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Scenario switcher tabs */}
      <div
        role="tablist"
        aria-label="Verification test scenarios"
        className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3"
      >
        {SCENARIOS.map((scenario) => {
          const isSelected = scenario.id === active.id;
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(scenario.id)}
              className={`flex min-h-[48px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
                isSelected
                  ? "border-emerald-400/60 bg-white/10 text-white shadow-sm"
                  : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25 hover:bg-white/5"
              }`}
            >
              <span>{scenario.tabLabel}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  scenario.statusTone === "emerald"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : scenario.statusTone === "red"
                      ? "bg-red-500/15 text-red-300"
                      : "bg-amber-500/15 text-amber-200"
                }`}
              >
                {scenario.shortTag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Simulated Verdict Card */}
      <div
        role="tabpanel"
        aria-live="polite"
        className={`mt-5 rounded-2xl border bg-[#07070b] p-4 transition-colors sm:p-5 ${toneStyles.border}`}
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Simulated Clean Listing Preview */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-mono">{active.proofId}</span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-semibold ${toneStyles.badgeBg}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${toneStyles.dot}`} />
                  {active.shortTag}
                </span>
              </div>

              {/* Stylized device illustration */}
              <div className="my-5 flex flex-col items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] px-4 py-7 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900">
                  {active.statusTone === "emerald" ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                  ) : active.statusTone === "red" ? (
                    <Fingerprint className="h-6 w-6 text-red-400" aria-hidden="true" />
                  ) : (
                    <RefreshCw className="h-6 w-6 text-amber-400" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  {active.itemTitle}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {active.listingPrice}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>{active.captureTime}</span>
                <span className="font-mono text-zinc-300">{active.latencyMs}</span>
              </div>
            </div>
          </div>

          {/* Traffic-Light Verdict & Explanation */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className={`rounded-xl border p-4 ${toneStyles.bannerBg}`}>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">{toneStyles.icon}</div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {active.verdictTitle}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                    {active.verdictSubtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Owner Status
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">
                  {active.sellerLabel}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Photo Check
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">
                  {active.exifState}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300">
              {active.explanation}
            </p>

            {/* Progressive Disclosure Technical Drawer */}
            <details className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-zinc-300">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-zinc-200">
                <span className="inline-flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  For Engineers: Inspect Technical Proof (Ed25519 + pHash)
                </span>
                <span className="text-zinc-400">Toggle</span>
              </summary>
              <dl className="mt-3 grid grid-cols-1 gap-2 border-t border-white/10 pt-3 font-mono text-[11px] sm:grid-cols-2">
                <div>
                  <dt className="text-zinc-400">Verification Path</dt>
                  <dd className="mt-0.5 text-zinc-100">{active.detectionMethod}</dd>
                </div>
                <div>
                  <dt className="text-zinc-400">64-bit DCT pHash</dt>
                  <dd className="mt-0.5 text-emerald-300">0x{active.pHashHex}</dd>
                </div>
                <div>
                  <dt className="text-zinc-400">Hamming Distance</dt>
                  <dd className="mt-0.5 text-zinc-100">{active.hammingDistance}</dd>
                </div>
                <div>
                  <dt className="text-zinc-400">Signing Key ID (JWKS)</dt>
                  <dd className="mt-0.5 text-zinc-100">{active.keyId}</dd>
                </div>
              </dl>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
