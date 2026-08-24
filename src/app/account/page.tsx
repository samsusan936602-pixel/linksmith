'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/store/auth';
import { PaymentIcons } from '@/components/PaymentIcons';

export default function AccountPage() {
  const { user, login, register, logout } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const ok =
      mode === 'login'
        ? await login(email, password)
        : await register(name, email, password);
    if (!ok)
      setError(
        mode === 'login'
          ? 'Invalid email or password.'
          : 'Could not create account (it may already exist).'
      );
    setBusy(false);
  };

  if (user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="font-serif text-4xl">Welcome, {user.name}</h1>
        <p className="mt-2 text-muted">{user.email}</p>

        <div className="mt-8 rounded-xl border border-line bg-white p-6">
          <h2 className="font-serif text-xl">Order history</h2>
          <p className="mt-2 text-sm text-muted">
            Orders placed in this prototype are confirmed client-side. Once a real
            backend is connected (see docs/api-contract.md), your order history
            will appear here from <code className="text-camelDk">/api/orders</code>.
          </p>
          <div className="mt-4 rounded-lg border border-dashed border-line p-6 text-center text-sm text-muted">
            No orders yet.{' '}
            <Link href="/shop" className="text-camelDk underline">
              Start shopping
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-white p-6">
            <h3 className="text-sm font-semibold">Profile</h3>
            <p className="mt-2 text-sm text-muted">{user.name}</p>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
          <div className="rounded-xl border border-line bg-white p-6">
            <h3 className="text-sm font-semibold">Preferences</h3>
            <p className="mt-2 text-sm text-muted">
              Marketing emails · opt-in at checkout
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="mt-8 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:bg-sand"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="grid overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-2">
        {/* Left: Brand image */}
        <div className="relative hidden md:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/scenes/about-hero.jpg"
            alt="LINKSMITH"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/90 to-transparent p-8">
            <div className="font-serif text-2xl text-sand">LINKSMITH</div>
            <p className="mt-2 text-sm text-sand/70">
              Premium golf accessories & lifestyle goods. Designed in Colorado,
              built for a lifetime of rounds.
            </p>
          </div>
        </div>

        {/* Right: Form */}
        <div className="p-8">
          <h1 className="font-serif text-3xl">
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {mode === 'login'
              ? 'Sign in to your LINKSMITH account.'
              : 'Join the club — accounts are stored locally in this prototype.'}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <label className="block">
                <span className="mb-1 block text-sm text-muted">Full name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Smith"
                  required
                  className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none focus:border-camel"
                />
              </label>
            )}
            <label className="block">
              <span className="mb-1 block text-sm text-muted">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                required
                className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none focus:border-camel"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-muted">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none focus:border-camel"
              />
            </label>
            {error && <p className="text-sm text-camelDk">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-camel py-3 font-medium text-navy transition-colors hover:bg-camelDk disabled:opacity-60"
            >
              {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
              className="text-sm text-muted hover:text-ink"
            >
              {mode === 'login'
                ? "Don't have an account? Register"
                : 'Already have an account? Sign in'}
            </button>
          </div>

          {/* Trust signals */}
          <div className="mt-8 border-t border-line pt-6">
            <div className="mb-3 text-center text-xs text-muted">Secure payments</div>
            <PaymentIcons />
          </div>
        </div>
      </div>
    </div>
  );
}
