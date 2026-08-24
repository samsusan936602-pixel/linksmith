'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { loadStripe, type Stripe, type StripeEmbeddedCheckout } from '@stripe/stripe-js';
import { useCart, cartSubtotal } from '@/lib/store/cart';
import { formatUSD, shipping } from '@/lib/format';

type CheckoutConfig = { publishableKey: string };

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const sub = cartSubtotal(items);
  const ship = shipping(sub);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const checkoutRef = useRef<StripeEmbeddedCheckout | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const cartKey = JSON.stringify(items.map(({ productId, qty, variant }) => ({ productId, qty, variant })));

  useEffect(() => {
    if (items.length === 0 || !mountRef.current) {
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    const mountCheckout = async () => {
      try {
        const [configResponse, sessionResponse] = await Promise.all([
          fetch('/api/stripe/config'),
          fetch('/api/stripe/checkout-sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: JSON.parse(cartKey) }),
          }),
        ]);

        if (!configResponse.ok || !sessionResponse.ok) {
          throw new Error('We could not start secure checkout. Please try again.');
        }

        const config = (await configResponse.json()) as CheckoutConfig;
        const { clientSecret } = (await sessionResponse.json()) as { clientSecret?: string };
        if (!config.publishableKey || !clientSecret) {
          throw new Error('Secure checkout is temporarily unavailable.');
        }

        const stripe = await loadStripe(config.publishableKey);
        if (!stripe || cancelled || !mountRef.current) {
          return;
        }

        const checkout = await initializeCheckout(stripe, clientSecret);
        if (cancelled || !mountRef.current) {
          checkout.destroy();
          return;
        }
        checkoutRef.current = checkout;
        checkout.mount(mountRef.current);
      } catch (cause) {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : 'Secure checkout is unavailable.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    mountCheckout();
    return () => {
      cancelled = true;
      checkoutRef.current?.destroy();
      checkoutRef.current = null;
    };
  }, [cartKey, items.length]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-serif text-4xl">Checkout</h1>
        <p className="mt-3 text-muted">Your cart is empty.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-camel px-6 py-3 font-medium text-navy">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-serif text-4xl">Secure checkout</h1>
      <p className="mt-2 text-sm text-muted">
        Your email, U.S. delivery address, tax, and card details are collected securely by Stripe.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="min-w-0 rounded-xl border border-line bg-white p-3 sm:p-6">
          {loading && <p className="p-4 text-sm text-muted">Loading secure payment…</p>}
          {error && (
            <div className="m-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {error} <button onClick={() => window.location.reload()} className="ml-2 underline">Try again</button>
            </div>
          )}
          <div ref={mountRef} id="embedded-checkout" className={error ? 'hidden' : ''} />
        </section>

        <OrderSummary subtotal={sub} shippingCost={ship} />
      </div>
    </div>
  );
}

async function initializeCheckout(stripe: Stripe, clientSecret: string) {
  return stripe.createEmbeddedCheckoutPage({ clientSecret });
}

function OrderSummary({ subtotal, shippingCost }: { subtotal: number; shippingCost: number }) {
  const items = useCart((s) => s.items);
  return (
    <aside className="h-fit rounded-xl border border-line bg-white p-6">
      <h2 className="font-serif text-xl">Order summary</h2>
      <div className="mt-4 space-y-3">
        {items.map((i) => (
          <div key={i.productId + (i.variant || '')} className="flex items-center gap-3 text-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={i.image} alt="" className="h-10 w-10 rounded object-cover" />
            <span className="flex-1">{i.title} <span className="text-muted">×{i.qty}</span></span>
            <span>{formatUSD(i.price * i.qty)}</span>
          </div>
        ))}
      </div>
      <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatUSD(subtotal)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted">Standard shipping</dt><dd>{shippingCost === 0 ? 'Free' : formatUSD(shippingCost)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted">Sales tax</dt><dd>Calculated by Stripe</dd></div>
        <div className="flex justify-between border-t border-line pt-3 text-base font-semibold"><dt>Before tax</dt><dd className="text-camelDk">{formatUSD(subtotal + shippingCost)}</dd></div>
      </dl>
      <p className="mt-4 text-xs leading-5 text-muted">Free standard U.S. shipping on orders over $75. Taxes are calculated from the delivery address in secure checkout.</p>
    </aside>
  );
}
