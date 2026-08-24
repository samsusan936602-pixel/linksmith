import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="font-serif text-7xl text-camel">404</div>
      <h1 className="mt-4 font-serif text-3xl">Out of bounds</h1>
      <p className="mt-3 text-muted">
        This hole doesn&rsquo;t exist on our course. Let&rsquo;s get you back to the
        fairway.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-camel px-6 py-3 font-medium text-navy transition-colors hover:bg-camelDk"
        >
          Back home
        </Link>
        <Link
          href="/shop"
          className="rounded-full border border-line px-6 py-3 transition-colors hover:bg-sand"
        >
          Shop the collection
        </Link>
      </div>
    </div>
  );
}
