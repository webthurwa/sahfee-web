"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, Copy, Check } from "lucide-react";
import { SITE } from "@/lib/site";

interface FieldErrors {
  name?: string;
  company?: string;
  notes?: string;
}

const MARKETPLACE_TYPES = [
  { value: "p2p-classifieds", label: "P2P Classifieds / Local Marketplace" },
  { value: "resale-platform", label: "Authenticated Resale / Luxury / Tech" },
  { value: "vertical-marketplace", label: "Vertical Marketplace (Autos, Rentals, etc.)" },
  { value: "insurance-claims", label: "Insurance Claims & Asset Verification" },
  { value: "escrow-payments", label: "Escrow / P2P Payments Platform" },
  { value: "other", label: "Other Platform / Community" },
] as const;

const MONTHLY_LISTINGS = [
  { value: "under-10k", label: "Under 10,000 listings / month" },
  { value: "10k-100k", label: "10,000 – 100,000 listings / month" },
  { value: "100k-1m", label: "100,000 – 1,000,000 listings / month" },
  { value: "over-1m", label: "Over 1,000,000 listings / month" },
] as const;

const USE_CASES = [
  { value: "badge-integration", label: "MIT Widget & Offline SDK Integration ($0)" },
  { value: "self-hosted", label: "Self-Hosted Docker / GHCR Deployment (AGPL-3.0)" },
  { value: "enterprise-vpc", label: "Private VPC / Custom Storage Adapter" },
  { value: "commercial-license", label: "Commercial License Inquiry (Non-AGPL)" },
  { value: "partnership", label: "Community / Research Partnership" },
] as const;

export function EnterpriseLeadForm({
  defaultUseCase = "self-hosted",
}: {
  defaultUseCase?: string;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [marketplaceType, setMarketplaceType] = useState("p2p-classifieds");
  const [monthlyListings, setMonthlyListings] = useState("10k-100k");
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);
  const queryPlan = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("plan"),
    () => null
  );
  const resolvedDefault =
    queryPlan && USE_CASES.some((item) => item.value === queryPlan)
      ? queryPlan
      : USE_CASES.some((item) => item.value === defaultUseCase)
        ? defaultUseCase
        : "self-hosted";
  const useCase = selectedUseCase ?? resolvedDefault;
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [generatedBody, setGeneratedBody] = useState("");
  const [copied, setCopied] = useState(false);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedCompany = company.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      next.name = "Please enter your name or GitHub handle (at least 2 characters).";
    }
    if (trimmedCompany.length < 1 || trimmedCompany.length > 160) {
      next.company = "Please enter your project, community, or marketplace name.";
    }
    if (notes.length > 2000) {
      next.notes = "Notes must be under 2,000 characters.";
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const useCaseLabel =
      USE_CASES.find((u) => u.value === useCase)?.label ?? useCase;
    const typeLabel =
      MARKETPLACE_TYPES.find((t) => t.value === marketplaceType)?.label ??
      marketplaceType;
    const volumeLabel =
      MONTHLY_LISTINGS.find((v) => v.value === monthlyListings)?.label ??
      monthlyListings;

    const title = `[Deployment / License] ${company.trim()} — ${useCaseLabel}`;
    const body = [
      `### Contact`,
      `- **Name / Handle:** ${name.trim()}`,
      `- **Organization / Marketplace:** ${company.trim()}`,
      `- **Category:** ${typeLabel}`,
      `- **Monthly Volume:** ${volumeLabel}`,
      `- **Deployment Interest:** ${useCaseLabel}`,
      ``,
      `### Goals & Notes`,
      notes.trim() || "(No additional notes provided)",
    ].join("\n");

    const issueUrl = `${SITE.issuesUrl}/new?title=${encodeURIComponent(
      title
    )}&body=${encodeURIComponent(body)}`;

    setGeneratedBody(body);
    setGeneratedUrl(issueUrl);
    window.open(issueUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopy() {
    if (!generatedBody) return;
    try {
      await navigator.clipboard.writeText(generatedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  if (generatedUrl) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center sm:p-10"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-white">
          GitHub Inquiry Ready
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-200">
          We prepared a pre-filled GitHub issue with your deployment summary.
          Submit it directly on GitHub—zero email or third-party trackers.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={generatedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
          >
            <span>Open Pre-Filled GitHub Issue</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-medium text-white hover:bg-white/10"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setGeneratedUrl(null)}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-medium text-zinc-200 hover:bg-white/10"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/12 bg-[#0c0c12] p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="lead-name"
            className="block text-sm font-medium text-zinc-200"
          >
            Your Name or GitHub Handle <span className="text-emerald-400">*</span>
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "lead-name-error" : undefined}
            placeholder="@alexrivera"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#07070b] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400"
          />
          {errors.name && (
            <p id="lead-name-error" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lead-company"
            className="block text-sm font-medium text-zinc-200"
          >
            Project / Marketplace <span className="text-emerald-400">*</span>
          </label>
          <input
            id="lead-company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "lead-company-error" : undefined}
            placeholder="Acme Classifieds"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#07070b] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400"
          />
          {errors.company && (
            <p id="lead-company-error" className="mt-1.5 text-xs text-red-400">
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lead-type"
            className="block text-sm font-medium text-zinc-200"
          >
            Platform Category
          </label>
          <select
            id="lead-type"
            name="marketplaceType"
            value={marketplaceType}
            onChange={(e) => setMarketplaceType(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#07070b] px-3.5 text-sm text-white focus:border-emerald-400"
          >
            {MARKETPLACE_TYPES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="lead-volume"
            className="block text-sm font-medium text-zinc-200"
          >
            Monthly Listing Volume
          </label>
          <select
            id="lead-volume"
            name="monthlyListings"
            value={monthlyListings}
            onChange={(e) => setMonthlyListings(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#07070b] px-3.5 text-sm text-white focus:border-emerald-400"
          >
            {MONTHLY_LISTINGS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="lead-use-case"
            className="block text-sm font-medium text-zinc-200"
          >
            Deployment Interest
          </label>
          <select
            id="lead-use-case"
            name="useCase"
            value={useCase}
            onChange={(e) => setSelectedUseCase(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#07070b] px-3.5 text-sm text-white focus:border-emerald-400"
          >
            {USE_CASES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="lead-notes"
          className="block text-sm font-medium text-zinc-200"
        >
          Integration Goals &amp; Fraud Challenges{" "}
          <span className="text-zinc-500">(optional)</span>
        </label>
        <textarea
          id="lead-notes"
          name="notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? "lead-notes-error" : undefined}
          placeholder="Tell us about your listing upload pipeline, self-hosting setup, or storage adapter needs..."
          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07070b] p-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400"
        />
        {errors.notes && (
          <p id="lead-notes-error" className="mt-1.5 text-xs text-red-400">
            {errors.notes}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-zinc-400">
          Opens a pre-filled issue on{" "}
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 underline underline-offset-2"
          >
            github.com/webthurwa/sahfee
          </a>
          . No server or email required.
        </p>
        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 sm:w-auto"
        >
          <span>Open Inquiry on GitHub</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
