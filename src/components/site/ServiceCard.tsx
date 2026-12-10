import Image from 'next/image';
import Link from 'next/link';
import type { Service } from '@/lib/types';
import {
  formatServiceDuration,
  formatServicePrice,
  safeImage,
} from '@/lib/utils';
import { ArrowRightIcon } from '@/components/icons';

export default function ServiceCard({ service }: { service: Service }) {
  const durationLabel = formatServiceDuration(service);
  const priceLabel = formatServicePrice(service);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-sand/60 bg-white/60 transition duration-500 hover:-translate-y-1 hover:border-teal/20 hover:shadow-[0_24px_60px_-30px_rgba(22,48,60,0.35)]">
      <Link
        href={`/treatments/${service.slug}`}
        className="relative block aspect-video overflow-hidden"
      >
        <Image
          src={safeImage(service.image, '/images/service-massage.webp')}
          alt={service.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream/85 px-3 py-1 lg:text-[10px] sm:text-[9px] text-[8px] uppercase tracking-[0.18em] text-ink backdrop-blur">
          {durationLabel}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-[1.3rem] sm:text-[1.4rem] leading-tight text-ink">
            <Link
              href={`/treatments/${service.slug}`}
              className="hover:text-teal"
            >
              {service.name}
            </Link>
          </h3>
          <span className="shrink-0 text-sm text-ink-soft">{priceLabel}</span>
        </div>
        <p className="mt-3 flex-1 text-xs sm:text-sm line-clamp-3 leading-relaxed text-ink-soft">
          {service.description}
        </p>
        <Link
          href={`/treatments/${service.slug}`}
          className="group/link mt-5 inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-teal"
        >
          <span>Explore treatment</span>
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
