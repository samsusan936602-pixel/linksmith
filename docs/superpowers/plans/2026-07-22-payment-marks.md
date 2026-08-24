# Payment Marks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace six approximate inline payment badges with authentic local payment-brand assets in a consistent, responsive, accessible component.

**Architecture:** Keep `PaymentIcons` as the single shared component used by home, account, and checkout. Store provider artwork under `public/payment-methods/`, render it through a typed data array, and keep context-specific trust copy in the three consuming pages.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS, Node built-in test runner, Playwright/Chromium for visual QA.

---

### Task 1: Add the asset contract test

**Files:**
- Create: `scripts/payment-icons.test.mjs`
- Test: `scripts/payment-icons.test.mjs`

- [ ] **Step 1: Write the failing structural test**

```js
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const component = readFileSync('src/components/PaymentIcons.tsx', 'utf8');
const methods = ['visa', 'mastercard', 'amex', 'paypal', 'apple-pay', 'google-pay'];

test('uses six local payment-brand assets instead of approximate SVG drawings', () => {
  for (const method of methods) {
    assert.ok(component.includes(`/payment-methods/${method}.svg`));
    assert.ok(existsSync(`public/payment-methods/${method}.svg`));
  }
  assert.doesNotMatch(component, /<svg|<text|opacity-70/);
});

test('renders an accessible, responsive payment-method list', () => {
  assert.match(component, /aria-label="Accepted payment methods"/);
  assert.match(component, /h-\[34px\]/);
  assert.match(component, /w-\[52px\]/);
  assert.match(component, /flex-wrap/);
});

test('uses approved trust copy in all three surfaces', () => {
  const home = readFileSync('src/app/page.tsx', 'utf8');
  const account = readFileSync('src/app/account/page.tsx', 'utf8');
  const checkout = readFileSync('src/app/checkout/page.tsx', 'utf8');
  assert.match(home, />Secure payments</);
  assert.match(account, />Secure payments</);
  assert.match(checkout, />Accepted payment methods</);
});
```

- [ ] **Step 2: Run the test and verify the pre-change failure**

Run: `node --test scripts/payment-icons.test.mjs`

Expected: FAIL because the six local files and new component markup do not exist yet.

### Task 2: Add authentic local brand artwork

**Files:**
- Create: `public/payment-methods/visa.svg`
- Create: `public/payment-methods/mastercard.svg`
- Create: `public/payment-methods/amex.svg`
- Create: `public/payment-methods/paypal.svg`
- Create: `public/payment-methods/apple-pay.svg`
- Create: `public/payment-methods/google-pay.svg`
- Create: `public/payment-methods/README.md`

- [ ] **Step 1: Download provider-supplied light-background artwork**

Use these authoritative sources and preserve each file without redrawing or recoloring it:

- Visa Brand Center: `https://corporate.visa.com/en/about-visa/brand.html`
- Mastercard Brand Center: `https://www.mastercard.com/brandcenter/us/en/download-artwork.html`
- American Express digital merchant assets: `https://www.americanexpress.com/it/merchant/materiale-puntovendita/materialidigitali.html`
- PayPal Media Resources: `https://newsroom.paypal-corp.com/media-resources`
- Apple Pay Marketing Guidelines: `https://developer.apple.com/apple-pay/marketing/`
- Google Pay Web Brand Guidelines: `https://developers.google.com/pay/api/web/guides/brand-guidelines`

Save the accepted light-background marks using the exact filenames listed above.

- [ ] **Step 2: Document provenance**

Create `public/payment-methods/README.md` with one row per asset: local filename, provider source page, retrieval date `2026-07-22`, and the instruction that artwork must not be altered.

- [ ] **Step 3: Inspect the six files**

Run: `Get-ChildItem public\payment-methods | Select-Object Name,Length`

Expected: six non-empty `.svg` assets plus `README.md`.

### Task 3: Replace the shared component and copy

**Files:**
- Modify: `src/components/PaymentIcons.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/account/page.tsx`
- Test: `scripts/payment-icons.test.mjs`

- [ ] **Step 1: Implement the typed asset list and accessible markup**

Replace `PaymentIcons.tsx` with:

```tsx
const paymentMethods = [
  { name: 'Visa', src: '/payment-methods/visa.svg', size: 'max-h-[14px] max-w-[34px]' },
  { name: 'Mastercard', src: '/payment-methods/mastercard.svg', size: 'max-h-[18px] max-w-[32px]' },
  { name: 'American Express', src: '/payment-methods/amex.svg', size: 'max-h-[20px] max-w-[30px]' },
  { name: 'PayPal', src: '/payment-methods/paypal.svg', size: 'max-h-[17px] max-w-[34px]' },
  { name: 'Apple Pay', src: '/payment-methods/apple-pay.svg', size: 'max-h-[18px] max-w-[34px]' },
  { name: 'Google Pay', src: '/payment-methods/google-pay.svg', size: 'max-h-[17px] max-w-[34px]' },
] as const;

export function PaymentIcons() {
  return (
    <ul
      aria-label="Accepted payment methods"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {paymentMethods.map((method) => (
        <li
          key={method.name}
          className="flex h-[34px] w-[52px] shrink-0 items-center justify-center rounded-md border border-line bg-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={method.src}
            alt={method.name}
            className={`block h-auto w-auto object-contain ${method.size}`}
          />
        </li>
      ))}
    </ul>
  );
}
```

- [ ] **Step 2: Update adjacent labels**

Change homepage `Secure checkout accepted` to `Secure payments` and account `Secure checkout` to `Secure payments`. Keep checkout `Accepted payment methods` and its Mock-payment disclosure unchanged.

- [ ] **Step 3: Run the structural test**

Run: `node --test scripts/payment-icons.test.mjs`

Expected: 3 tests pass, 0 fail.

### Task 4: Build and visual verification

**Files:**
- Verify: `src/components/PaymentIcons.tsx`
- Verify: `src/app/page.tsx`
- Verify: `src/app/account/page.tsx`
- Verify: `src/app/checkout/page.tsx`

- [ ] **Step 1: Run the production build**

Run: `npm run build`

Expected: exit code 0 with static pages generated.

- [ ] **Step 2: Start the development server**

Run: `npm run dev`

Expected: the app is available at the exact local host and port reported by Next.js.

- [ ] **Step 3: Capture and inspect desktop and mobile states**

Use Chromium after user authorization. Check `/`, `/account/`, and `/checkout/` at 1440×900 and 390×844. Capture the payment row, confirm all six marks load, and verify no horizontal overflow, framework overlay, console warning, or console error.

- [ ] **Step 4: Compare against the supplied reference**

At matching crop scale, verify the new row fixes the visible issues: no approximate wordmarks, no washed-out opacity, equal card geometry, balanced optical sizing, and clean wrapping.

### Repository Safety

The repository has no baseline commit and all project files are untracked. Do not run destructive Git commands, do not stage unrelated files, and do not create commits during this implementation unless the user explicitly requests one.
