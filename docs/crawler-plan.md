# LINKSMITH — Crawler & Data Import Plan

A three-stage, Playwright-based pipeline that scrapes competitor product data,
cleans it (HD/watermark-free images, deduped, price-normalized), and imports it
into the typed catalog — **without touching the storefront UI**.

```
targets.json  ──▶  scrape.mjs  ──▶  raw/       ──▶  clean.mjs  ──▶  output/     ──▶  import.mjs  ──▶  src/lib/data/crawled.ts
 (config)          (Playwright)     (raw JSON        (dedupe,          (clean JSON     (map→Product,     (+ public/products/*)
                                    + images)        scrub, clamp)     per category)   copy images)
```

## 0. Prerequisites

```bash
npm install
npx playwright install chromium   # one-time browser download
```

## 1. Configure targets — `scripts/crawler/targets.json`

- Fill in real competitor **collection URLs** per category (replace the
  `EXAMPLE-COMPETITOR` placeholders).
- Tune `requestDelayMs` (default 2500ms), `maxProductsPerCategory`, and
  `productLinkSelector` to match the target site's markup.
- `priceBand` per category clamps scraped prices into the LINKSMITH $39–$200 range.
- `respectRobotsTxt: true` and a descriptive `userAgent` are set by default.

## 2. Stage 1 — Scrape (`npm run crawl`)

- Visits each collection URL, collects PDP links, opens each product page.
- Extracts data **preferring JSON-LD `Product`**, falling back to DOM selectors
  (Shopify-like markup covered out of the box).
- Downloads up to 6 images per product to `raw/images/` (md5-named for dedupe).
- Writes `raw/<category>.json`. Run a single category with `--only towels`.

## 3. Stage 2 — Clean (`npm run crawl:clean`)

- **Image dedupe:** drops repeats by md5 hash.
- **Watermark/junk filter:** removes images whose filename hints at
  `watermark / logo / placeholder / sprite / icon / swatch`.
- **Price normalize:** rounds and clamps into each category's `priceBand`.
- **Brand scrub:** strips competitor brand tokens (`BRAND_SCRUB` regex) from
  titles/descriptions, replacing with LINKSMITH.
- **Validate:** discards records missing title, price, or a usable image.
- Writes `output/<category>.json`.

## 4. Stage 3 — Import (`npm run crawl:import`)

- Maps each cleaned record to the `Product` contract (`src/lib/api/types.ts`).
- Copies referenced images into `public/products/`.
- Final validation (title present, price 39–200, ≥1 image).
- Writes `src/lib/data/crawled.ts` exporting `crawledProducts: Product[]`.

## 5. Go live — one-line switch

In `src/lib/data/products.ts`:

```ts
import { crawledProducts } from './crawled';
// ...
export const allProducts: Product[] = [
  ...generatedFromModels,   // built-in catalog
  ...crawledProducts,       // scraped catalog  ← add this line
];
```

Rebuild (`npm run build`). The storefront, filters, PDPs, and cart all consume the
new products automatically via `ApiClient`.

## 6. Compliance & etiquette

- **Only crawl sites you are authorized to access.** Review each target's
  robots.txt and Terms of Service first.
- Rate-limited (`requestDelayMs`) and identified via a contactable `userAgent`.
- Do **not** reuse copyrighted product photography for commercial sale without a
  license — treat scraped images as a **staging/reference** source; replace with
  owned photography before public launch. The `sourceUrl` field preserves
  provenance for each imported product.
- Scrape caches (`raw/`, `output/`, `.cache/`) are gitignored.

## 7. Lessons applied

From `LESSONS_LEARNED.md`: enforce watermark/repeat-image removal, keep variants
consistent, respect price-increment rules per category, and validate category
consistency before import so the catalog and filters never break.
