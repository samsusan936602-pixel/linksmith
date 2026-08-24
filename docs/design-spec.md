# LINKSMITH — Design Specification

_Golf Accessories & Lifestyle · Confirmed direction: **B · Clubhouse Navy & Camel**_

## 1. Brand

- **Name:** LINKSMITH
- **Positioning:** Refined golf accessories & lifestyle goods for the modern player.
- **Audience:** US men, 30–60, middle/high income; value craft, brand, and quiet status.
- **Price range:** $39–$200.
- **Voice:** Confident, understated, tactile. "Quietly premium." No hype, no loud logos.

## 2. Color system

| Token      | Hex       | Use |
|------------|-----------|-----|
| `navy`     | `#1B2A41` | Primary — nav, footer, hero, dark bands |
| `steel`    | `#33507A` | Secondary accent, scene imagery |
| `camel`    | `#C99E6A` | Brand accent — CTAs, prices, highlights |
| `camelDk`  | `#B0824C` | CTA hover, links on light |
| `sand`     | `#F6F2EA` | Warm section background |
| `cream`    | `#FBF8F1` | Page background |
| `ink`      | `#1C2431` | Body text |
| `muted`    | `#7A8290` | Secondary text |
| `line`     | `#E4DDCF` | Borders, dividers |

**Rule:** every CTA is `camel` on `navy` text; every price is `camel`. Dark bands
use `navy`; warm content blocks use `sand`.

## 3. Typography

- **Display / headings:** Fraunces (serif) — `font-serif`. Warm, editorial.
- **Body / UI:** Inter (sans) — default. Clean, legible.
- Scale: hero `text-5xl`/`text-6xl`; section `text-3xl`/`text-4xl`; body `text-sm`/base.
- Eyebrow labels: `text-xs uppercase tracking-[0.28em] text-camel`.

## 4. Layout & spacing

- Content max width `max-w-6xl`; legal/reading width `max-w-3xl`.
- Section rhythm: `py-16` (major), `py-12` (minor).
- Radius: cards `rounded-xl`, media `rounded-2xl`, buttons `rounded-full`.
- Grid: category & product grids `grid-cols-2 md:grid-cols-3`, gap `gap-4`.

## 5. Components

- **Nav:** sticky, navy, LINKSMITH wordmark, links (Shop / About), camel cart pill
  with live count, mobile drawer.
- **ProductCard:** image (hover scale 1.05), title, camel price, compareAt strike.
- **ProductView (PDP):** image gallery, color swatches, qty, specs table, add-to-cart.
- **CartDrawer:** slide-in from right (Framer Motion), line items, subtotal, checkout.
- **Footer:** navy, four columns (brand / shop / company / legal), CO attribution.

## 6. Motion

- Library: Framer Motion. Easing `[0.22, 1, 0.36, 1]`.
- Hero: fade + rise on load. Sections: `Reveal` scroll-in (opacity + 24px y).
- Hover: card image scale, button color transition. Respects `prefers-reduced-motion`.

## 7. Imagery

- Prototype uses SVG data-URI placeholders (`placeholder.ts`) — offline-safe, on-brand
  (ball/cup motif in navy/steel/camel).
- Production: real product photos land in `public/products/` via the crawler import
  pipeline (see `crawler-plan.md`); `Product.images` already points there.

## 8. Pages

Home · Shop (filter/sort/search) · Product detail · Cart · Checkout (3-step) ·
Account (login/register) · About · Privacy · Refund · Terms · Shipping · 404.

## 9. Accessibility

- Brass focus ring (`globals.css`), semantic headings, alt text on imagery,
  color contrast checked for navy/camel on sand/cream.
