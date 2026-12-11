---
title: "Adding Live Photo Verification to Any Marketplace in 2 Lines of HTML"
description: "A practical engineering guide to blocking stolen listing photos at upload via POST /api/v1/verify, verifying Ed25519 proofs offline with @sahfee/sdk, and adding a tap-to-verify listing control without fakeable photo stickers."
directAnswer: "Marketplaces stop photo scams best with two layers: automatically blocking stolen or cropped photos at upload time via POST /api/v1/verify (64-bit DCT pHash), and giving buyers a clickable tap-to-verify check outside the photo using Sahfee's free commercial @sahfee/widget and @sahfee/sdk—never stamping fakeable badges onto images."
publishedAt: "2026-12-04"
updatedAt: "2026-12-08"
author: "Sahfee Engineering"
authorRole: "Developer Experience Team"
category: "Guides"
tags:
  - web-components
  - marketplace-integration
  - sdk
  - ed25519
  - photo-verification
featured: true
faqs:
  - question: "Does embedding <sahfee-badge> require React, Vue, or a specific frontend framework?"
    answer: "No. <sahfee-badge> is a standards-based Web Component with zero framework dependencies. It works identically inside Next.js, Rails, Laravel, Django, Shopify, WordPress, or plain static HTML."
  - question: "Is @sahfee/widget free to use inside a commercial marketplace?"
    answer: "Yes. Both @sahfee/widget (<sahfee-badge>), embed.js, live buyer verification checks, and the @sahfee/sdk offline verification library are completely free for commercial marketplaces with zero per-check fees."
  - question: "Can we point <sahfee-badge> at our own Enterprise Private Cloud Sahfee instance?"
    answer: "Yes. Simply pass api-base=\"https://your-sahfee-host.example.com\" on the <sahfee-badge> element to fetch proofs from your Enterprise Private VPC or self-hosted deployment."
---

## How do you add a tap-to-verify control on a listing page (without badges on photos)?

Sahfee never stamps visual badges or watermarks onto listing photos—because scammers can Photoshop a static badge onto any stolen image. Instead, combine automatic upload-time blocking with a clickable `<sahfee-badge>` tap-to-verify control rendered **outside** the photo in your listing template so buyers can inspect live capture status, timestamp, and ownership history directly from Sahfee.

```html
<!-- Render outside the photo so sellers cannot spoof it -->
<script src="https://webthurwa.github.io/sahfee/embed.js" defer></script>
<sahfee-badge proof-id="shf_8f2a9c41" theme="dark"></sahfee-badge>
```

Because `<sahfee-badge>` uses Shadow DOM isolation, it will never clash with your marketplace's CSS framework or layout styles.

### Supported Widget Attributes

| Attribute | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `proof-id` | Yes | — | The Sahfee proof identifier (e.g., `shf_8f2a9c41`). |
| `theme` | No | `dark` | Visual theme (`dark` or `light`). |
| `api-base` | No | Script origin | Base URL for your self-hosted Sahfee server instance. |

## How do you verify Sahfee proofs offline in your backend or edge worker?

If you operate a high-traffic marketplace, you should never block page rendering on a synchronous third-party API call. With `@sahfee/sdk` (free for commercial use), your servers cache Sahfee's public Ed25519 JWKS from `/.well-known/sahfee-keys.json` and verify proof receipts locally in ~2 milliseconds:

```typescript
import {
  SahfeeClient,
  verifyProofOffline,
  extractProofFromJpeg,
} from "@sahfee/sdk";

const client = new SahfeeClient({ baseUrl: "https://your-sahfee-server.example.com" });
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
curl -X POST https://your-sahfee-server.example.com/api/v1/verify \
  -H "Content-Type: application/json" \
  -d '{ "imageDataUrl": "data:image/jpeg;base64,...", "pHash": "<16-hex-dct-phash>" }'
```

If the 64-bit DCT perceptual hash matches an existing proof owned by another seller—or an item reported stolen—your moderation queue receives the exact `proofId`, Hamming distance, and custody state so you can quarantine the ghost listing before any buyer is harmed. And for clean unverified desktop uploads, call `POST /api/v1/sessions` to display a 5-second Phone QR Handoff so sellers can verify physical possession via the native Sahfee Android app without re-uploading.

## Ready to deploy in your staging environment?

- Try the full upload-blocking & tap-to-verify flow in our [Live Marketplace Demo](https://webthurwa.github.io/sahfee-marketplace-demo/).
- Start free on Sahfee Cloud (up to 1,000 verified listing photos/month + free commercial widget) via our [Developer Docs](/developers) and [Pricing](/pricing).
- Need multi-region pHash scaling, custom webhooks, or an Enterprise Private VPC deployment? [Book an Enterprise Pilot](/enterprise#pilot-form).
