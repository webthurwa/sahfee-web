# Sahfee Web — Open-Source Portal, Developer Docs & Blog

Static Next.js documentation portal and anti-fraud blog for **Sahfee**, exported directly to **GitHub Pages** (`https://webthurwa.github.io/sahfee-web/`) with zero server runtime, zero custom domain, and zero paid email.

## Quickstart

```bash
npm install
npm run dev
```

## Static GitHub Pages Export

```bash
NEXT_PUBLIC_BASE_PATH=/sahfee-web npm run build
```

The static site outputs to `out/` and is automatically deployed by [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) on pushes to `main`.

## Related Repositories

- **Core Server, SDK & Widget:** [webthurwa/sahfee](https://github.com/webthurwa/sahfee) (`AGPL-3.0-only` server · `MIT` SDK/widget/spec)
- **Interactive Marketplace Demo (Kova):** [webthurwa/sahfee-marketplace-demo](https://github.com/webthurwa/sahfee-marketplace-demo)
- **Android Companion App:** [webthurwa/sahfee-android](https://github.com/webthurwa/sahfee-android)

## License

MIT License — see [`LICENSE`](./LICENSE).
