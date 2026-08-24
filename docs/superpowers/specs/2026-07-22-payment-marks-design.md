# Payment Marks Visual Design

## Goal

Replace the approximate, low-opacity payment badges with a trustworthy set of six authentic payment marks while preserving LINKSMITH's existing visual language and all current payment-method coverage.

## Scope

- Keep Visa, Mastercard, American Express, PayPal, Apple Pay, and Google Pay.
- Update the shared `PaymentIcons` component and its adjacent labels only.
- Preserve all existing page structure, routes, checkout behavior, and Mock payment messaging.
- Do not imply that the prototype processes real payments.

## Asset Strategy

- Use provider-supplied web artwork from each payment brand's official brand or developer center.
- Store the six approved assets locally under `public/payment-methods/` so static export and offline preview remain deterministic.
- Do not redraw, trace, recolor, stretch, or approximate any brand mark.
- Prefer SVG artwork intended for light web backgrounds; use an official PNG only when the provider does not offer a suitable SVG.
- Record the source page for each downloaded asset in `public/payment-methods/README.md`.

## Component Design

- Render the marks as an accessible list with six items.
- Each item uses a `52px × 34px` white card, `1px` LINKSMITH line-color border, and `6px` radius.
- Remove the current group-level `opacity-70` treatment.
- Center each logo within a `34px × 18px` optical area while preserving its intrinsic aspect ratio.
- Allow brand-specific `max-width` adjustments only for optical balance; card dimensions remain identical.
- Use an `8px` gap. Keep one row when space permits and wrap cleanly without horizontal overflow on narrow screens.
- Images receive meaningful alternative text such as `Visa`, `Mastercard`, and `Apple Pay`.

## Copy

- Home and account trust labels: `Secure payments`.
- Checkout label: retain `Accepted payment methods`.
- Retain the existing Mock-payment disclosure in checkout.

## Responsive Behavior

- Desktop: all six cards appear in one centered row.
- Mobile: wrap into balanced rows when the available content width is below the six-card minimum.
- Validate at 320px, 390px, and 1440px without clipping or horizontal scrolling.

## Accessibility

- Use semantic list markup.
- Do not rely on logo color alone to communicate the payment method; each image has an accessible name.
- Preserve visible contrast between white cards and cream/sand page backgrounds through the existing `line` token.
- Decorative card containers remain non-interactive and are excluded from keyboard focus.

## Verification

- Compare the original reference crop with the new rendered crop at the same visual scale.
- Confirm all six official marks are recognizable, undistorted, vertically centered, and visually balanced.
- Check homepage, account, and checkout usages.
- Run a production build.
- Render desktop and mobile screenshots and check console errors, framework overlays, wrapping, and horizontal overflow.

## Acceptance Criteria

- All six payment methods remain visible.
- No approximate text or handcrafted logo drawings remain in `PaymentIcons`.
- No group-level opacity reduces brand clarity.
- The component is visually consistent across all three usages.
- Mobile layouts wrap without horizontal overflow.
- Static export build succeeds.
