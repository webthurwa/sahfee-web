"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BASE_PATH, SITE } from "@/lib/site";

type ShowcaseStateId = "verified" | "stolen" | "sold";

interface ShowcaseState {
  id: ShowcaseStateId;
  label: string;
  statusLabel: string;
  headline: string;
  subline: string;
  listingMeta: string;
  specLine: string;
  tone: "emerald" | "red" | "amber";
}

const STATES: ShowcaseState[] = [
  {
    id: "verified",
    label: "Real Photo",
    statusLabel: "Live Check Passed · Verified in 2 ms",
    headline: "Clean photo. Zero badges stamped on it.",
    subline:
      "Taken live by @maya_studio. Because Sahfee never puts stickers on photos, scammers can't Photoshop one—buyers tap to verify the invisible proof directly.",
    listingMeta: 'MacBook Pro 16" M4 Max · $2,690',
    specLine: "Ed25519 signature · Invisible JPEG receipt · Verified on tap",
    tone: "emerald",
  },
  {
    id: "stolen",
    label: "Stolen Copy",
    statusLabel: "Blocked at Upload · 97% Visual Match",
    headline: "Stopped before any buyer ever sees it.",
    subline:
      "Even after cropping and wiping hidden file info, Sahfee catches @quick_deals_99's stolen screenshot automatically at upload and blocks the fake post.",
    listingMeta: "Blocked fake post · $1,150 MUST GO TODAY",
    specLine: "64-bit DCT pHash · Automatic upload gate · 7 ms lookup",
    tone: "red",
  },
  {
    id: "sold",
    label: "Delivered / Sold",
    statusLabel: "Ownership Transferred · Old Seller Revoked",
    headline: "Hand over in person or via courier.",
    subline:
      "Lock items In Transit while shipping so they can't be double-sold. Finalize ownership with a 6-digit buyer delivery PIN, carrier delivery webhook, or in-person QR scan.",
    listingMeta: "Delivered · Now owned by @jordan_buys",
    specLine: "In-transit lock · Salted 6-digit buyer PIN / escrow webhook / QR",
    tone: "amber",
  },
];

export function ProofSandbox() {
  const [activeId, setActiveId] = useState<ShowcaseStateId>("verified");
  const active = STATES.find((s) => s.id === activeId) ?? STATES[0];

  const statusTone = {
    emerald: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
    red: "text-red-300 border-red-500/35 bg-red-500/10",
    amber: "text-amber-200 border-amber-500/30 bg-amber-500/10",
  }[active.tone];

  const dotTone = {
    emerald: "bg-emerald-400",
    red: "bg-red-400",
    amber: "bg-amber-400",
  }[active.tone];

  return (
    <section
      aria-label="Sahfee visual product showcase"
      className="mx-auto max-w-4xl"
    >
      {/* Minimal segmented control */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="See how Sahfee handles each photo state"
          className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] p-1 backdrop-blur-md"
        >
          {STATES.map((state) => {
            const isSelected = state.id === active.id;
            return (
              <button
                key={state.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(state.id)}
                className={`min-h-[38px] rounded-full px-4 text-xs font-semibold transition-all sm:px-5 sm:text-sm ${
                  isSelected
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {state.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean photo frame (zero badges stamped on the photo) + live check panel below */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-5 overflow-hidden rounded-3xl border border-white/12 bg-[#0b0b10] shadow-2xl shadow-black/70"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 sm:aspect-[16/9]">
          <Image
            src={`${BASE_PATH}/images/demo-macbook.jpg`}
            alt="Clean unwatermarked MacBook Pro marketplace photo with zero badges stamped on the image"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className={`object-cover transition-all duration-500 ${
              active.id === "stolen"
                ? "scale-[1.12] -translate-x-2 brightness-[0.65] contrast-110"
                : active.id === "sold"
                  ? "scale-[1.01] brightness-[0.85]"
                  : "scale-100 brightness-100"
            }`}
          />

          {/* Subtle screenshot crop outline ONLY in Stolen Copy mode to illustrate cropping */}
          {active.id === "stolen" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-2xl border-2 border-dashed border-red-400/75 sm:inset-6"
            />
          )}
        </div>

        {/* Live Verification Result Panel — cleanly OUTSIDE the photo */}
        <div className="border-t border-white/10 bg-[#0b0b10] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${statusTone}`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${dotTone}`}
                aria-hidden="true"
              />
              <span>{active.statusLabel}</span>
            </span>
            <span className="text-xs font-medium text-zinc-400">
              {active.listingMeta}
            </span>
          </div>

          <h2 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {active.headline}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {active.subline}
          </p>
        </div>

        {/* Quiet footer strip: technical whisper for judges/devs + Demo Store CTA */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 bg-[#08080c] px-5 py-3.5 sm:flex-row sm:items-center sm:px-7">
          <Link
            href="/developers"
            className="inline-flex items-center gap-2 font-mono text-[11px] text-zinc-400 transition-colors hover:text-emerald-300"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${dotTone}`} aria-hidden="true" />
            <span>{active.specLine}</span>
          </Link>

          <a
            href={SITE.marketplaceDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300 sm:text-sm"
          >
            <span>Try Checking Photos in Live Demo</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
