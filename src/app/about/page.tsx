'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/Reveal';

const values = [
  {
    title: 'Built to last',
    body: 'Full-grain leather, aircraft-grade aluminum, and stitching we would put our name on. Nothing disposable ever leaves our shop.',
  },
  {
    title: 'Quietly premium',
    body: 'No loud logos. Just materials, proportion, and finish that speak for themselves across every round and every season.',
  },
  {
    title: 'Designed in Colorado',
    body: 'Drawn up at altitude, tested on high-country courses where wind, sun, and cold expose anything that was not made properly.',
  },
];

const milestones = [
  ['2021', 'Two golfers, one frustration — accessories that never matched the game.'],
  ['2022', 'First run of magnetic ball markers, machined and hand-finished in small batches.'],
  ['2024', 'The full collection: towels, organizers, gift boxes, training aids, travel.'],
  ['2026', 'LINKSMITH lands in the bags of golfers across all fifty states.'],
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-sand">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/scenes/about-hero.jpg"
            alt="Golf course"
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
              Our story
            </span>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-6xl">
              The accessories the <span className="text-camel">game deserves.</span>
            </h1>
            <p className="mt-5 max-w-md text-sand/70">
              LINKSMITH makes the markers, towels, and travel goods we always
              wished existed — refined enough for the clubhouse, tough enough for
              a lifetime of rounds.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Origin */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <Reveal>
          <h2 className="font-serif text-3xl">Where it started</h2>
          <div className="mt-5 space-y-4 text-ink/80">
            <p>
              It began on a cold morning at a course outside Denver. Between two
              friends who took the game seriously but could never find gear that
              matched — plastic markers that scratched, towels that frayed, travel
              cases that fell apart after a season of airline handling.
            </p>
            <p>
              So we started making our own. One machined ball marker at a time,
              then a leather towel, then the organizer that finally kept a glovebox
              in order. Every piece had to earn a permanent place in the bag before
              we offered it to anyone else.
            </p>
            <p>
              Today LINKSMITH is a small Colorado company with a simple standard:
              if we would not carry it ourselves for the next ten years, we do not
              sell it.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Craft image */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <Reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/scenes/about-craft.jpg"
            alt="Golf accessories craftsmanship"
            className="w-full rounded-2xl border border-line"
          />
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="font-serif text-3xl">What we stand for</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-line bg-white p-6">
                  <div className="font-serif text-xl text-camelDk">{v.title}</div>
                  <p className="mt-3 text-sm text-ink/80">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <Reveal>
          <h2 className="font-serif text-3xl">The road so far</h2>
        </Reveal>
        <div className="mt-8 space-y-6">
          {milestones.map(([year, text], i) => (
            <Reveal key={year} delay={i * 0.05}>
              <div className="flex gap-5">
                <div className="w-16 shrink-0 font-serif text-2xl text-camel">
                  {year}
                </div>
                <p className="border-l border-line pl-5 text-sm text-ink/80">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Business information */}
      <section className="bg-sand">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <Reveal>
            <h2 className="font-serif text-3xl">Business information</h2>
            <div className="mt-6 rounded-xl border border-line bg-white p-6 text-sm leading-6 text-ink/80">
              <p className="font-medium text-ink">CHROQBNOS BEQCVND LLC</p>
              <p>Operating as LINKSMITH</p>
              <p className="mt-4">132 Main St, LaSalle, CO 80645</p>
              <p>Registered July 27, 2026</p>
              <p className="mt-4">
                Phone: <a href="tel:+15132376186" className="text-camelDk underline">(513) 237-6186</a>
              </p>
              <p>
                Support: <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">support@chroqbnosbeqcvnd.com</a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-sand">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <Reveal>
            <h2 className="font-serif text-4xl">Find your round.</h2>
            <p className="mx-auto mt-3 max-w-md text-sand/70">
              Four collections, one standard. Explore the accessories built to stay
              in your bag.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block rounded-full bg-camel px-8 py-3 font-medium text-navy transition-colors hover:bg-camelDk"
            >
              Shop the collection
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
