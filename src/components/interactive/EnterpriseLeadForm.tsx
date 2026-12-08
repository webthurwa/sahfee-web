"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";
import { SITE } from "@/lib/site";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  company?: string;
  notes?: string;
}

const MARKETPLACE_TYPES = [
  { value: "p2p-classifieds", label: "P2P Classifieds / Local Marketplace" },
  { value: "resale-platform", label: "Authenticated Resale / Luxury / Tech" },
  { value: "vertical-marketplace", label: "Vertical Marketplace (Autos, Rentals, etc.)" },
  { value: "insurance-claims", label: "Insurance Claims & Asset Verification" },
  { value: "escrow-payments", label: "Escrow / P2P Payments Platform" },
  { value: "other", label: "Other Platform" },
] as const;

const MONTHLY_LISTINGS = [
  { value: "under-10k", label: "Under 10,000 listings / month" },
  { value: "10k-100k", label: "10,000 – 100,000 listings / month" },
  { value: "100k-1m", label: "100,000 – 1,000,000 listings / month" },
  { value: "over-1m", label: "Over 1,000,000 listings / month" },
] as const;

const USE_CASES = [
  { value: "badge-integration", label: "Free Tier & Embeddable Widget ($0/mo)" },
  { value: "managed-cloud", label: "Managed Cloud — Pro ($49/mo) or Growth ($249/mo)" },
  { value: "enterprise-vpc", label: "Enterprise Private Cloud / Self-Hosted VPC" },
  { value: "commercial-license", label: "Custom Enterprise / High-Volume Agreement" },
  { value: "partnership", label: "Strategic Partnership / Investment / Award" },
] as const;

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function EnterpriseLeadForm({
  defaultUseCase = "managed-cloud",
}: {
  defaultUseCase?: string;
}) {
  const pathname = usePathname();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [marketplaceType, setMarketplaceType] = useState("p2p-classifieds");
  const [monthlyListings, setMonthlyListings] = useState("10k-100k");
  const [useCase, setUseCase] = useState(
    USE_CASES.some((item) => item.value === defaultUseCase)
      ? defaultUseCase
      : "managed-cloud"
  );
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(trimmedEmail) || trimmedEmail.length > 254) {
      next.email = "Please enter a valid work email address.";
    }
    if (trimmedCompany.length < 1 || trimmedCompany.length > 160) {
      next.company = "Please enter your company or marketplace name.";
    }
    if (notes.length > 2000) {
      next.notes = "Notes must be under 2,000 characters.";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setErrorMessage("");

    const safePath = /^\/[a-zA-Z0-9/_-]*$/.test(pathname) ? pathname : "/enterprise";
    const payload = {
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      marketplaceType,
      monthlyListings,
      useCase,
      notes: notes.trim(),
      sourcePath: safePath,
    };

    try {
      let persisted = false;

      // 1. Write directly to write-only Firestore dropbox (protected by firestore.rules)
      try {
        const db = getFirebaseDb();
        await addDoc(collection(db, "enterprise_leads"), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        persisted = true;
      } catch {
        // Fallback to server route if Firestore rules/network aren't deployed yet
      }

      // 2. Also notify server route for optional Slack/Resend alerts
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok || persisted) {
        setStatus("success");
        setName("");
        setEmail("");
        setCompany("");
        setNotes("");
      } else {
        throw new Error("Unable to submit your request right now.");
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        `We couldn't submit your request automatically. Please retry or email ${SITE.enterpriseEmail} directly.`
      );
    }
  }

  if (status === "success") {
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
          Pilot Request Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-200">
          Thank you for reaching out to Sahfee. Our engineering team reviews
          every marketplace pilot inquiry personally and will respond within one
          business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-medium text-white hover:bg-white/10"
        >
          Submit another inquiry
        </button>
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
            Your Name <span className="text-emerald-400">*</span>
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
            placeholder="Alex Rivera"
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
            htmlFor="lead-email"
            className="block text-sm font-medium text-zinc-200"
          >
            Work Email <span className="text-emerald-400">*</span>
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "lead-email-error" : undefined}
            placeholder="alex@marketplace.com"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#07070b] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400"
          />
          {errors.email && (
            <p id="lead-email-error" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lead-company"
            className="block text-sm font-medium text-zinc-200"
          >
            Company / Marketplace <span className="text-emerald-400">*</span>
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

        <div>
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
            onChange={(e) => setUseCase(e.target.value)}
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
          placeholder="Tell us about your listing upload pipeline, fraud pain points, or target launch timeline..."
          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07070b] p-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400"
        />
        {errors.notes && (
          <p id="lead-notes-error" className="mt-1.5 text-xs text-red-400">
            {errors.notes}
          </p>
        )}
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-zinc-400">
          Zero spam. Your details are kept strictly confidential and used only
          for pilot onboarding.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Request Enterprise Pilot</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
