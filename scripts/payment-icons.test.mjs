import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const component = readFileSync('src/components/PaymentIcons.tsx', 'utf8');
const methods = [
  ['visa', 'svg'],
  ['mastercard', 'svg'],
  ['amex', 'png'],
  ['paypal', 'png'],
  ['apple-pay', 'svg'],
  ['google-pay', 'svg'],
];

test('uses six local payment-brand assets instead of approximate SVG drawings', () => {
  for (const [method, extension] of methods) {
    assert.ok(component.includes(`/payment-methods/${method}.${extension}`));
    assert.ok(existsSync(`public/payment-methods/${method}.${extension}`));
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
