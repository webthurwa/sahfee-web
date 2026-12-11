<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# SAHFEE-WEB DEVELOPER & AGENT DIRECTIVES

> **Brand Name:** **Sahfee** (never hardcode retired domains such as `sahfee.tech` or `@sahfee.tech` emails; deployed statically to GitHub Pages at `https://webthurwa.github.io/sahfee-web/`).  
> **Living Architecture Wiki (MANDATORY):** Always read [../sahfee/docs/WIKI.md](../sahfee/docs/WIKI.md) before modifying pages, security claims, API examples, or blog articles. Whenever any architectural, security, API, or product-positioning change happens in **any** of the 5 Sahfee folders (`sahfee`, `sahfee-android`, `sahfee-ios`, `sahfee-web`, `sahfee-marketplace-demo`), update [../sahfee/docs/WIKI.md](../sahfee/docs/WIKI.md) and verify that every factual claim across `sahfee-web` (including `/security`, `/developers`, `/pricing`, `/enterprise`, `src/lib/site.ts`, `llms.txt`, `llms-full.txt`, and `content/blog/*.md`) matches the ground-truth implementation.

## Non-Negotiable Rules
1. **Preserve Next.js Header Blocks:** Never remove the `<!-- BEGIN:nextjs-agent-rules -->` or `<!-- BEGIN:nextjs-agent-upgrade -->` blocks above.
2. **100% Factual Accuracy Against Code:** Verify API field names (`imageDataUrl`, `pHash`, `claimedSeller`), verdict enums (`authentic`, `in_transit`, `stolen_or_reused`, `reported_stolen`, `disputed`, `unverified`), privacy defaults (`hash_only` zero raw photo storage), and capture architecture (Instant Web Live Anchor capture with `Permissions-Policy: camera=(self)` + universal mobile-web & native Cross-Device QR Handoff + native Android/iOS hardware-isolated rollout) directly against `../sahfee/docs/WIKI.md` and `../sahfee/src/`.
3. **Zero Web3 Jargon:** Never describe Sahfee as using NFTs, crypto wallets, or gas fees.
