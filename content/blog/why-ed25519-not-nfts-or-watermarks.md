---
title: "Why We Built Sahfee With Standard Ed25519 Instead of NFTs or Forced Watermarks"
description: "Why blockchain provenance and visible watermarks fail everyday peer-to-peer marketplace buyers—and how standard public-key cryptography achieves sub-second mobile trust."
directAnswer: "Peer-to-peer marketplace buyers and sellers reject crypto wallets, gas fees, and ugly watermarks that ruin product photos. Sahfee uses standard Ed25519 public-key signatures (JWKS + WebCrypto) embedded invisibly in JPEG metadata alongside 64-bit perceptual hashing, delivering offline-verifiable authenticity in under 1 second on Mobile Safari and Chrome."
publishedAt: "2026-12-04"
updatedAt: "2026-12-08"
author: "Sahfee Founders"
authorRole: "Product & Architecture"
category: "Architecture"
tags:
  - ed25519
  - open-web
  - no-web3
  - marketplace-ux
  - provenance
featured: false
faqs:
  - question: "Why doesn't Sahfee store photo proofs on a blockchain?"
    answer: "Blockchains introduce wallet onboarding, gas fees, slow confirmation times, and permanent public data risks—all of which break consumer conversion on peer-to-peer marketplaces. Standard Ed25519 signatures and public JWKS endpoints provide offline cryptographic authenticity using native browser APIs at near-zero cost."
  - question: "Can anyone independently verify a Sahfee signature without trusting the Sahfee website?"
    answer: "Yes. Sahfee publishes its Ed25519 public keys at /.well-known/sahfee-keys.json. Any developer or buyer tool can validate a signed proof manifest offline using standard WebCrypto or OpenSSL."
---

## Why do blockchain and NFT provenance tools fail on peer-to-peer marketplaces?

When a buyer taps a verification link inside Facebook Messenger to check a $350 used bicycle, they have roughly three seconds of patience. Asking them to install a crypto wallet, manage a seed phrase, or wait for an on-chain confirmation destroys conversion immediately.

Even for enterprise marketplaces, tying core anti-fraud infrastructure to volatile gas networks or proprietary token rails creates massive compliance, latency, and UX liability.

## Why do forced visible watermarks and photo badges fail both sellers and buyers?

Visible watermarks and "verified" stickers stamped across a listing image fail on three fronts:

1. **Lower Listing Conversion:** Honest sellers refuse to deface clean photos of furniture, cameras, watches, or cars because ugly watermarks make listings look spammy.
2. **Trivial Adversarial Bypass:** Scammers routinely crop corner watermarks or erase them in two seconds with consumer AI-inpainting tools built into every modern phone.
3. **Fake-Badge Spoofing:** Worse, training careless buyers to trust a visual badge pasted on a photo lets scammers simply Photoshop a fake "Verified" sticker onto a stolen image. That is why Sahfee never stamps visual badges onto photos—it blocks stolen copies automatically at upload and encourages buyers to tap and verify the live proof directly.

## How does standard Ed25519 + pHash solve both UX and security?

Sahfee was designed around a strict rule: **complex cryptography in the backend, effortless clarity on the frontend.**

| Design Principle | Sahfee Implementation | User Experience Impact |
| :--- | :--- | :--- |
| **Zero Wallet Friction** | Standard Ed25519 + `/.well-known/sahfee-keys.json` | Verifies offline in ~2ms inside Mobile Safari & Chrome |
| **Clean Listing Photos** | Invisible `SAHFEE:v1:` JPEG `COM` receipt (zero badges stamped on photos) | Sellers share crisp photos; scammers can't spoof visual stickers |
| **Screenshot Resilience** | 64-bit DCT Perceptual Hash (4×16-bit Pigeonhole index) | Catches stolen photos even after cropping & EXIF stripping |
| **Human-First Language** | "Verified Live Photo", "Proof of Custody", "Transfer to Buyer" | Zero jargon for non-technical buyers and sellers |

## The open-standards advantage for enterprises

Because Sahfee runs on standard HTTP, JSON, JPEG, WebCrypto, and Ed25519 with public JWKS keys (`/.well-known/sahfee-keys.json`), enterprise security teams can independently verify every proof signature offline in milliseconds—with no blockchain node operations, no token economics, and no vendor lock-in.

Review our complete cryptographic design on the [Security & Threat Model](/security) page or integrate our free verification widget and SDK via the [Developer Docs](/developers).
