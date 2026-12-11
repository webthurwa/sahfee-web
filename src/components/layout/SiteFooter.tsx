import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#07070b]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-bold text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{SITE.brand}</span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400">
              Prove seller photos are real, catch stolen screenshots
              automatically, and transfer item ownership with a quick QR scan.
            </p>
            <p className="text-xs text-zinc-400">
              Built on open web standards &mdash; independently verifiable
              offline via{" "}
              <Link
                href="/security"
                className="text-zinc-300 underline underline-offset-2 hover:text-white"
              >
                public Ed25519 JWKS
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href={SITE.marketplaceDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Live Marketplace Demo
                </a>
              </li>
              <li>
                <a href={SITE.liveCaptureUrl} className="hover:text-white">
                  Live Anchor Capture App
                </a>
              </li>
              <li>
                <a href={SITE.liveVerifyUrl} className="hover:text-white">
                  Verify a Listing Photo
                </a>
              </li>
              <li>
                <Link href="/enterprise" className="hover:text-white">
                  Enterprise &amp; Marketplaces
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white">
                  Pricing &amp; Plans
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Developers
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/developers" className="hover:text-white">
                  Free Widget &amp; SDK Guide
                </Link>
              </li>
              <li>
                <Link href="/developers#offline-sdk" className="hover:text-white">
                  Offline Verification SDK
                </Link>
              </li>
              <li>
                <Link href="/developers#api-endpoints" className="hover:text-white">
                  REST API v1 Reference
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-white">
                  Ed25519 &amp; JWKS Model
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Sahfee
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Blog &amp; Anti-Fraud Guides
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-white">
                  Security &amp; Threat Model
                </Link>
              </li>
              <li>
                <Link href="/enterprise#pilot-form" className="hover:text-white">
                  Book Enterprise Pilot
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE.brand} Contributors. Open-source (AGPL-3.0-only
            server &middot; MIT SDK, widget &amp; docs).
          </p>
          <p>
            Maintained on{" "}
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-200 underline underline-offset-2 hover:text-emerald-400"
            >
              GitHub
            </a>{" "}
            &middot;{" "}
            <a
              href={SITE.securityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-200 underline underline-offset-2 hover:text-emerald-400"
            >
              Security Advisories
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
