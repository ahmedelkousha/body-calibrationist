import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getServices } from '../caching';
import { notFound } from 'next/navigation';
import { getServiceOptions, safeImage } from '@/lib/utils';
import Markdown from '@/components/ui/Markdown';
import ServiceCard from '@/components/treatments/ServiceCard';
import ServiceOptionPicker from '@/components/treatments/ServiceOptionPicker';
import { ArrowRightIcon } from '@/components/ui/icons';

const getService = async (slug: string) =>
  (await getServices()).find((b) => b.slug === slug);

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: 'Treatment not found' };
  return {
    title: service.name,
    description: service.description,
    openGraph: {
      title: service.name,
      description: service.description,
      images: [service.image],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const services = await getServices();
  const others = services.filter((item) => item.id !== service.id).slice(0, 3);
  const options = getServiceOptions(service);

  return (
    <>
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <nav className="flex items-center flex-wrap gap-2 text-[9px] sm:text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link href="/treatments" className="hover:text-ink">
            Treatments
          </Link>
          <span>/</span>
          <span className="text-ink">{service.name}</span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-14">
        <div className="lg:col-span-6">
          <div className="relative aspect-5/4 overflow-hidden rounded-4xl bg-cream-deep">
            <Image
              src={safeImage(service.image, '/images/service-massage.webp')}
              alt={service.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 lg:pt-4">
          <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-gold">
            Treatment
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-4 font-display text-xl italic text-teal">
            {service.tagline}
          </p>
          <p className="mt-5 text-xs sm:text-sm leading-relaxed text-ink-soft">
            {service.description}
          </p>

          <ServiceOptionPicker
            slug={service.slug}
            serviceName={service.name}
            options={options}
          />

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-2 text-xs sm:text-[13px] text-ink-soft"
              >
                <span className="text-gold"><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="#c2a06a"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-astroid preview-icon"
                >
                  <path d="M12.983 21.186a1 1 0 0 1-1.966 0 10 10 0 0 0-8.203-8.203 1 1 0 0 1 0-1.966 10 10 0 0 0 8.203-8.203 1 1 0 0 1 1.966 0 10 10 0 0 0 8.203 8.203 1 1 0 0 1 0 1.966 10 10 0 0 0-8.203 8.203" />
                </svg></span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-sand/60 bg-white/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl text-ink">
              About this treatment
            </h2>
            <p className="mt-3 text-sm text-ink-soft">
              Everything that happens, and what it is best suited to.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Markdown content={service.longDescription} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            You may also like
          </h2>
          <Link
            href="/treatments"
            className="group/link inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-teal hover:text-ink"
          >
            <span>All treatments</span>
            <ArrowRightIcon className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {others.map((item) => (
            <ServiceCard key={item.id} service={item} />
          ))}
        </div>
      </section>
    </>
  );
}
