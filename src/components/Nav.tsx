'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart, cartCount } from '@/lib/store/cart';
import { useAuth } from '@/lib/store/auth';
import { useUI } from '@/lib/store/ui';

const links = [
  ['Shop', '/shop'],
  ['Essentials', '/shop?cat=essentials'],
  ['Gifts', '/shop?cat=gifts'],
  ['Training', '/shop?cat=training'],
  ['Story', '/about'],
];

// Search icon
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// User icon
const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

// Cart icon
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export function Nav() {
  const items = useCart((s) => s.items);
  const count = cartCount(items);
  const user = useAuth((s) => s.user);
  const setCart = useUI((s) => s.setCart);
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
      setMenu(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-navy/90 backdrop-blur' : 'bg-navy'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-sand">
        <Link href="/" className="font-serif text-xl tracking-[0.14em]">
          LINKSMITH
        </Link>

        {/* Desktop links */}
        <div className="hidden gap-7 text-sm md:flex">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="transition-colors hover:text-camel"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Right side icons */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative flex items-center">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => !searchQuery && setSearchOpen(false)}
                  placeholder="Search..."
                  className="w-32 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-sand placeholder-sand/50 outline-none focus:border-camel md:w-48"
                />
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="rounded-full p-2 transition-colors hover:text-camel"
                aria-label="Search"
              >
                <SearchIcon />
              </button>
            )}
          </div>

          {/* Login / Account */}
          <Link
            href="/account"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm transition-colors hover:text-camel sm:flex"
          >
            <UserIcon />
            <span>{user ? 'Account' : 'Login'}</span>
          </Link>
          <Link
            href="/account"
            className="rounded-full p-2 transition-colors hover:text-camel sm:hidden"
            aria-label="Login"
          >
            <UserIcon />
          </Link>

          {/* Cart */}
          <button
            onClick={() => setCart(true)}
            className="relative rounded-full bg-camel px-3 py-2 text-navy transition-colors hover:bg-camelDk"
            aria-label="Cart"
          >
            <div className="flex items-center gap-1.5">
              <CartIcon />
              {count > 0 && (
                <span className="text-sm font-semibold">{count}</span>
              )}
            </div>
          </button>

          {/* Mobile menu toggle */}
          <button
            className="text-sand md:hidden"
            onClick={() => setMenu(!menu)}
            aria-label="Menu"
          >
            &#9776;
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menu && (
        <div className="flex flex-col gap-2 border-t border-white/10 px-4 py-3 text-sm text-sand md:hidden">
          {links.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setMenu(false)}>
              {label}
            </Link>
          ))}
          <Link href="/account" onClick={() => setMenu(false)}>
            {user ? 'Account' : 'Login'}
          </Link>
        </div>
      )}
    </header>
  );
}
