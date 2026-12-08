import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
      <p className="text-[10px] uppercase tracking-[0.32em] text-gold">404</p>
      <h1 className="mt-5 font-display text-5xl text-ink sm:text-6xl">Take a breath, this page isn&apos;t here.</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
The page you’re looking for may have moved or no longer exists, and you’re still in the right place to reset.      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="rounded-full bg-teal px-7 py-3 text-[11px] uppercase tracking-[0.18em] text-cream hover:bg-ink">
          Back home
        </Link>
        <Link href="/treatments" className="rounded-full border border-sand px-7 py-3 text-[11px] uppercase tracking-[0.18em] text-ink hover:border-teal hover:text-teal">
          Browse treatments
        </Link>
      </div>
    </div>
  );
}
