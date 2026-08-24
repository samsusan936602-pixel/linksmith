'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { api } from '@/lib/api/client';
import { categories } from '@/lib/data/products';
import { Product } from '@/lib/api/types';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import { PaymentIcons } from '@/components/PaymentIcons';

const testimonials = [
  { name: 'Michael R.', text: 'The magnetic towel and marker set never leave my bag. Beautifully made, worth every dollar.' },
  { name: 'David T.', text: 'Gifted the Executive Box to my father — best golf gift he has ever received.' },
  { name: 'James P.', text: 'Finally accessories that match how seriously I take the game. The leather ages perfectly.' },
];

const catImages: Record<string, string> = {
  essentials: '/scenes/cat-essentials.jpg',
  organization: '/scenes/cat-organization.jpg',
  gifts: '/scenes/cat-gifts.jpg',
  training: '/scenes/cat-training.jpg',
};

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProducts({ sort: 'rating' }).then((list) => {
      setFeatured(list.slice(0, 6));
      setNewArrivals(list.filter((p) => p.tags.includes('new')).slice(0, 4));
      setLoading(false);
    });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-sand">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/scenes/hero-golf.jpg"
            alt="Golf course at sunset"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.28em] text-camel">
              Premium Golf Accessories
            </span>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-6xl">
              Elevate Your <span className="text-camel">Golf Experience</span>
            </h1>
            <p className="mt-5 max-w-md text-sand/70">
              Premium Accessories Designed For Golf Lovers. Markers, towels,
              organizers, gifts, training aids and travel — designed in Colorado,
              built to earn a place in your bag for years.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="rounded-full bg-camel px-6 py-3 font-medium text-navy transition-colors hover:bg-camelDk"
              >
                Shop Collection
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-sand/40 px-6 py-3 transition-colors hover:border-camel hover:text-camel"
              >
                Our story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.28em] text-camel">Collections</span>
          <h2 className="mt-2 font-serif text-3xl">Shop by category</h2>
          <p className="mt-2 text-muted">Four collections for the complete golfer.</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <Link
                href={`/shop?cat=${c.slug}`}
                className="group relative block overflow-hidden rounded-xl border border-line"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={catImages[c.slug] || '/scenes/hero-golf.jpg'}
                  alt={c.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/85 to-transparent p-4">
                  <div className="font-serif text-lg text-sand">{c.name}</div>
                  <div className="text-xs text-sand/70">{c.tagline}</div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        {/* New Arrivals banner */}
        <Reveal delay={0.2}>
          <Link
            href="/shop?tag=new"
            className="mt-4 flex items-center justify-between rounded-xl border border-camel/30 bg-sand p-6 transition-colors hover:border-camel"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.28em] text-camel">Just In</span>
              <div className="mt-1 font-serif text-2xl text-navy">New Arrivals</div>
              <div className="text-sm text-muted">Latest gear fresh off the course</div>
            </div>
            <span className="text-camelDk">&rarr;</span>
          </Link>
        </Reveal>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.28em] text-camel">Top Rated</span>
          <h2 className="mt-2 font-serif text-3xl">Most loved</h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-xl border border-line bg-white"
                />
              ))
            : featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* New Arrivals */}
      {!loading && newArrivals.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.28em] text-camel">Fresh Drop</span>
            <h2 className="mt-2 font-serif text-3xl">New arrivals</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Story band */}
      <section className="mt-16 bg-navy text-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.28em] text-camel">Our Story</span>
            <h2 className="mt-2 font-serif text-4xl">Made for the modern golfer.</h2>
            <p className="mt-4 max-w-md text-sand/70">
              LINKSMITH began with a simple frustration: the accessories we
              carried never matched the game we loved. So we set out to make the
              markers, towels, and travel goods we always wanted — refined,
              durable, and quietly premium.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block rounded-full border border-sand/40 px-6 py-3 transition-colors hover:border-camel hover:text-camel"
            >
              Read our story
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/scenes/story-band.jpg"
              alt="Crafted in Colorado"
              className="w-full rounded-2xl border border-white/10"
            />
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.28em] text-camel">Reviews</span>
          <h2 className="mt-2 font-serif text-3xl">From the clubhouse</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-line bg-white p-6">
                <div className="font-serif text-2xl text-camel">&ldquo;</div>
                <p className="text-sm text-ink/80">{t.text}</p>
                <div className="mt-4 text-sm font-semibold">&mdash; {t.name}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Newsletter + Payment Icons */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <Reveal>
          <div className="rounded-2xl border border-line bg-sand p-8 text-center">
            <h2 className="font-serif text-3xl">Join the club</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">
              Early drops, field notes, and 10% off your first order.
            </p>
            <form
              className="mx-auto mt-5 flex max-w-md flex-col gap-2 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="flex-1 rounded-full border border-line bg-white px-4 py-3 text-sm outline-none focus:border-camel"
              />
              <button className="rounded-full bg-camel px-6 py-3 font-medium text-navy transition-colors hover:bg-camelDk">
                Subscribe
              </button>
            </form>
            <div className="mt-8">
              <div className="mb-3 text-xs text-muted">Secure payments</div>
              <PaymentIcons />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
