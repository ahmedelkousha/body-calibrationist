import { unstable_cache } from 'next/cache';
import { readCollection } from '@/lib/firebase/data';

export const getProducts = unstable_cache(
  () => readCollection('products'),
  ['products'],
  { tags: ['products'], revalidate: false }
);