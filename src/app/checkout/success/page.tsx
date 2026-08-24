'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCart } from '@/lib/store/cart';
import { formatUSD } from '@/lib/format';

type Session = {
  id: string;
  status: string;
  paymentStatus: string;
  amountTotal: number | null;
  currency: string | null;
};

function CheckoutSuccessContent() {
  const sessionId = useSearchParams().get('session_id');
  const clear = useCart((s) => s.clear);
  const [session, setSession] = useState<Session | null>(null);
  const [message, setMessage] = useState('Confirming your payment…');

  useEffect(() => {
    if (!sessionId) {
      setMessage('We could not find this checkout session.');
      return;
    }
    fetch(`/api/stripe/checkout-sessions/${encodeURIComponent(sessionId)}`)
      .then(async (response) => {
        if (!response.ok) throw new Error();
        return response.json() as Promise<Session>;
      })
      .then((result) => {
        setSession(result);
        if (result.paymentStatus === 'paid') {
          clear();
          setMessage('Your order is confirmed.');
        } else {
          setMessage('Your payment is still processing. We will email you once it is confirmed.');
        }
      })
      .catch(() => setMessage('We could not confirm your checkout yet. Please contact support if you were charged.'));
  }, [clear, sessionId]);

  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="text-5xl">⛳</div>
      <h1 className="mt-4 font-serif text-4xl">Thank you</h1>
      <p className="mt-3 text-muted">{message}</p>
      {session?.paymentStatus === 'paid' && session.amountTotal != null && (
        <p className="mt-2 font-medium text-camelDk">Total paid: {formatUSD(session.amountTotal / 100)}</p>
      )}
      <Link href="/shop" className="mt-7 inline-block rounded-full bg-camel px-6 py-3 font-medium text-navy">Keep shopping</Link>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-xl px-4 py-20 text-center text-muted">Loading checkout confirmation…</div>}>
      <CheckoutSuccessContent />
    </Suspense>
  );
}
