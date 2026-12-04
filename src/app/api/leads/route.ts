import { NextResponse } from "next/server";

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const ALLOWED_TYPES = new Set([
  "p2p-classifieds",
  "resale-platform",
  "vertical-marketplace",
  "insurance-claims",
  "escrow-payments",
  "other",
]);

const ALLOWED_LISTINGS = new Set([
  "under-10k",
  "10k-100k",
  "100k-1m",
  "over-1m",
]);

const ALLOWED_USE_CASES = new Set([
  "managed-cloud",
  "enterprise-vpc",
  "commercial-license",
  "badge-integration",
  "partnership",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const marketplaceType =
      typeof body.marketplaceType === "string" ? body.marketplaceType : "";
    const monthlyListings =
      typeof body.monthlyListings === "string" ? body.monthlyListings : "";
    const useCase = typeof body.useCase === "string" ? body.useCase : "";
    const notes = typeof body.notes === "string" ? body.notes.trim() : "";
    const sourcePath =
      typeof body.sourcePath === "string" &&
      /^\/[a-zA-Z0-9/_-]*$/.test(body.sourcePath)
        ? body.sourcePath
        : "/enterprise";

    if (
      name.length < 2 ||
      name.length > 120 ||
      !EMAIL_RE.test(email) ||
      email.length > 254 ||
      company.length < 1 ||
      company.length > 160 ||
      !ALLOWED_TYPES.has(marketplaceType) ||
      !ALLOWED_LISTINGS.has(monthlyListings) ||
      !ALLOWED_USE_CASES.has(useCase) ||
      notes.length > 2000
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid lead submission payload." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.ENTERPRISE_LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `New Sahfee Enterprise Lead: ${name} (${company} - ${email}) | ${useCase} | ${monthlyListings}`,
          lead: {
            name,
            email,
            company,
            marketplaceType,
            monthlyListings,
            useCase,
            notes,
            sourcePath,
            receivedAt: new Date().toISOString(),
          },
        }),
      }).catch(() => {
        // Non-blocking: lead is also persisted directly in Firestore
      });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process request." },
      { status: 400 }
    );
  }
}
