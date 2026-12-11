---
title: "What Happens If Attackers Target Sahfee's Servers? (Outages, Breaches, Key Security & Anti-Poisoning)"
description: "An honest security breakdown of what happens if hackers target Sahfee directly—covering DDoS outages, database breaches, private signing key protection, and scammer index poisoning."
directAnswer: "Sahfee is engineered so direct attacks against verification servers fail safely: existing photos keep verifying offline via cached Ed25519 public keys during outages; the database stores zero raw listing photos, passwords, credit cards, or plaintext PINs/secrets; private signing keys live in cloud secret vaults (Secret Manager / KMS) with key rotation; and passive liveness checks, hardware-isolated native mobile capture (Android & iOS), and 3-minute Live Challenges block bot index poisoning."
publishedAt: "2026-12-07"
updatedAt: "2026-12-11"
author: "Sahfee Security Team"
authorRole: "Cryptography & Infrastructure"
category: "Security"
tags:
  - security-architecture
  - threat-model
  - ed25519
  - kms
  - anti-fraud
featured: false
faqs:
  - question: "Do marketplace listings break if Sahfee's servers go offline?"
    answer: "No. Every verified photo carries an invisible Ed25519 proof receipt inside the image file, and marketplaces cache Sahfee's public keys from /.well-known/sahfee-keys.json. Existing verified photos continue validating offline in ~2 milliseconds even during an upstream outage."
  - question: "If a hacker stole Sahfee's database, could they steal buyer PINs or edit past proofs?"
    answer: "No. Sahfee stores zero raw listing photos (hash_only by default), zero passwords, zero credit cards, and zero personal IDs. High-entropy seller secrets (HKDF-SHA256) and per-token salted 6-digit buyer delivery PINs are stored only as one-way SHA-256 hashes (never plaintext), and past proof manifests are cryptographically sealed with Ed25519—altering any field immediately invalidates the signature."
  - question: "How does Sahfee stop scammers from flooding the index with scraped stock photos?"
    answer: "Sahfee combines tiered live capture defenses: Instant Web Live Anchor capture enforces same-origin camera permissions (Permissions-Policy: camera=(self)) with passive liveness and Moiré screen-glare checks for zero-install onboarding, while the native Sahfee Android app (completing Google Play's 14-day closed testing rollout) and iOS app isolate capture inside hardware mobile camera pipelines. Real owners can also override fraudulent claims via 3-minute Live Challenges, and Managed Cloud / Enterprise deployments pair authenticated API keys, rate limits, and isolated tenant indexes."
---

## Four Ways Attackers Target Verification Infrastructure—And How Sahfee Responds

Any serious marketplace CTO or Trust & Safety lead asks the same question before integrating an anti-fraud service: *"Okay, you stop scammers on our site—but what happens if attackers go after Sahfee itself?"*

Here is an honest, plain-English walkthrough of the four real-world server attack vectors and how Sahfee's architecture contains each one.

---

### 1. Knocking Sahfee Offline (DDoS or Server Outage)

If your marketplace depended on a live third-party API call just to render every listing page, an outage at that vendor would slow down or break your entire store.

Sahfee eliminates that single point of failure by design:

- **Offline Verification Keeps Running:** Every verified photo carries its own invisible `SAHFEE:v1:` Ed25519 receipt inside the JPEG file, and public keys are published at `/.well-known/sahfee-keys.json`. Marketplaces cache those public keys and verify existing proofs locally in **~2 milliseconds**—even if Sahfee's servers are completely unreachable.
- **Edge Protection:** Production Cloud deployments sit behind CDN and WAF traffic shields (Cloudflare / Google Cloud Armor) with multi-region redundancy to absorb volumetric DDoS floods.

---

### 2. Breaking Into the Database

A common fear with fraud platforms is creating a giant honeypot of sensitive customer data. Sahfee minimizes breach impact by storing **almost nothing sensitive**:

- **Zero Raw Photos, Zero Personal or Financial Data:** Sahfee runs in `hash_only` mode by default—never storing raw listing photos—and stores no credit cards, no user passwords, no government IDs, and no home addresses. Owners can also run full cascading erasure (`POST /api/v1/proofs/erase`) at any time.
- **No Plaintext Secrets or Delivery PINs:** High-entropy seller control secrets (`ownerSecret`, derived client-side via HKDF-SHA256 with per-proof salts) and 6-digit courier delivery PINs (salted per transfer token) are stored only as **one-way SHA-256 hashes**, verified in constant time (`crypto.timingSafeEqual`) with a hard 5-attempt lockout on delivery PINs. Even with full read access to the database, an attacker cannot read a buyer's PIN or steal control of a seller's item.
- **Tamper-Evident History:** Because every proof manifest is sealed with an Ed25519 signature at capture time, silently editing a date, title, or photo hash inside the database immediately breaks the signature check.

---

### 3. Targeting the Master Signing Key

The single highest-value asset on any verification server is the **Ed25519 private signing key** used to seal new live photos.

- **Vault-Isolated Signing:** In production, private keys are never stored inside the database or source code. They are injected from cloud secret vaults (Google Cloud Secret Manager / AWS KMS / Cloud KMS) with strict IAM boundaries.
- **Zero-Downtime Key Rotation (`kid`):** Because `/.well-known/sahfee-keys.json` publishes keys by Key ID (`kid`), Sahfee supports seamless key rotation. If a key were ever suspected of compromise, operators immediately rotate to a fresh `kid` and retire the old key without disrupting the platform.

---

### 4. Spamming or "Poisoning" the Fingerprint Index

What if a clever scammer scripts a bot to upload 50,000 scraped photos from Amazon or eBay first—hoping to "claim" them before real sellers do?

Sahfee blocks database poisoning with three layers:

1. **Tiered Live Anchor Capture (Passive Liveness + Hardware-Isolated Mobile Apps):** Same-origin web capture (`Permissions-Policy: camera=(self)`) enforces passive frame-motion liveness and Moiré screen-glare detection for instant zero-install access today, while native mobile capture in the Sahfee Android app (currently completing Google Play's 14-day closed testing rollout) and iOS app isolates capture inside hardware camera pipelines to block desktop virtual cameras and scraping scripts.
2. **3-Minute Live Challenge Override:** Even if a scammer ever registered a photo of someone else's item, the real physical owner can trigger a 3-minute Live Challenge—immediately marking the fraudulent proof `disputed` and revoking it (`revoked_by_challenge`) if the impostor fails a 24-hour counter-challenge.
3. **Authenticated Marketplace API Keys, Rate Limits & Tenant Isolation:** On Managed Cloud and Enterprise deployments, authenticated marketplace pipelines, strict rate limits, and isolated Private VPC fingerprint indexes stop automated bot floods at the edge.

---

### Summary Table

| Attack Against Sahfee | What Protects Your Marketplace |
| :--- | :--- |
| **DDoS / Outage** | Offline Ed25519 verification via cached JWKS + edge WAF |
| **Database Leak** | Zero raw photos/PII/financial data; SHA-256 hashed HKDF secrets & per-token salted 6-digit PINs |
| **Record Tampering** | Ed25519 signature breaks immediately if any field is modified |
| **Key Compromise** | Cloud secret vault isolation (Secret Manager / KMS) + instant `kid` key rotation |
| **Index Poisoning** | Passive liveness + Moiré checks, hardware-isolated native mobile capture, 3-min Live Challenges, rate limits & tenant isolation |

Want to evaluate Sahfee's security model for your marketplace? Review our [Security & Threat Model](/security) or [request an Enterprise Security Review](/enterprise#pilot-form).
