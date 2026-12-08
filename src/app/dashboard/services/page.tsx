import { resourceConfigs } from '@/lib/resource-config';
import ResourceManager from '@/components/dashboard/ResourceManager';

export const revalidate = 86400;
export const metadata = { title: 'Treatments & services | Dashboard' };

export default function Page() {
  return (
    <>
      <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
        Website
      </p>
      <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
        Treatments & services
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
        The treatments listed on the public site, their prices, durations and
        descriptions.
      </p>
      <ResourceManager config={resourceConfigs.services} />
    </>
  );
}
