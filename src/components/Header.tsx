'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useCart } from '@/components/cart/CartProvider';
import { cn } from '@/lib/utils';
import { ArrowRightIcon } from '@/components/icons';
import SocialIcons from './site/SocialIcons';

const navigation = [
  { name: 'Treatments', href: '/treatments' },
  { name: 'Store', href: '/store' },
  { name: 'Journal', href: '/blogs' },
  { name: 'Our Approach', href: '/approach' },
  { name: 'Workshops', href: '/workshops' },
  { name: 'Stories', href: '/stories' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false); // controls mounting
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const router = useRouter();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuVisible ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuVisible]);

  const openMenu = () => {
    setMobileMenuVisible(true);
    requestAnimationFrame(() => setMobileMenuOpen(true));
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setTimeout(() => setMobileMenuVisible(false), 500);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled ? ' bg-teal backdrop-blur-md shadow-sm' : ' bg-teal'
      )}
    >
      <nav
        className="mx-auto flex py-2 sm:py-3 max-w-7xl items-center justify-between px-5 sm:px-8"
        aria-label="Main"
      >
        <Link href="/" className="group flex items-center gap-3">
          <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-sand/80">
            <Image
              src="/logo.jpg"
              alt="the body calibrationist logo"
              fill
              sizes="48px"
              className="object-cover"
              preload
              fetchPriority="high"
              loading="eager"
            />
          </span>
          <span className="leading-none"></span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'relative text-[12px] uppercase tracking-[0.16em] transition-colors',
                  active
                    ? 'text-gold font-medium'
                    : 'text-cream/75 hover:text-gold hover:-translate-y-0.75 duration-300 transition-transform'
                )}
              >
                {item.name}
                <span
                  className={cn(
                    'absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300',
                    active ? 'w-full' : 'w-0'
                  )}
                />
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            title="Management dashboard"
            className="hidden rounded-full p-2 text-cream/70 transition hover:bg-cream-deep hover:text-ink sm:block"
          >
            <svg
              className="h-[18px] w-[18px]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.4}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
              />
            </svg>
          </Link>
          <button
            onClick={openCart}
            className="relative rounded-full p-2 text-cream/70 transition hover:bg-cream-deep hover:text-ink"
            aria-label="Open shopping bag"
          >
            <svg
              className="h-[19px] w-[19px]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.4}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
              />
            </svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-ink">
                {count}
              </span>
            )}
          </button>
          <Link
            href="/contact"
            className="hidden rounded-full bg-cream px-6 py-2.5 text-[12px] uppercase tracking-[0.14em] text-teal transition hover:bg-gold md:inline-flex"
          >
            Book a visit
          </Link>
          <button
            type="button"
            className="-mr-2 p-2 text-cream lg:hidden"
            onClick={openMenu}
            aria-label="Open menu"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.4}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 7.5h16.5M3.75 12h16.5m-16.5 4.5h16.5"
              />
            </svg>
          </button>
        </div>
      </nav>

      {mobileMenuVisible && (
        <div
          className={cn(
            'fixed inset-0 overflow-auto w-screen h-screen bg-teal lg:hidden transition-all duration-500 ease-in-out',
            mobileMenuOpen ? ' left-0' : ' -left-full pointer-events-none'
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex sticky top-0 py-3 z-99 bg-teal items-center justify-between px-5">
            <Link
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                setTimeout(() => router.push('/'), 500);
              }}
              href="/"
              className="group flex items-center"
            >
              <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-sand/80">
                <Image
                  src="/logo.jpg"
                  alt="The Body Calibrationist Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                  preload
                  fetchPriority="high"
                  loading="eager"
                />
              </span>
            </Link>
            <div className="flex flex-row items-center gap-3">
              <Link
                onClick={(e) => {
                  e.preventDefault();
                  closeMenu();
                  setTimeout(() => router.push('/contact'), 500);
                }}
                href="/contact"
                className="md:hidden rounded-full bg-cream px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-teal transition hover:bg-gold inline-flex"
              >
                Book a visit
              </Link>
              <Link
                onClick={(e) => {
                  e.preventDefault();
                  closeMenu();
                  setTimeout(() => router.push('/dashboard'), 500);
                }}
                href="/dashboard"
                title="Management dashboard"
                className="rounded-full p-2 text-cream/70 transition hover:bg-cream-deep hover:text-ink sm:hidden block"
              >
                <svg
                  className="h-[18px] w-[18px]"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.4}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
                  />
                </svg>
              </Link>
              <button onClick={closeMenu} aria-label="Close menu">
                <svg
                  className="h-7 w-7 text-cream"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.4}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1 px-5 pt-6">
            {[
              { name: 'Home', href: '/' },
              ...navigation,
              { name: 'Contact', href: '/contact' },
            ].map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  closeMenu();
                  setTimeout(() => router.push(item.href), 500);
                }}
                className="border-b border-gold pt-4 pb-2 font-display font-medium text-2xl text-cream/75"
              >
                {item.name}
              </Link>
            ))}
            <SocialIcons size={20} className="text-cream mt-4 justify-end" />
          </div>
        </div>
      )}
    </header>
  );
}
