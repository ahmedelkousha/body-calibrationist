import { resourceConfigs } from '@/lib/resource-config';
import ResourceManager from '@/components/dashboard/ResourceManager';

export const revalidate = 86400;
export const metadata = { title: 'The journal | Dashboard' };

export default function Page() {
  return (
    <>
      <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
        Content
      </p>
      <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
        The journal
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
        Write, edit and publish articles. Drafts stay hidden from the public
        site.
      </p>
      <ResourceManager config={resourceConfigs.blogs} />
    </>
  );
}
