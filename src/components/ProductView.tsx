'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/api/types';
import { useCart } from '@/lib/store/cart';
import { useUI } from '@/lib/store/ui';
import { formatUSD } from '@/lib/format';
import { colorSwatch } from '@/lib/data/products';
// colorSwatch fallback for crawled products without color variants
const safeColorSwatch: Record<string, string> = { Navy: '#1B2A41', Camel: '#C99E6A', Slate: '#33507A', Cream: '#EDE6D6' };
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';

export function ProductView({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [activeImg, setActiveImg] = useState(0);
  const [color, setColor] = useState(product.attributes?.Color || 'Default');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);

  const colorOptions = product.variants[0]?.options ?? [];

  const handleAdd = () => {
    add({
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.images[activeImg],
      qty,
      variant: color || undefined,
    });
    setCart(true);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-camelDk">
          Home
        </Link>{' '}
        /{' '}
        <Link href={`/shop?cat=${product.category}`} className="hover:text-camelDk">
          Shop
        </Link>{' '}
        / {product.title}
      </div>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-2xl bg-navy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[activeImg]}
              alt={product.title}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="mt-3 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`h-20 w-20 overflow-hidden rounded-lg border-2 transition-colors ${
                  i === activeImg ? 'border-camel' : 'border-line'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="font-serif text-4xl">{product.title}</h1>
          <div className="mt-2 text-sm text-muted">
            ★ {product.rating.toFixed(1)} ({product.reviews} reviews) · SKU {product.sku}
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-camelDk">
              {formatUSD(product.price)}
            </span>
            {product.compareAt && (
              <span className="text-sm text-muted line-through">
                {formatUSD(product.compareAt)}
              </span>
            )}
          </div>
          <p className="mt-4 leading-relaxed text-muted">{product.description}</p>

          <div className="mt-6">
            {colorOptions.length > 0 && (
              <div className="mt-6">
                <div className="mb-2 text-sm font-semibold">
                  {product.variants[0]?.name || 'Option'}: <span className="font-normal text-muted">{color}</span>
                </div>
                <div className="flex gap-3">
                  {colorOptions.map((o) => (
                    <button
                      key={o.value}
                      onClick={() => setColor(o.label)}
                      className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-105 ${
                        color === o.label ? 'border-camel' : 'border-line'
                      }`}
                      style={{ background: (colorSwatch[o.label] ?? safeColorSwatch[o.label]) || '#1B2A41' }}
                      aria-label={o.label}
                      title={o.label}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="h-9 w-9 rounded-full border border-line transition-colors hover:border-navy"
              >
                −
              </button>
              <span className="w-8 text-center tabular-nums">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="h-9 w-9 rounded-full border border-line transition-colors hover:border-navy"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAdd}
              className="flex-1 rounded-full bg-camel py-3 font-medium text-navy transition-colors hover:bg-camelDk"
            >
              {added ? 'Added ✓' : 'Add to cart'}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted">
            <span>✓ Free U.S. shipping over $75</span>
            <span>✓ 7-day returns</span>
            <span>✓ Lifetime craftsmanship</span>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <div className="mb-2 text-sm font-semibold">Specifications</div>
            <dl className="space-y-2 text-sm">
              {product.specs.map((s) => (
                <div
                  key={s.label}
                  className="flex justify-between border-b border-line/60 pb-2"
                >
                  <dt className="text-muted">{s.label}</dt>
                  <dd className="font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <Reveal>
            <h2 className="font-serif text-3xl">You may also like</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
