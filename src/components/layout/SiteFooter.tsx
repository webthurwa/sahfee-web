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
              Built on open web standards.{" "}
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 underline underline-offset-2 hover:text-white"
              >
                Inspect on GitHub
              </a>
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
                <a href={SITE.liveDemoUrl} className="hover:text-white">
                  Standalone Camera App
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
                  Pricing &amp; Licensing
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
                  2-Line Widget &amp; SDK Guide
                </Link>
              </li>
              <li>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={SITE.openApiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  OpenAPI 3.1 Specification
                </a>
              </li>
              <li>
                <a href={SITE.jwksUrl} className="hover:text-white">
                  Public Ed25519 JWKS
                </a>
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
            &copy; {year} {SITE.brand}. All rights reserved. Built for the open
            web.
          </p>
          <p>
            Enterprise inquiries:{" "}
            <a
              href={`mailto:${SITE.enterpriseEmail}`}
              className="text-zinc-200 underline underline-offset-2 hover:text-emerald-400"
            >
              {SITE.enterpriseEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
