import { unstable_cache } from 'next/cache';
import { readCollection } from '@/lib/firebase/data';

export const getBlogs = unstable_cache(
  () => readCollection('blogs'),
  ['blogs'],
  { tags: ['blogs'], revalidate: false }
);