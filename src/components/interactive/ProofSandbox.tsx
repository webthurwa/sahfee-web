"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRightLeft,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { SITE } from "@/lib/site";

type ShowcaseStateId = "verified" | "stolen" | "sold";

interface ShowcaseState {
  id: ShowcaseStateId;
  label: string;
  badgeText: string;
  headline: string;
  subline: string;
  priceTag: string;
  specLine: string;
  tone: "emerald" | "red" | "amber";
}

const STATES: ShowcaseState[] = [
  {
    id: "verified",
    label: "Real Photo",
    badgeText: "Verified Live Photo · 2m ago",
    headline: "Clean photos. Invisible proof inside.",
    subline:
      "Taken live by @maya_studio. Zero ugly watermarks — verified automatically in 2 ms.",
    priceTag: 'MacBook Pro 16" M4 Max · $2,690',
    specLine: "Ed25519 signature · Invisible JPEG receipt · 2 ms offline",
    tone: "emerald",
  },
  {
    id: "stolen",
    label: "Stolen Copy",
    badgeText: "Blocked · Stolen Photo (97% match)",
    headline: "Crop it. Screenshot it. Still caught.",
    subline:
      "Even after cropping and wiping hidden file info, Sahfee blocks @quick_deals_99 before any buyer loses a deposit.",
    priceTag: "Fake listing · $1,150 MUST GO TODAY",
    specLine: "64-bit DCT pHash · 2/64 bit diff · 7 ms lookup",
    tone: "red",
  },
  {
    id: "sold",
    label: "Sold",
    badgeText: "Ownership Transferred",
    headline: "One QR scan hands it to the buyer.",
    subline:
      "Passed from @maya_studio to @jordan_buys at pickup. Old listing photos can never be reused.",
    priceTag: "Sold · Now owned by @jordan_buys",
    specLine: "Single-use QR transfer · Previous seller revoked",
    tone: "amber",
  },
];

export function ProofSandbox() {
  const [activeId, setActiveId] = useState<ShowcaseStateId>("verified");
  const active = STATES.find((s) => s.id === activeId) ?? STATES[0];

  const badgeTone = {
    emerald:
      "border-emerald-400/45 bg-zinc-950/80 text-emerald-300 shadow-emerald-500/10",
    red: "border-red-400/55 bg-red-950/90 text-red-200 shadow-red-500/20",
    amber:
      "border-amber-400/50 bg-zinc-950/85 text-amber-200 shadow-amber-500/10",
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
      {/* Apple-style minimal segmented control */}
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

      {/* Single sleek full-bleed photo frame */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-5 overflow-hidden rounded-3xl border border-white/12 bg-[#0b0b10] shadow-2xl shadow-black/70"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 sm:aspect-[16/9]">
          <Image
            src="/images/demo-macbook.jpg"
            alt="MacBook Pro marketplace listing photo demonstrating Sahfee verification"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className={`object-cover transition-all duration-500 ${
              active.id === "stolen"
                ? "scale-[1.12] -translate-x-2 brightness-[0.62] contrast-110"
                : active.id === "sold"
                  ? "scale-[1.01] brightness-[0.82]"
                  : "scale-100 brightness-100"
            }`}
          />

          {/* Subtle screenshot crop dashed frame when demonstrating Stolen Copy */}
          {active.id === "stolen" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-2xl border-2 border-dashed border-red-400/70 sm:inset-6"
            />
          )}

          {/* Subtle bottom gradient for razor-sharp caption legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/25"
          />

          {/* Floating live Sahfee badge pill */}
          <div className="absolute left-4 top-4 right-4 flex flex-wrap items-center justify-between gap-2 sm:left-6 sm:right-6 sm:top-6">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-lg backdrop-blur-md transition-colors sm:text-sm ${badgeTone}`}
            >
              {active.tone === "emerald" ? (
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : active.tone === "red" ? (
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <ArrowRightLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{active.badgeText}</span>
            </span>

            <span className="hidden rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-md sm:inline-flex">
              {active.priceTag}
            </span>
          </div>

          {/* Crisp two-line Apple caption at bottom of the photo */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-3xl">
              {active.headline}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
              {active.subline}
            </p>
          </div>
        </div>

        {/* Quiet footer strip: technical whisper for judges/devs + Demo Store CTA */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 bg-[#08080c] px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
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
            <span>Explore Live Demo Store</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
