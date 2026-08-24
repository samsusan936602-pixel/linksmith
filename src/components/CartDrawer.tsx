'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart, cartSubtotal } from '@/lib/store/cart';
import { useUI } from '@/lib/store/ui';
import { formatUSD } from '@/lib/format';

export function CartDrawer() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const open = useUI((s) => s.cartOpen);
  const setCart = useUI((s) => s.setCart);
  const sub = cartSubtotal(items);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCart(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-sm flex-col bg-cream shadow-xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <div className="flex items-center justify-between border-b border-line p-4">
              <h2 className="font-serif text-lg">Your Cart</h2>
              <button onClick={() => setCart(false)} className="text-muted hover:text-ink">
                Close
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-auto p-4">
              {items.length === 0 && (
                <p className="text-sm text-muted">Your cart is empty.</p>
              )}
              {items.map((i) => (
                <div key={i.productId + (i.variant || '')} className="flex gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={i.image}
                    alt={i.title}
                    className="h-16 w-16 rounded-md object-cover"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{i.title}</div>
                    <div className="text-xs text-muted">{i.variant}</div>
                    <div className="mt-1 flex items-center gap-2">
                      <button
                        onClick={() => setQty(i.productId, i.qty - 1, i.variant)}
                        className="h-6 w-6 rounded border border-line"
                      >
                        −
                      </button>
                      <span className="text-sm tabular-nums">{i.qty}</span>
                      <button
                        onClick={() => setQty(i.productId, i.qty + 1, i.variant)}
                        className="h-6 w-6 rounded border border-line"
                      >
                        +
                      </button>
                      <button
                        onClick={() => remove(i.productId, i.variant)}
                        className="ml-auto text-xs text-muted hover:text-camelDk"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-camelDk">
                    {formatUSD(i.price * i.qty)}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-line p-4">
              <div className="mb-3 flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-semibold">{formatUSD(sub)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setCart(false)}
                className="block rounded-full bg-camel py-3 text-center font-medium text-navy transition-colors hover:bg-camelDk"
              >
                Checkout
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
