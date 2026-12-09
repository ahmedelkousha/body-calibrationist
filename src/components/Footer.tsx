import Link from 'next/link';
import Image from 'next/image';
import NewsletterForm from '@/components/site/NewsletterForm';
import SocialLinks from './site/SocialIcons';

const columns = [
  {
    title: 'Visit',
    links: [
      { name: 'Treatments & Services', href: '/treatments' },
      { name: 'Store', href: '/store' },
      { name: 'Workshops & Events', href: '/workshops' },
      { name: 'Transformation Stories', href: '/stories' },
    ],
  },
  {
    title: 'Read',
    links: [
      { name: 'Journal', href: '/blogs' },
      { name: 'Our Approach', href: '/approach' },
      { name: 'Reach Us', href: '/contact' },
      { name: 'Dashboard', href: '/dashboard' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-sand/60 bg-teal text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Link href="/" className="group flex items-center gap-3">
                <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-sand/80">
                  <Image
                    src="/logo.jpg"
                    alt="the body calibrationist logo"
                    fill
                    sizes="48px"
                    className="object-cover"
                    priority
                  />
                </span>
                <span className="leading-none"></span>
              </Link>
              {/* <div>
                <p className="font-display text-3xl">Shelley&apos;s</p>
                <p className="text-[9px] uppercase tracking-[0.34em] text-cream/60">
                  Skin &amp; Body Studio
                </p>
              </div> */}
            </div>
            <p className="mt-6 max-w-sm text-xs sm:text-sm leading-relaxed text-cream/70">
              Personalised fascia-focused bodywork, transformational breathwork
              and integrated wellness experiences.
            </p>
            <div className="mt-6 space-y-1 text-xs sm:text-sm text-cream/70">
              <p>Shop 7, 5 Lavelle Street, Nerang QLD 4211</p>
              <p>192 Cascade Street, Raceview QLD 4305</p>
              <p>Mon: 4pm – 7pm</p>
              <p>Wed: 4pm - 7pm</p>
              <p>Thurs: 5:30pm - 7pm</p>
              <p>Sat: 8am - 3pm</p>
              <a
                href="mailto:info@bodycalibrationist.com"
                className="underline decoration-cream/30 underline-offset-4 hover:text-cream"
              >
                info@bodycalibrationist.com
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="md:col-span-2">
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-cream/50">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-cream/80 transition hover:text-cream"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-cream/50">
              Stay Connected
            </h3>
            <p className="mt-5 text-xs sm:text-sm text-cream/70">
              Self-care practices, news of events, and notes from Shelley,
              delivered straight to your inbox.
            </p>
              <NewsletterForm />
            <SocialLinks className="mt-5 text-cream/70" size={20} />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} The Body Calibrationist. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-cream">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cream">
              Terms &amp; Conditions
            </Link>
            <span>Payments by Stripe · Apple Pay accepted</span>
            <Link href="/dashboard" className="hover:text-cream">
              login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
