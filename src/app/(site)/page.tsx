import Image from 'next/image';
import Link from 'next/link';
import { readCollection } from '@/lib/firebase/data';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/treatments/ServiceCard';
import ProductCard from '@/components/store/ProductCard';
import BlogCard from '@/components/journal/BlogCard';
import StoryCarousel from '@/components/stories/StoryCarousel';
import { StarRating } from '@/components/ui/icons';
import { ArrowRightIcon } from '@/components/ui/icons';
import { ImLocation } from 'react-icons/im';
import Marquee from 'react-fast-marquee';
import { getServices } from './treatments/caching';
import { getProducts } from './store/caching';
import { getBlogs } from './blogs/caching';
import { getStories } from './stories/caching';

const values = [
  '+12 Years of Expertise',
  'One therapist, every visit',
  'Reliable wellness products',
];

export default async function HomePage() {
  const [allServices, allProducts, allBlogs, allStories] = await Promise.all([
    getServices(),
    getProducts(),
    getBlogs(),
    getStories(),
  ]);
  const services = allServices
    .filter((service) => service.featured)
    .slice(0, 3);
  const products = allProducts
    .filter((product) => product.status === 'active' && product.featured)
    .slice(0, 4);
  const posts = allBlogs
    .filter((post) => post.status === 'published')
    .slice(0, 3);
  const stories = allStories.filter((story) => story.featured);
  // const nextEvent = db.events
  //   .filter((event) => event.status === 'upcoming')
  //   .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute -right-32 -top-24 h-[520px] w-[520px] rounded-full bg-sky-light/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full bg-cream-deep blur-3xl" />
        <Image
          src="/infinity.png"
          alt="Body Calibrationist Infinity Shape"
          width={2122}
          height={606}
          preload
          fetchPriority="high"
          loading="eager"
          sizes="100ww"
          className="absolute bottom-[40%] sm:bottom-[25%] lg:bottom-[15%] w-full h-fit opacity-10 hero-animation scale-150"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 md:gap-12 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-12 md:gap-8 md:pb-24 md:pt-16">
          <div className="md:col-span-6 md:order-1 order-2">
            {/* <p className="animate-fade-up flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gold">
              <span className="h-px w-10 bg-gold/70" />
              Skin &amp; body studio · est. 2018
            </p> */}
            <h1
              className="animate-fade-up font-display text-[3rem] leading-[0.88] text-ink sm:text-5xl lg:text-[5rem]"
              style={{ animationDelay: '80ms' }}
            >
              Care that moves
              <br />
              at <span className="italic text-teal">your</span> pace.
            </h1>
            <p
              className="animate-fade-up mt-7 max-w-md text-[13px] lg:text-[15px] leading-relaxed text-ink-soft"
              style={{ animationDelay: '160ms' }}
            >
              Holistic massage, bespoke facials, and advanced skin therapy,
              delivered with patience, presence, and genuine care.
            </p>
            <div
              className="animate-fade-up mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: '240ms' }}
            >
              <Link
                href="/treatments"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-teal px-5 lg:px-8 py-3.5 text-[10px] lg:text-[11px] uppercase tracking-[0.2em] text-cream transition hover:bg-ink"
              >
                Explore treatments
                <ArrowRightIcon className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/store"
                className="inline-flex items-center justify-center rounded-full border border-sand px-5 lg:px-8 py-3.5 text-[10px] lg:text-[11px] uppercase tracking-[0.2em] text-ink transition hover:border-teal hover:text-teal"
              >
                Visit the store
              </Link>
            </div>

            <div
              className="animate-fade-up sm:mt-12 mt-8 flex flex-col text-center sm:text-start sm:flex-row flex-wrap items-center gap-10 xl:gap-8"
              style={{ animationDelay: '320ms' }}
            >
              <div>
                <p className="font-display text-3xl text-ink">
                  12<span className="text-teal">+</span>
                </p>
                <p className="mt-1 text-[9px] xl:text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                  Years of experience
                </p>
              </div>
              <span className="h-10 w-px bg-sand sm:block hidden" />
              <div>
                <p className="font-display text-3xl text-ink">4.9</p>
                <div className="mt-1 flex items-center gap-2">
                  <StarRating rating={5} />
                  <span className="text-[9px] xl:text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                    210 reviews
                  </span>
                </div>
              </div>
              <span className="h-10 w-px bg-sand sm:block hidden" />
              <div>
                <p className="font-display text-3xl text-ink">2.4k</p>
                <p className="mt-1 text-[9px] xl:text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                  Treatments given
                </p>
              </div>
            </div>
          </div>

          <div className="relative md:col-span-6 md:order-2 order-1 ">
            <div className="relative mx-auto aspect-[16/10] md:aspect-[4/5] w-full max-w-lg border-gold border-6 md:border-4 overflow-hidden rounded-[2rem_2rem_2rem_2rem] md:rounded-[10rem_10rem_2rem_2rem] bg-cream-deep shadow-[0_50px_100px_-60px_rgba(22,48,60,0.6)]">
              <Image
                src="/images/heroImg.webp"
                alt="A calm treatment room with soft natural light"
                fill
                preload
                fetchPriority="high"
                loading="eager"
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover object-bottom"
              />
            </div>
            {/* <div className="animate-floaty absolute -bottom-6 left-0 w-60 rounded-2xl border border-sand/60 bg-cream/95 p-5 shadow-[0_30px_60px_-40px_rgba(22,48,60,0.7)] backdrop-blur sm:left-4">
              <p className="text-[9px] uppercase tracking-[0.26em] text-gold">Next workshop</p>
              <p className="mt-2 font-display text-xl leading-tight text-ink">
                {nextEvent ? nextEvent.title : "Winter Reset"}
              </p>
              <p className="mt-1 text-[11px] text-ink-soft">
                {nextEvent ? formatDate(nextEvent.date) : "Coming soon"} ·{" "}
                {nextEvent ? formatPrice(nextEvent.price) : ""}
              </p>
              <Link
                href="/workshops"
                className="group/link mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-teal"
              >
                <span>Reserve a place</span>
                <ArrowRightIcon className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </div> */}
            <div className="absolute -right-2 top-8 hidden rounded-full border border-gold/40 bg-cream/80 px-4 py-2 text-[9.4px] uppercase tracking-[0.2em] text-ink backdrop-blur sm:block">
              <ImLocation className="inline-block w-4 h-4 mr-2 text-teal" />
              Raceview, Queensland
            </div>
          </div>
        </div>
      </section>

      {/* Values marquee */}
      <Marquee
        autoFill
        speed={50}
        pauseOnHover
        direction="left"
        className="py-4 bg-cream-deep/60"
      >
        {values.map((value) => (
          <span
            key={value}
            className="flex items-center gap-5 sm:gap-15 sm:pr-15 pr-5 text-[8.5px] sm:text-[10px] uppercase tracking-[0.28em] text-ink-soft"
          >
            {value}
            <span className="h-4 w-0.5 rounded-full bg-gold" />
          </span>
        ))}
      </Marquee>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Treatments & services"
            title="Your path to renewal"
            description="From deep relaxation to targeted therapies, find the care that meets you exactly where you are today."
            action={{ label: 'All treatments', href: '/treatments' }}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 90}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="bg-teal text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[5/4] overflow-hidden rounded-4xl">
                <Image
                  src="/images/approach.webp"
                  alt="A treatment room prepared for a guest"
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-3 rounded-2xl bg-cream p-5 text-ink shadow-xl sm:right-6">
                <p className="font-display text-4xl leading-none">1:1</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                  Only ever you
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gold-light">
              {/* <span className="h-px w-10 bg-gold-light/60" /> */}
              Our approach
            </p>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
              Fewer things, done properly.
            </h2>
            <p className="mt-6 max-w-lg text-xs sm:text-sm leading-relaxed text-cream/75">
              We look beyond symptoms to the whole you, blending science,
              energy, and intuition to support lasting wellbeing.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'A real conversation before any treatment begins',
                'Products chosen for your barrier',
                'A written plan you can actually follow at home',
                'Room to change your mind, pause, or simply rest',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-xs sm:text-sm text-cream/85"
                >
                  <span className="mt-0 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cream/30 text-xs sm:text-sm">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/approach"
              className="mt-9 inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3 text-[11px] uppercase tracking-[0.18em] text-cream transition hover:bg-cream hover:text-teal"
            >
              Read our philosophy
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="The store"
            title="Bring the healing home"
            description="Explore PEMF and THz technology handpicked for quality and effectiveness, with guidance from Shelley on what suits you best."
            action={{ label: 'Shop all products', href: '/store' }}
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-2 sm:gap-x-5 gap-y-10 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stories */}
      <section className="bg-cream-deep/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <StoryCarousel stories={stories} />
          </Reveal>
        </div>
      </section>

      {/* Journal */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="The journal"
            title="Words for your wellbeing"
            description="Read articles on holistic health, energy medicine, and mindful living, written to nourish and encourage you."
            action={{ label: 'Read the journal', href: '/blogs' }}
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-2 sm:gap-x-5 gap-y-10 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={index * 100}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-sky-light/70 px-6 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-cream/60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-cream/50 blur-3xl" />
            <p className="relative text-[10px] uppercase tracking-[0.32em] text-teal/70">
              Start here
            </p>
            <h2 className="relative mx-auto mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
              Not sure where to begin? Tell us what your week feels like.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-xs sm:text-sm text-ink-soft">
              Shelley answers every enquiry herself, usually within one business
              day.
            </p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="rounded-full bg-teal px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-cream transition hover:bg-ink"
              >
                Ask a question
              </Link>
              <Link
                href="/workshops"
                className="rounded-full border border-teal/30 px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-teal transition hover:bg-cream/60"
              >
                See workshops
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
