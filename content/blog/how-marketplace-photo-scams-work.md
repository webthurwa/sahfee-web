---
title: "How Marketplace Photo Scams Work (And How Cryptographic + pHash Proofs Stop Them)"
description: "An inside look at how scammers hijack photos on Facebook Marketplace, Craigslist, and OfferUp to steal deposits—and how Sahfee combines Ed25519 signing with 64-bit perceptual hashing to stop them."
directAnswer: "Marketplace photo scams happen when fraudsters download photos from a legitimate listing, repost the item at a discount, and vanish after collecting buyer deposits. Sahfee stops image hijacking by signing live-captured photos with Ed25519 and indexing a 64-bit perceptual hash (pHash), allowing buyers and marketplaces to verify true custody in under 5 seconds—even after screenshots or EXIF stripping."
publishedAt: "2026-12-04"
updatedAt: "2026-12-08"
author: "Sahfee Engineering"
authorRole: "Trust & Cryptography Team"
category: "Fraud Prevention"
tags:
  - marketplace-fraud
  - photo-verification
  - perceptual-hashing
  - facebook-marketplace
  - anti-scam
featured: true
faqs:
  - question: "What is a ghost listing photo scam on peer-to-peer marketplaces?"
    answer: "A ghost listing scam occurs when a scammer copies genuine product photos from an honest seller's listing, posts them under a fake account at an unusually low price, and pressures buyers to send a deposit via Zelle, Cash App, or bank transfer for an item the scammer never possessed."
  - question: "Why don't standard reverse image searches catch all stolen marketplace photos?"
    answer: "General web search engines rarely index private Facebook Marketplace groups, ephemeral local classifieds, or newly uploaded photos fast enough. Sahfee indexes a 64-bit DCT perceptual hash at the moment of live capture, enabling millisecond matching even on brand-new listings."
  - question: "How fast can a buyer verify a listing photo with Sahfee?"
    answer: "Verification takes under 5 seconds on mobile web with zero app install. Buyers tap a Sahfee proof link or paste a listing screenshot into a Sahfee verifier to see an immediate green Verified or red Stolen/Mismatch verdict."
---

## How do scammers steal listing photos on peer-to-peer marketplaces?

Scammers scrape or screenshot real product photos from legitimate sellers on Facebook Marketplace, Craigslist, and OfferUp, then repost those exact images under a different city or account at 30%–50% below market value. When eager buyers message them, the scammer demands an immediate "hold deposit" and disappears.

Because the photos look genuinely amateur—taken on a real kitchen counter or driveway—traditional stock-photo detectors fail completely.

### The 3-Step Anatomy of an Image-Hijacking Deposit Scam

1. **Harvesting Authentic Photos:** A legitimate seller posts a clean, well-lit photo of a laptop, camera, e-bike, or sofa they actually own.
2. **Metadata Scrubbing & Reposting:** A scammer saves or screenshots the photo. Uploading it to Facebook Marketplace or WhatsApp automatically strips camera EXIF headers, erasing any naive timestamp or device metadata.
3. **Urgency & Deposit Extraction:** The scammer lists the item at a steep discount, claims *"four other people are coming tonight,"* and asks for a small refundable deposit to hold it. The victim pays—and never sees the item.

## Why do existing marketplace defenses fail against photo hijacking?

Most peer-to-peer platforms rely on post-hoc user reports, visible watermarks, or manual government-ID verification. None of these verify **physical possession of the specific item at listing time** without hurting legitimate sellers.

| Defense Approach | Proves Physical Possession? | Survives Screenshots? | Zero Seller/Buyer Friction? |
| :--- | :--- | :--- | :--- |
| **User Reporting** | No (only acts after victims lose money) | N/A | Yes |
| **Visible Watermarks** | No (easily cropped or AI-inpainted) | Partially | No (ruins photo aesthetics) |
| **Seller ID Verification** | No (compromised/mule accounts pass ID checks) | N/A | No (high onboarding drop-off) |
| **Sahfee (Ed25519 + pHash)** | **Yes (live camera capture proof)** | **Yes (64-bit DCT pHash)** | **Yes (clean photos, sub-1s web check)** |

## How does Sahfee stop stolen listing photos in 5 seconds?

Sahfee pairs two open-web security primitives so proof of physical possession survives every step of a peer-to-peer transaction:

1. **Live Capture & Invisible Ed25519 Signing:** When a seller captures a live photo inside the Sahfee Android app, the server signs a canonical JSON proof manifest with an **Ed25519** private key and embeds the receipt invisibly inside the JPEG `COM` segment (`SAHFEE:v1:`). Exported photos remain **100% clean** by default.
2. **64-Bit DCT Perceptual Hash Armor:** At creation time, Sahfee computes a 64-bit Discrete Cosine Transform perceptual hash (`pHash`) and indexes it in a 4×16-bit Pigeonhole lookup table. Even if a marketplace strips metadata or a scammer crops a screenshot, Sahfee matches the visual fingerprint in milliseconds.
3. **In-Person & Courier Delivery Handover:** For local meetups, the buyer scans a single-use QR code (`/claim/[token]`). For shipped or couriered orders, Sahfee locks the item **`in_transit`** (blocking double-selling while on the road) and finalizes ownership either automatically via the marketplace's carrier delivery webhook or via a private, single-use **6-digit buyer delivery PIN** (hashed with a per-token salt and locked after 5 failed attempts).

## What should marketplaces do to protect buyers today?

Marketplaces and classifieds platforms can deploy Sahfee incrementally without rebuilding their mobile apps:

- **Screen Uploads Automatically:** Run incoming listing images through `POST /api/v1/verify` to catch and block cropped duplicates of previously verified or stolen items before any buyer ever sees them.
- **Give Buyers One-Tap Live Verification (No Photo Stickers):** Render Sahfee's free embeddable tap-to-verify control outside the photo (never stamped onto images, where scammers could Photoshop fake badges) so buyers always inspect live proof directly.
- **Verify Offline at Edge Scale:** Fetch public keys from `/.well-known/sahfee-keys.json` and verify Ed25519 signatures locally with `@sahfee/sdk`.

> **Ready to test it yourself?** Explore our [Live Marketplace Demo](https://webthurwa.github.io/sahfee-marketplace-demo/), inspect proofs offline at [webthurwa.github.io/sahfee](https://webthurwa.github.io/sahfee/), or self-host your own Sahfee server from [GitHub](https://github.com/webthurwa/sahfee).
