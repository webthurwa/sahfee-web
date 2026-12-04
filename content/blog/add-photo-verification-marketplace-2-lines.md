---
title: "Adding Live Photo Verification to Any Marketplace in 2 Lines of HTML"
description: "A practical engineering guide to embedding Sahfee's MIT-licensed <sahfee-badge> Web Component and verifying Ed25519 photo proofs offline with @sahfee/sdk."
directAnswer: "Any marketplace or classifieds site can display cryptographically verified live-photo badges in under 5 minutes by adding two lines of HTML with Sahfee's MIT-licensed <sahfee-badge> Web Component. For backend ingestion and automated fraud screening, teams can verify proofs offline via WebCrypto using @sahfee/sdk and standard Ed25519 JWKS keys."
publishedAt: "2026-12-04"
updatedAt: "2026-12-04"
author: "Sahfee Engineering"
authorRole: "Developer Experience Team"
category: "Guides"
tags:
  - web-components
  - marketplace-integration
  - sdk
  - ed25519
  - open-source
featured: true
faqs:
  - question: "Does embedding <sahfee-badge> require React, Vue, or a specific frontend framework?"
    answer: "No. <sahfee-badge> is a standards-based Web Component with zero framework dependencies. It works identically inside Next.js, Rails, Laravel, Django, Shopify, WordPress, or plain static HTML."
  - question: "Is @sahfee/widget free to use inside a closed-source commercial marketplace?"
    answer: "Yes. Both @sahfee/widget (<sahfee-badge>), @sahfee/sdk, embed.js, and the OpenAPI specification are MIT-licensed specifically so proprietary and open-source marketplaces can integrate them without licensing friction."
  - question: "Can we point <sahfee-badge> at our own self-hosted Sahfee instance?"
    answer: "Yes. Simply pass api-base=\"https://your-sahfee-host.example.com\" on the <sahfee-badge> element to fetch proofs from your self-hosted or Private VPC deployment."
---

## How do you embed a Sahfee verification badge on a listing page?

Add two lines of standard HTML to your listing template—one deferred script tag and one `<sahfee-badge>` custom element referencing the seller's proof ID. The widget renders a crisp, accessible traffic-light trust card showing live capture status, timestamp, and custody state.

```html
<script src="https://sahfee.tech/embed.js" defer></script>
<sahfee-badge proof-id="shf_8f2a9c41" theme="dark"></sahfee-badge>
```

Because `<sahfee-badge>` uses Shadow DOM isolation, it will never clash with your marketplace's CSS framework or layout styles.

### Supported Widget Attributes

| Attribute | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `proof-id` | Yes | — | The Sahfee proof identifier (e.g., `shf_8f2a9c41`). |
| `theme` | No | `dark` | Visual theme (`dark` or `light`). |
| `api-base` | No | `https://sahfee.tech` | Base URL for self-hosted or Enterprise VPC deployments. |

## How do you verify Sahfee proofs offline in your backend or edge worker?

If you operate a high-traffic marketplace, you should never block page rendering on a synchronous third-party API call. With `@sahfee/sdk` (MIT-licensed), your servers cache Sahfee's public Ed25519 JWKS from `/.well-known/sahfee-keys.json` and verify proof receipts locally in ~2 milliseconds:

```typescript
import {
  SahfeeClient,
  verifyProofOffline,
  extractProofFromJpeg,
} from "@sahfee/sdk";

const client = new SahfeeClient({ baseUrl: "https://sahfee.tech" });
const { keys } = await client.fetchPublicKeys();

// 1. Verify directly from an uploaded seller JPEG
const extractedProof = extractProofFromJpeg(uploadedJpegUint8Array);
if (extractedProof) {
  const isAuthentic = await verifyProofOffline(extractedProof, keys[0]);
  console.log("Offline Ed25519 valid:", isAuthentic);
}
```

## How do you automatically flag stolen screenshots at upload time?

When a listing photo arrives without embedded metadata (for example, a screenshot or recompressed social photo), call `POST /api/v1/verify` from your upload pipeline:

```bash
curl -X POST https://sahfee.tech/api/v1/verify \
  -H "Content-Type: application/json" \
  -d '{ "imageBase64": "<base64-listing-photo>" }'
```

If the 64-bit DCT perceptual hash matches an existing proof owned by another seller—or an item reported stolen—your moderation queue receives the exact `proofId`, Hamming distance, and custody state so you can quarantine the ghost listing before any buyer is harmed.

## Ready to deploy in your staging environment?

- Self-host the open-source core locally in 30 seconds via our [Developer Docs](/developers).
- Need multi-region pHash scaling, custom webhooks, or a Private VPC deployment? [Book an Enterprise Pilot](/enterprise#pilot-form).
