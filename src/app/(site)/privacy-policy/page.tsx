import { ArrowRightIcon } from '@/components/ui/icons';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How The Body Calibrationist collects, uses, stores, and protects personal information under the Australian Privacy Act 1988 (Cth), including APP 1.7–1.9 Automated Decision-Making and AI disclosures.',
};

const sections = [
  {
    id: 'overview',
    title: '1. Who we are & our commitment',
    paragraphs: [
      'The Body Calibrationist ("we", "us", "our") operates wellness studios at Shop 7, 5 Lavelle Street, Nerang QLD 4211 and 192 Cascade Street, Raceview QLD 4305, Australia, and this website.',
      'We are committed to protecting your privacy in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs), including the automated decision-making transparency requirements under APP 1.7 to 1.9 (introduced by the Privacy and Other Legislation Amendment Act 2024, commencing 10 December 2026).',
    ],
  },
  {
    id: 'collection',
    title: '2. Information we collect',
    paragraphs: [
      'We only collect personal information that is reasonably necessary to provide our treatments, workshops, products, and client support:',
    ],
    bullets: [
      'Contact details: your name, email address, phone number, and postal/shipping address.',
      'Booking & consultation details: preferred appointment dates and times, workshop registrations, and any skin, health, injury, pregnancy, or medical device notes (such as pacemakers or implants relevant to PEMF/THz or bodywork) you choose to share.',
      'Order & payment information: order history and fulfilment details. Card payments are processed securely by Stripe; we never see or store your full card number.',
      'Communications: enquiries submitted through our contact form, email correspondence, and newsletter sign-ups.',
      'Technical data: essential browser storage (such as your shopping bag in localStorage) and standard server/error logs needed to keep the website secure and functioning.',
    ],
  },
  {
    id: 'use',
    title: '3. How we use your information',
    paragraphs: ['We use your personal information to:'],
    bullets: [
      'Confirm and tailor your bodywork, breathwork, or wellness sessions safely.',
      'Fulfil and ship store orders, issue receipts, and process refunds where applicable.',
      'Respond to enquiries and send studio notes or event updates if you have subscribed.',
      'Meet our legal, tax, insurance, and Australian Consumer Law obligations.',
    ],
  },
  {
    id: 'ai-adm',
    title: '4. Automated Decision-Making & AI Transparency (APP 1.7–1.9)',
    paragraphs: [
      'Under Australian Privacy Principles 1.7 to 1.9, we are required to explain when computer programs, algorithms, or artificial intelligence (AI) systems are used to make — or substantially and directly assist in making — decisions that could reasonably be expected to significantly affect your rights or interests.',
      'Human-led care and studio decisions: All treatment recommendations, contraindication checks, booking confirmations, consultation notes, and client enquiry responses at The Body Calibrationist are made personally by Shelley or our studio team. We do not use AI or automated systems to make clinical, booking, or eligibility decisions about you.',
      'Third-party automated fraud & payment screening: When you pay online through our checkout, our payment processor (Stripe) uses automated fraud-prevention and risk-scoring systems that substantially and directly assist in deciding whether to approve, flag, or decline a card transaction. The kinds of personal information used in that automated process include your name, email address, billing/shipping details, IP/device signals, and transaction metadata.',
      'No AI model training on client records: We do not sell your personal or health information, and we do not submit private client consultation notes, health disclosures, or booking records to public generative AI models for training.',
      'Right to human review: If an automated payment or security check ever blocks or flags your order or booking, please contact us at info@bodycalibrationist.com so we can review and assist you personally.',
    ],
  },
  {
    id: 'storage-overseas',
    title: '5. Storage, security & overseas service providers',
    paragraphs: [
      'Studio content, enquiries, and booking records are stored in Google Cloud Firestore, and online payments are processed by Stripe. These providers maintain industry-standard encryption in transit and at rest and may process data on servers located outside Australia (including the United States and other regions where Google Cloud and Stripe operate).',
      'We restrict dashboard access to authenticated studio staff and take reasonable steps to protect personal information from misuse, interference, loss, and unauthorised access.',
    ],
  },
  {
    id: 'access-correction',
    title: '6. Accessing, correcting, or deleting your information',
    paragraphs: [
      'Under APPs 12 and 13, you may request access to the personal information we hold about you, or ask us to correct inaccurate, out-of-date, or incomplete details, at any time by emailing info@bodycalibrationist.com.',
      'You may also unsubscribe from our newsletter at any time by emailing us.',
    ],
  },
  {
    id: 'complaints',
    title: '7. Privacy questions & complaints',
    paragraphs: [
      'If you have a question or concern about how we handle your personal information (including any automated decision-making concern), please write to Shelley at info@bodycalibrationist.com. We will respond within a reasonable timeframe (typically within 30 days).',
      'If you are not satisfied with our response, you may lodge a complaint with the Office of the Australian Information Commissioner (OAIC) at www.oaic.gov.au or by calling 1300 363 992.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-sand/60 bg-cream-deep/40">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gold">
            {/* <span className="h-px w-8 bg-gold/70" /> */}
            Legal
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-ink-soft">
            Last updated: December 2026 · Compliant with the Privacy Act 1988
            (Cth) &amp; APP 1.7–1.9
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
                {section.bullets && (
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sand/70 bg-teal/5 p-6 text-sm text-ink-soft">
          <p>
            Questions about this policy? Email{' '}
            <a
              href="mailto:info@bodycalibrationist.com"
              className="text-teal underline underline-offset-4 hover:text-ink"
            >
              info@bodycalibrationist.com
            </a>
            .
          </p>
          <Link
            href="/terms"
            className="group inline-flex gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-teal hover:text-ink"
          >
            Read Terms &amp; Conditions{' '}
            <ArrowRightIcon className="h-3 w-3 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
