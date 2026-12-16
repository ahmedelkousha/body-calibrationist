import { unstable_cache } from 'next/cache';
import { readCollection } from '@/lib/firebase/data';

export const getServices = unstable_cache(
  () => readCollection('services'),
  ['services'],
  { tags: ['services'], revalidate: false }
);