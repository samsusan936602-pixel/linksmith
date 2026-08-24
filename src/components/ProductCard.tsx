'use client';

import Link from 'next/link';
import { Product } from '@/lib/api/types';
import { useCart } from '@/lib/store/cart';
import { useUI } from '@/lib/store/ui';
import { formatUSD } from '@/lib/format';

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);
  const color = product.attributes?.Color || '';

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_16px_40px_-20px_rgba(27,42,65,0.45)]">
      <Link href={`/product/${product.id}`} className="block">
        <div className="aspect-square overflow-hidden bg-navy">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/product/${product.id}`}
          className="line-clamp-2 min-h-[2.5rem] font-medium text-ink transition-colors hover:text-camelDk"
        >
          {product.title}
        </Link>
        {color && <div className="mt-1 text-xs text-muted">{color}</div>}
        <div className="mt-auto pt-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-camelDk">
              {formatUSD(product.price)}
            </span>
            <span className="text-xs text-muted">★ {product.rating.toFixed(1)}</span>
          </div>
          <button
            onClick={() => {
              add({
                productId: product.id,
                title: product.title,
                price: product.price,
                image: product.images[0],
                qty: 1,
                variant: color,
              });
              setCart(true);
            }}
            className="mt-3 w-full rounded-full bg-navy px-4 py-2 text-sm text-sand transition-colors hover:bg-steel"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
