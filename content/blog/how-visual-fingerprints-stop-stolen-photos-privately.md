---
title: "How Sahfee Catches Cropped Stolen Photos in Milliseconds (Without Storing Everyone's Private Images)"
description: "A plain-English guide to how Sahfee's visual photo fingerprints work like Shazam for marketplace photos, why matching takes milliseconds, and how marketplaces choose between private and shared anti-scam networks."
directAnswer: "Sahfee turns every verified listing photo into a tiny 8-byte one-way visual fingerprint (64-bit DCT perceptual hash) that captures basic light-and-dark shapes—so it still matches even after cropping, brightness edits, or screenshots. Marketplaces can keep fingerprints 100% private on their own servers or opt into Sahfee Cloud's shared anti-scam network without exposing private user photos."
publishedAt: "2026-12-07"
updatedAt: "2026-12-11"
author: "Sahfee Engineering"
authorRole: "Trust & Anti-Fraud Team"
category: "Fraud Prevention"
tags:
  - perceptual-hashing
  - stolen-photos
  - marketplace-privacy
  - anti-scam
  - photo-fingerprints
featured: true
faqs:
  - question: "How does Sahfee recognize a cropped screenshot in milliseconds?"
    answer: "Instead of slowly comparing huge photo files pixel-by-pixel, Sahfee reduces each photo to a tiny 8-byte visual fingerprint of its basic light-and-dark shapes and files it into organized lookup buckets. Even after cropping or screenshotting, the shape pattern stays roughly 95% identical—matching in milliseconds."
  - question: "Can anyone turn a Sahfee visual fingerprint back into the original photo?"
    answer: "No. A 64-bit visual fingerprint is strictly one-way, like a thumbprint or barcode. It can tell you whether two images visually match, but nobody can reconstruct or view the original picture from those 8 bytes."
  - question: "Do marketplaces have to share their photos with other marketplaces?"
    answer: "No. Enterprise Private Cloud (self-hosted VPC) marketplaces keep 100% of their data strictly inside their own servers. Marketplaces on Sahfee Cloud (Free, Pro, and Growth) benefit from a shared fingerprint network so a photo stolen from Site A is caught automatically if a scammer tries to repost it on Site B—without sharing private photos or customer data."
---

## Think of Sahfee as "Shazam for Photos"

When a scammer steals a real seller's listing photo, crops the edges, and uploads a screenshot at half price, normal file checks fail because screenshots erase hidden camera data.

Sahfee catches the scam anyway by standing quietly behind your marketplace's **Post Listing** button like a bouncer.

### Step 1: Sketching a Tiny Visual Fingerprint
When an honest seller—say Maya—captures a live anchor photo of her MacBook right in her browser (`sahfee.tech/capture`), via a 5-second any-phone QR handoff when listing on your website, or natively in the Sahfee Android app (currently completing Google Play's 14-day closed testing rollout), Sahfee does two things behind the scenes:

1. It tucks an invisible, tamper-proof digital receipt inside the photo file (keeping the image 100% clean, with zero badges or watermarks stamped on it).
2. It creates a tiny **8-byte visual fingerprint** (a 64-bit DCT perceptual hash). Imagine squinting your eyes at a photo until tiny details blur away and only the main pattern of light and dark shapes remains—where the laptop screen sits, where the table is, where the shadows fall.

Sahfee files that tiny 8-byte pattern in a fast lookup index next to Maya's verified record.

### Step 2: Stopping a Scammer at Upload Time
Later, a scammer (`@quick_deals_99`) screenshots Maya's laptop, crops the border, shifts the brightness slightly, and clicks **Post** on your marketplace.

1. Your marketplace quietly sends the new upload to Sahfee (`POST /api/v1/verify`) before publishing it.
2. Sahfee computes the same tiny visual fingerprint for the new photo. Because cropping and compression barely alter the overall shapes, the new fingerprint is still roughly a **95%–98% match** for Maya's photo.
3. Sahfee checks its indexed buckets in a few milliseconds and replies immediately: **"Stop—this photo belongs to Maya, not `@quick_deals_99`."**
4. Your marketplace blocks the fake listing (or routes it to Trust & Safety) before any buyer ever sees it.

The exact same upload check also blocks reposts of items currently locked **In Transit** with a courier or flagged **Reported Stolen** by their owner.

## Why Is Matching So Fast—And How Big Is the Database?

Many marketplace founders assume storing visual fingerprints across millions of listings requires massive AI clusters and huge storage bills. In reality, a 64-bit visual fingerprint is only **8 bytes**—about the size of a single 8-letter English word.

| Listing Scale | Fingerprint Index Size | Typical Lookup Speed |
| :--- | :--- | :--- |
| **100,000 listings** | ~0.8 MB (smaller than one JPEG) | < 2 ms |
| **1,000,000 listings** | ~8 MB | < 5 ms |
| **100,000,000 listings** | ~800 MB (fits easily in RAM) | < 15 ms |

Because Sahfee organizes fingerprints into fast multi-bucket shelves (a 4×16-bit Pigeonhole index), it jumps straight to matching candidates instead of scanning every listing one by one.

## Private Database vs. Shared Anti-Scam Network

Marketplaces choose the exact privacy boundary that fits their business:

- **Private Mode (Enterprise Private Cloud / Self-Hosted VPC):** Your verification pipeline and visual fingerprints stay 100% inside your own AWS, Google Cloud, Azure, or on-premise servers—with zero raw photo storage. Nothing leaves your infrastructure, and you automatically stop internal photo theft across your own platform.
- **Shared Network Mode (Sahfee Cloud — Free, Pro & Growth):** Marketplaces share **only anonymous 8-byte visual fingerprints**—similar to how credit-card networks share fraud signals. If a scammer steals Maya's photo from Marketplace A and tries to post it on Marketplace B, Marketplace B blocks the scammer instantly, even though Maya never used Marketplace B.

Because a 64-bit fingerprint is **one-way**, nobody can ever turn an 8-byte fingerprint back into a photo or identify personal customer details.

---

**See it catch a cropped screenshot live:** Try the interactive [Live Marketplace Demo](https://demo.sahfee.tech) or [talk with our team](/enterprise#pilot-form) about testing Sahfee on your own sample listings.
