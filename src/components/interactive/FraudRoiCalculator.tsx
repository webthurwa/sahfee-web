"use client";

import { useState } from "react";

export function FraudRoiCalculator() {
  const [monthlyListings, setMonthlyListings] = useState(150000);
  const [avgTicketUsd, setAvgTicketUsd] = useState(420);
  const [fraudRatePct, setFraudRatePct] = useState(1.2);

  // Conservative estimate: Sahfee catches ~82% of stolen/reposted photo deposit scams
  const monthlyScamListings = Math.round(
    monthlyListings * (fraudRatePct / 100)
  );
  const preventedScamsPerYear = Math.round(monthlyScamListings * 12 * 0.82);
  const annualFraudPreventedUsd = Math.round(
    preventedScamsPerYear * avgTicketUsd * 0.35
  );
  const annualSupportHoursSaved = Math.round(preventedScamsPerYear * 0.4);

  return (
    <div className="rounded-3xl border border-white/12 bg-[#0c0c12] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Interactive ROI Estimator
          </p>
          <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Estimate Your Marketplace Fraud Savings
          </h3>
        </div>
        <p className="text-xs text-zinc-400">
          Conservative model assuming 82% stolen-image interception &amp; 35%
          deposit exposure.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="roi-listings" className="font-medium text-zinc-200">
                Monthly New Listings
              </label>
              <span className="font-mono font-semibold text-emerald-400">
                {monthlyListings.toLocaleString()}
              </span>
            </div>
            <input
              id="roi-listings"
              type="range"
              min={10000}
              max={1000000}
              step={10000}
              value={monthlyListings}
              onChange={(e) => setMonthlyListings(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer accent-emerald-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="roi-ticket" className="font-medium text-zinc-200">
                Average Item Value (USD)
              </label>
              <span className="font-mono font-semibold text-emerald-400">
                ${avgTicketUsd.toLocaleString()}
              </span>
            </div>
            <input
              id="roi-ticket"
              type="range"
              min={50}
              max={5000}
              step={50}
              value={avgTicketUsd}
              onChange={(e) => setAvgTicketUsd(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer accent-emerald-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="roi-rate" className="font-medium text-zinc-200">
                Estimated Photo-Hijack / Scam Rate
              </label>
              <span className="font-mono font-semibold text-emerald-400">
                {fraudRatePct.toFixed(1)}%
              </span>
            </div>
            <input
              id="roi-rate"
              type="range"
              min={0.2}
              max={5.0}
              step={0.1}
              value={fraudRatePct}
              onChange={(e) => setFraudRatePct(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer accent-emerald-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
            <p className="text-xs font-medium text-emerald-200">
              Projected Annual Buyer Fraud Prevented
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-white sm:text-3xl">
              ${annualFraudPreventedUsd.toLocaleString()}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">Scam Listings Blocked / Yr</p>
              <p className="mt-1 font-mono text-xl font-bold text-white">
                {preventedScamsPerYear.toLocaleString()}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">Trust &amp; Safety Hrs Saved</p>
              <p className="mt-1 font-mono text-xl font-bold text-white">
                {annualSupportHoursSaved.toLocaleString()} hrs
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
