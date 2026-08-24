'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api/client';
import { categories } from '@/lib/data/products';
import { Product } from '@/lib/api/types';
import { ProductCard } from '@/components/ProductCard';
import { formatUSD } from '@/lib/format';

const tags = ['gift', 'leather', 'magnetic', 'putting', 'travel', 'cotton', 'training', 'new', 'premium'];

function ShopInner() {
  const params = useSearchParams();
  const router = useRouter();
  const cat = params.get('cat') || '';
  const sort = params.get('sort') || 'featured';
  const tag = params.get('tag') || '';
  const searchParam = params.get('q') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParam);
  const [maxPrice, setMaxPrice] = useState(200);

  useEffect(() => {
    setSearch(searchParam);
  }, [searchParam]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      api
        .getProducts({
          category: cat || undefined,
          sort: (sort as any) || undefined,
          tag: tag || undefined,
          search: search || undefined,
          max: maxPrice,
        })
        .then((list) => {
          setProducts(list);
          setLoading(false);
        });
    }, 150);
    return () => clearTimeout(t);
  }, [cat, sort, tag, search, maxPrice]);

  const setQuery = (key: string, value: string) => {
    const sp = new URLSearchParams(params.toString());
    if (value) sp.set(key, value);
    else sp.delete(key);
    router.push(`/shop?${sp.toString()}`);
  };

  const activeCat = categories.find((c) => c.slug === cat);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-serif text-4xl">{activeCat ? activeCat.name : 'Shop All'}</h1>
      <p className="mt-1 text-muted">
        {products.length} product{products.length === 1 ? '' : 's'} · refined golf
        accessories & lifestyle goods
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-[220px_1fr]">
        {/* Filters */}
        <aside className="space-y-6">
          <div>
            <div className="mb-2 text-sm font-semibold">Category</div>
            <ul className="space-y-1 text-sm">
              <li>
                <button
                  onClick={() => setQuery('cat', '')}
                  className={`block w-full text-left ${!cat ? 'text-camelDk' : 'text-muted hover:text-ink'}`}
                >
                  All
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <button
                    onClick={() => setQuery('cat', c.slug)}
                    className={`block w-full text-left ${cat === c.slug ? 'text-camelDk' : 'text-muted hover:text-ink'}`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold">Attributes</div>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setQuery('tag', tag === t ? '' : t)}
                  className={`rounded-full border px-3 py-1 text-xs capitalize transition-colors ${
                    tag === t
                      ? 'border-camel bg-camel text-navy'
                      : 'border-line text-muted hover:border-navy'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold">Price</div>
            <div className="text-xs text-muted">Up to {formatUSD(maxPrice)}</div>
            <input
              type="range"
              min={25}
              max={200}
              value={maxPrice}
              className="mt-2 w-full accent-camel"
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
        </aside>

        {/* Grid */}
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search accessories…"
              className="flex-1 rounded-full border border-line bg-white px-4 py-2 text-sm outline-none focus:border-camel"
            />
            <select
              value={sort}
              onChange={(e) => setQuery('sort', e.target.value)}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm outline-none focus:border-camel"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-xl border border-line bg-white"
                />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl border border-line bg-white p-10 text-center text-muted">
              No products match your filters.{' '}
              <Link href="/shop" className="text-camelDk underline">
                Clear filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-20 text-center text-muted">
          Loading shop…
        </div>
      }
    >
      <ShopInner />
    </Suspense>
  );
}
