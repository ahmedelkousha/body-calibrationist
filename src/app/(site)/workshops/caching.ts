import { unstable_cache } from 'next/cache';
import { readCollection } from '@/lib/firebase/data';

export const getEvents = unstable_cache(
  () => readCollection('events'),
  ['events'],
  { tags: ['events'], revalidate: false }
);