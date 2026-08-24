import Link from 'next/link';

const shopLinks: [string, string][] = [
  ['Golf Essentials', '/shop?cat=essentials'],
  ['Golf Organization', '/shop?cat=organization'],
  ['Golf Gifts', '/shop?cat=gifts'],
  ['Golf Training', '/shop?cat=training'],
  ['New Arrivals', '/shop?tag=new'],
];

const legalLinks: [string, string][] = [
  ['Privacy Policy', '/privacy'],
  ['Refund Policy', '/refund'],
  ['Terms of Service', '/terms'],
  ['Shipping Policy', '/shipping'],
];

export function Footer() {
  return (
    <footer className="bg-navy text-sand">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="font-serif text-xl tracking-[0.14em]">LINKSMITH</div>
          <p className="mt-3 text-sm text-sand/60">
            Refined golf accessories & lifestyle goods. Operated by CHROQBNOS
            BEQCVND LLC.
          </p>
          <p className="mt-3 text-sm leading-5 text-sand/60">
            132 Main St, LaSalle, CO 80645
          </p>
          <a
            href="mailto:support@chroqbnosbeqcvnd.com"
            className="mt-3 block text-sm text-sand/60 transition-colors hover:text-camel"
          >
            support@chroqbnosbeqcvnd.com
          </a>
          <a
            href="tel:+15132376186"
            className="mt-1 block text-sm text-sand/60 transition-colors hover:text-camel"
          >
            (513) 237-6186
          </a>
        </div>
        <div>
          <div className="mb-2 text-sm font-semibold">Shop</div>
          <ul className="space-y-1 text-sm text-sand/60">
            {shopLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-camel">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-2 text-sm font-semibold">Company</div>
          <ul className="space-y-1 text-sm text-sand/60">
            <li>
              <Link href="/about" className="transition-colors hover:text-camel">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/account" className="transition-colors hover:text-camel">
                Account
              </Link>
            </li>
            <li>
              <Link href="/cart" className="transition-colors hover:text-camel">
                Cart
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="mb-2 text-sm font-semibold">Legal</div>
          <ul className="space-y-1 text-sm text-sand/60">
            {legalLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-camel">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-sand/50">
        © 2026 CHROQBNOS BEQCVND LLC · Registered July 27, 2026 · From the first tee to the 19th hole.
      </div>
    </footer>
  );
}
