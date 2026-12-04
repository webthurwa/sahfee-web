# Sahfee Marketing Website (`sahfee-web` — Private Repository)

Official commercial marketing website, Enterprise hub, and AEO/SEO/GEO blog for **Sahfee** (`https://sahfee.tech`), hosted on **Firebase App Hosting** (`projectId: "sah-fee"`).

> **Strict Repository Separation:** This repository is proprietary and kept 100% separate from the open-source Sahfee verification server (`github.com/webthurwa/sahfee`). Never commit Firebase configs, GA4 tracking IDs, or private marketing code into the open-source repo.

---

## Architecture

- **Marketing & Blog (`https://sahfee.tech`)**: Served by this Next.js App Router app on Firebase App Hosting (`sah-fee`).
- **Live Open-Source Verification App (`https://app.sahfee.tech`)**: Deployed independently from the open-source `sahfee` repo.
- **Transparent Apex Proxy (`next.config.ts`)**: Proxies `/p/:id*`, `/verify`, `/claim/:token*`, `/api/v1/:path*`, `/.well-known/sahfee-keys.json`, and `/embed.js` to `NEXT_PUBLIC_APP_URL` so short proof URLs remain cleanly on `sahfee.tech` without mixing repositories.

---

## AEO, SEO & GEO Features Built In

- **SEO:** Dynamic `/sitemap.xml`, `/robots.txt` (explicitly allowing Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Applebot-Extended), canonical tags, dynamic 1200×630 Open Graph images (`/opengraph-image`, `/blog/[slug]/opengraph-image`), `/rss.xml`, `/feed.json`, and `npm run indexnow`.
- **AEO:** JSON-LD `@graph` (`Organization`, `WebSite`, `SoftwareApplication`, `TechArticle`, `BreadcrumbList`, `FAQPage`), BLUF "Direct Answer" callouts on every blog article, comparison tables, and native `<details>` FAQ accordions.
- **GEO:** Standards-compliant `/llms.txt`, full-corpus `/llms-full.txt`, and clean raw Markdown twins at `/blog/[slug].md`.

---

## Local Development

```bash
cp .env.local.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npm run lint
npm run typecheck
npm run build
```

---

## Deploying to Firebase App Hosting (`sah-fee`)

1. **Confirm Blaze Plan:** Ensure `sah-fee` is on the Blaze plan:  
   `https://console.firebase.google.com/project/sah-fee/overview?purchaseBillingPlan=metered`
2. **Verify & Deploy Firestore Rules (Write-Only Enterprise Leads):**
   ```bash
   npx -y firebase-tools@latest deploy --only firestore:rules --dry-run --project sah-fee
   npx -y firebase-tools@latest deploy --only firestore:rules --project sah-fee
   ```
3. **Create App Hosting Backend (or connect this private GitHub repo in Firebase Console → App Hosting):**
   ```bash
   npx -y firebase-tools@latest apphosting:backends:create \
     --project sah-fee \
     --backend sahfee-marketing \
     --app 1:551558548954:web:04663ca05bf2dd80b484e3 \
     --primary-region us-central1
   ```
4. **Deploy from Source (if not using GitHub auto-deploy):**
   ```bash
   npx -y firebase-tools@latest deploy --project sah-fee --only apphosting
   ```
5. **Attach Custom Domain (`sahfee.tech`):**
   - Firebase Console → **App Hosting → `sahfee-marketing` → Domains → Add custom domain**.
   - Add `sahfee.tech` and configure the `A` / `TXT` DNS records at your registrar.
   - Add `www.sahfee.tech` as a 301 redirect to `https://sahfee.tech`.
   - Point `app.sahfee.tech` DNS to your live open-source Sahfee app host.
6. **Hardening Checklist:**
   - Restrict the Firebase browser API key by HTTP Referrer (`https://sahfee.tech/*`) in Google Cloud Console → APIs & Services → Credentials.
   - Enable **Firebase App Check** for Firestore on `sah-fee` to prevent volumetric spam on `enterprise_leads`.
   - Set `minInstances: 1` in `apphosting.yaml` during award judging (Dec 14 – Jan 15) to eliminate cold starts.

---

## Publishing a New Blog Post

1. Create `content/blog/your-slug.md` with YAML frontmatter (`title`, `description`, `directAnswer`, `publishedAt`, `updatedAt`, `author`, `authorRole`, `category`, `tags`, `featured`, `faqs`).
2. Run `npm run build` to verify static generation.
3. Deploy to Firebase App Hosting; `/blog`, `/sitemap.xml`, `/rss.xml`, `/feed.json`, `/llms.txt`, `/llms-full.txt`, and `/blog/your-slug.md` update automatically.
4. Optionally run `INDEXNOW_KEY=<key> npm run indexnow` after deploy.
