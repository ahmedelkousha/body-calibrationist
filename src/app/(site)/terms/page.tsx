import { ArrowRightIcon } from '@/components/ui/icons';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms of service, appointment policies, health disclaimers, and Australian Consumer Law store terms for The Body Calibrationist.',
};

const sections = [
  {
    id: 'general',
    title: '1. About these terms',
    paragraphs: [
      'By accessing this website, booking a treatment or workshop, or purchasing a product from The Body Calibrationist ("we", "us", "our"), you agree to these Terms & Conditions. If anything is unclear, please contact us at info@bodycalibrationist.com before booking or ordering.',
    ],
  },
  {
    id: 'health',
    title: '2. Wellbeing & medical disclaimer',
    paragraphs: [
      'Our fascia-focused bodywork, transformational breathwork, and PEMF/THz wellness sessions and devices are complementary wellbeing practices. They do not constitute medical advice, diagnosis, or treatment, and should not replace care from a qualified medical practitioner.',
      'Please tell us prior to your session (and before using PEMF or THz equipment) if you are pregnant, have a pacemaker or implanted electronic device, have a recent injury or surgery, or have any medical condition that may require modification.',
    ],
  },
  {
    id: 'bookings',
    title: '3. Treatment bookings & rescheduling',
    paragraphs: [
      'When you reserve and pay for a treatment online, you select a preferred date and time window. Our studio confirms your exact appointment time by email within one business day.',
      'For enquiry-only treatments, duration and pricing are agreed with you personally following your initial consultation or enquiry.',
      'If you need to reschedule or cancel, please reply to your confirmation email at least 24 hours before your appointment so we can offer the time to another client.',
    ],
  },
  {
    id: 'workshops',
    title: '4. Workshops & events',
    paragraphs: [
      'Workshop places are limited by studio capacity. Submitting a booking request holds your interest while we confirm availability and payment details with you.',
    ],
  },
  {
    id: 'store',
    title: '5. Store orders, pricing & shipping',
    paragraphs: [
      'All prices on this website are listed in Australian Dollars (AUD) and include GST where applicable. Payments are processed securely via Stripe (including Apple Pay and Google Pay where supported by your device).',
      'Standard shipping within Australia is a flat rate of $9.50 AUD, with free shipping on store orders of $120.00 AUD or more.',
    ],
  },
  {
    id: 'acl',
    title: '6. Refunds & Australian Consumer Law',
    paragraphs: [
      'Nothing in these terms excludes, restricts, or modifies any consumer guarantee, right, or remedy you have under the Australian Consumer Law (Schedule 2 of the Competition and Consumer Act 2010 (Cth)).',
      'If a product arrives damaged, faulty, or not as described, please email info@bodycalibrationist.com with your order details so we can arrange a replacement, repair, or refund as required by law.',
    ],
  },
  {
    id: 'ip-law',
    title: '7. Intellectual property & governing law',
    paragraphs: [
      'All text, photography, and branding on this site belong to The Body Calibrationist or are used with permission and may not be reproduced commercially without consent.',
      'These terms are governed by the laws of Queensland, Australia.',
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-sand/60 bg-cream-deep/40">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gold">
            {/* <span className="h-px w-8 bg-gold/70" /> */}
            Legal
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-ink-soft">
            Last updated: December 2026 · Queensland, Australia
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="space-y-10">
          {sections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="border-b border-sand/50 pb-8 last:border-b-0"
            >
              <h2 className="font-display text-2xl text-ink sm:text-3xl">
                {section.title}
              </h2>
              <div className="mt-4 space-y-3 text-xs sm:text-sm leading-relaxed text-ink-soft">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sand/70 bg-teal/5 p-6 text-sm text-ink-soft">
          <p>
            Need help with an order or booking?{' '}
            <Link
              href="/contact"
              className="text-teal underline underline-offset-4 hover:text-ink"
            >
              Reach out to the studio
            </Link>
            .
          </p>
          <Link
            href="/privacy-policy"
            className="group inline-flex gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-teal hover:text-ink"
          >
            Read Privacy Policy{' '}
            <ArrowRightIcon className="h-3 w-3 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
