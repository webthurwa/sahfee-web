---
title: "Why EXIF Metadata Fails on Facebook Marketplace & WhatsApp (And How Perceptual Hashing Survives Screenshots)"
description: "Social marketplaces strip EXIF and JPEG headers on every upload. Here is why metadata-only authenticity breaks in the real world—and how Sahfee's 64-bit DCT pHash architecture catches cropped screenshots."
directAnswer: "EXIF and embedded C2PA/JPEG metadata are stripped automatically whenever photos are uploaded to Facebook Marketplace, Craigslist, OfferUp, or forwarded over WhatsApp. Sahfee solves this by pairing invisible Ed25519 JPEG COM signatures with a 64-bit DCT perceptual hash (pHash) index, matching stripped, recompressed, or cropped screenshots back to the original verified proof in milliseconds."
publishedAt: "2026-12-04"
updatedAt: "2026-12-08"
author: "Sahfee Engineering"
authorRole: "Cryptography & Indexing Team"
category: "Engineering"
tags:
  - exif-stripping
  - perceptual-hashing
  - dct-phash
  - image-provenance
  - cryptography
featured: true
faqs:
  - question: "Does Facebook Marketplace strip EXIF metadata from uploaded photos?"
    answer: "Yes. Facebook Marketplace, Instagram, WhatsApp, and most peer-to-peer classifieds re-encode uploaded images to save bandwidth and remove user GPS coordinates. Any authenticity solution relying exclusively on EXIF or embedded file headers loses its proof immediately upon upload."
  - question: "How does a 64-bit DCT perceptual hash differ from a SHA-256 hash?"
    answer: "A SHA-256 cryptographic hash changes completely if even a single pixel or JPEG compression byte changes. A 64-bit DCT perceptual hash encodes the low-frequency visual structure of an image, so recompressed, resized, or lightly cropped copies produce nearly identical hashes with a small Hamming distance."
  - question: "How fast is Sahfee's perceptual hash lookup?"
    answer: "Sahfee partitions each 64-bit pHash into four 16-bit bands using a Pigeonhole multi-index. Candidate lookups avoid full linear scans, returning nearest-neighbor Hamming matches in single-digit milliseconds."
---

## Does EXIF metadata survive peer-to-peer marketplace uploads?

No. Virtually every mainstream peer-to-peer marketplace—including Facebook Marketplace, OfferUp, Craigslist, and messaging apps like WhatsApp and Messenger—recompresses uploaded images and strips EXIF, XMP, and JPEG `COM` headers. Even worse, a scammer taking a phone screenshot produces a brand-new PNG or JPEG with zero original metadata.

If your anti-fraud strategy depends strictly on intact file metadata or exact SHA-256 file hashes, it breaks the moment a photo enters the real marketplace ecosystem.

## How do cryptographic hashes vs. perceptual hashes behave under real-world transforms?

Cryptographic hashes (`SHA-256`) and perceptual hashes (`64-bit DCT pHash`) solve two different halves of the provenance problem. Sahfee uses **both together**:

| Image Transformation | Embedded Ed25519 (`SAHFEE:v1:`) | Exact SHA-256 File Hash | Sahfee 64-bit DCT pHash (Hamming Distance) |
| :--- | :--- | :--- | :--- |
| **Original Sahfee Export** | Valid (offline verified) | Exact Match | `0 / 64` bits (100% match) |
| **Facebook Marketplace Recompression** | Stripped by platform | Fails completely | `1–4 / 64` bits (Verified Match) |
| **WhatsApp Standard Forward** | Stripped by platform | Fails completely | `2–5 / 64` bits (Verified Match) |
| **iOS / Android Screenshot** | Absent (new file) | Fails completely | `2–6 / 64` bits (Verified Match) |
| **10%–15% Edge Crop + Brightness Tweak** | Absent | Fails completely | `4–9 / 64` bits (Flagged Match) |
| **Completely Different Item Photo** | Absent | Fails | `24–38 / 64` bits (No Match) |

## How does Sahfee's two-layer verification pipeline work?

When a buyer or marketplace submits an image to `POST /api/v1/verify`, Sahfee runs a deterministic two-stage cascade:

### Stage 1: Fast-Path Embedded Ed25519 Verification
Sahfee scans JPEG segments for its invisible `SAHFEE:v1:` comment (`COM`) payload. If present, Sahfee extracts the canonical proof manifest and verifies its **Ed25519** signature against the public key published at `/.well-known/sahfee-keys.json`. This requires zero perceptual heuristics and succeeds offline in ~2 milliseconds via standard WebCrypto.

### Stage 2: 64-Bit DCT Perceptual Hash Fallback
If the platform stripped the `COM` segment (or the image is a screenshot), the Sahfee client (browser Canvas, Android Bitmap, or iOS CoreGraphics) normalizes the image to grayscale, computes a 32×32 Discrete Cosine Transform (DCT), isolates the top-left 8×8 low-frequency coefficients to produce a 64-bit perceptual fingerprint (`pHash`), and submits it to `POST /api/v1/verify` alongside `imageDataUrl`.

To keep lookups fast even at marketplace scale, Sahfee splits each 64-bit hash into **four 16-bit bands** (the Pigeonhole Principle guarantees that any two hashes within a Hamming distance of ≤ 3 must share at least one exact 16-bit band, with expanded candidate probing for wider crop thresholds).

## Why marketplaces need both layers

- **Ed25519 proves integrity** when original files travel intact (API ingestion, seller-to-marketplace upload, offline auditing).
- **64-bit DCT pHash proves visual lineage** after lossy recompression, social sharing, and adversarial screenshotting.

Together, they close the gap that scammers exploit every day on local classifieds.

Explore our REST API and free verification SDK in our [Developer Docs](/developers) or [schedule an Enterprise pHash benchmark](/enterprise#pilot-form) with your team's listing dataset.
