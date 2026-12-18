import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeftIcon } from '@/components/ui/icons';
import LoginForm from '../../components/auth/LoginForm';

export const metadata = {
  title: 'Sign in',
  description: 'Studio dashboard sign-in.',
  robots: { index: false, follow: false },
};

function safeNext(value: string | undefined): string {
  return value && value.startsWith('/dashboard') ? value : '/dashboard';
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const next = safeNext(params.next);

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-teal px-12 py-14 text-cream lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border border-cream/10" />
        <div className="pointer-events-none absolute -right-10 top-24 h-52 w-52 rounded-full border border-cream/10" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-teal-light/30 blur-3xl" />

        <Link href="/" className="relative flex items-center gap-3">
          <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-cream/25">
            <Image
              src="/logo.jpg"
              alt="body calibrationist logo"
              fill
              sizes="44px"
              className="object-cover"
            />
          </span>
          <span>
            <span className="block font-display text-2xl leading-none">
              Body Calibrationist
            </span>
            {/* <span className="mt-1 block text-[8px] uppercase tracking-[0.3em] text-cream/50">
              Skin &amp; Body Studio
            </span> */}
          </span>
        </Link>

        <div className="relative max-w-md">
          <p className="text-[10px] uppercase tracking-[0.32em] text-gold-light">
            Studio manager
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.04]">
            A quiet place to run the studio.
          </h1>
          <p className="mt-5 text-xs sm:text-sm leading-relaxed text-cream/70">
            Sign in to manage treatments, the store, the journal, workshops and
            every client enquiry — all from one calm dashboard.
          </p>
          <div className="mt-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-cream/40">
            <span className="h-px w-8 bg-gold/60" />
            Est. 2014
          </div>
        </div>

        <p className="relative text-[10px] uppercase tracking-[0.24em] text-cream/35">
          Private studio access
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-10 flex items-center gap-3 lg:hidden">
            <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-sand">
              <Image
                src="/logo.jpg"
                alt="body calibrationist logo"
                fill
                sizes="40px"
                className="object-cover"
              />
            </span>
            <span>
              <span className="block font-display text-xl leading-none text-ink">
                Body Calibrationist
              </span>
              <span className="mt-1 block text-[8px] uppercase tracking-[0.28em] text-ink-soft">
                Studio manager
              </span>
            </span>
          </Link>

          <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
            Dashboard access
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink">Welcome back</h2>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-soft">
            Sign in with your Body Calibrationist studio account. Firebase handles the
            password check in your browser.
          </p>

          <LoginForm next={next} />

          <div className="mt-10 flex items-center justify-between border-t border-sand/70 pt-5">
            <Link
              href="/"
              className="group/link inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-ink-soft transition hover:text-teal"
            >
              <ArrowLeftIcon className="h-3 w-3 transition-transform group-hover/link:-translate-x-0.5" />
              <span>Back to website</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
