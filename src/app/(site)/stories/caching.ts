import { unstable_cache } from 'next/cache';
import { readCollection } from '@/lib/firebase/data';

export const getStories = unstable_cache(
  () => readCollection('stories'),
  ['stories'],
  { tags: ['stories'], revalidate: false }
);