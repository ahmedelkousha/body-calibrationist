import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/site/ContactForm';
import Reveal from '@/components/site/Reveal';
import { ArrowRightIcon } from '@/components/icons';
import SocialIcons from '@/components/site/SocialIcons';

export const metadata: Metadata = {
  title: 'Reach Us',
  description:
    "Contact Shelley at The Body Calibrationist, ask about treatments, products, workshops or a private event.",
};

const details = [
  {
    label: 'Address 1',
    lines: ['Shop 7, 5 Lavelle Street, Nerang QLD 4211'],
  },
  {
    label: 'Address 2',
    lines: ['192 Cascade Street, Raceview QLD 4305'],
  },
  {
    label: 'Hours',
    lines: [
      'Mon: 4pm – 7pm \n Wed: 4pm - 7pm \n Thurs: 5:30pm - 7pm \n Sat: 8am - 3pm',
    ],
  },
  {
    label: 'Email',
    lines: ['info@bodycalibrationist.com'],
    href: 'mailto:info@bodycalibrationist.com',
  },
  {
    label: 'Phone',
    lines: ['+61 419 332 420'],
    href: 'tel:+61419332420',
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ treatment?: string }>;
}) {
  const query = await searchParams;
  const treatment =
    typeof query.treatment === 'string' ? query.treatment.trim() : '';

  return (
    <>
      <section className="relative overflow-hidden border-b border-sand/60 bg-cream-deep/40">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-sky-light/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gold">
              {/* <span className="h-px w-10 bg-gold/70" /> */}
              Reach us
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] text-ink sm:text-6xl">
              Tell us where you are starting from.
            </h1>
            <p className="mt-5 max-w-xl text-xs sm:text-sm leading-relaxed text-ink-soft">
              Whether you have a specific treatment in mind or no idea where to
              begin, write to us. Shelley reads every message herself and
              replies within one business day.
            </p>
          </div>
          <div className="lg:col-span-5 lg:pt-14">
            <div className="rounded-2xl border border-sand/70 bg-cream/80 p-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                A note on replies
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-soft">
                The studio is closed on Sundays, Tuesday, and Friday. Messages sent then
                are answered at morning next working day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <ContactForm initialTreatment={treatment} />
          </Reveal>
        </div>

        <aside className="lg:col-span-5">
          <Reveal delay={100}>
            <div className="grid gap-8 sm:grid-cols-2">
              {details.map((detail) => (
                <div key={detail.label}>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                    {detail.label}
                  </p>
                  <div className="mt-2 space-y-1 text-xs sm:text-sm text-ink-soft">
                    {detail.lines.map((line) =>
                      detail.href ? (
                        <a
                          key={line}
                          href={detail.href}
                          className="block hover:text-teal"
                        >
                          {line}
                        </a>
                      ) : (
                        <p className="whitespace-pre-line" key={line}>
                          {line}
                        </p>
                      )
                    )}
                  </div>
                </div>
              ))}
              <div>
                 <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                    Social Media
                  </p>
              <SocialIcons className="mt-2 text-slate-500" size={18} />
              </div>
             
            </div>

            <div className="mt-10 overflow-hidden rounded-[2rem] border border-sand/70">
              <div className="relative h-66">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3523.0931932906187!2d153.33396537639484!3d-27.991045039122334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b911ba77d0ad8d7%3A0x4a144ac6dc1792cc!2sBody%20Calibrationist!5e1!3m2!1sen!2seg!4v1796259703930!5m2!1sen!2seg"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              {/* <div className="flex items-center justify-between gap-4 px-5 py-4">
                <p className="text-xs text-ink-soft">
                  Free 2-hour parking after 5pm · 2 min from the beach
                </p>
                <Link
                  href="/workshops"
                  className="group/link inline-flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-teal hover:text-ink"
                >
                  <span>Visit us</span>
                  <ArrowRightIcon className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5" />
                </Link>
              </div> */}
            </div>

            <div className="mt-8 rounded-[1.5rem] bg-cream-deep/60 p-6">
              <p className="font-display text-xl text-ink">
                Looking to book a workshop?
              </p>
              <p className="mt-1 text-xs sm:text-sm text-ink-soft">
                Places are limited. You can reserve directly on the
                workshops page.
              </p>
              <Link
                href="/workshops"
                className="mt-4 inline-flex rounded-full border border-teal/30 px-5 py-2.5 text-[10px] uppercase tracking-[0.16em] text-teal hover:bg-cream"
              >
                See upcoming dates
              </Link>
            </div>
          </Reveal>
        </aside>
      </section>
    </>
  );
}
