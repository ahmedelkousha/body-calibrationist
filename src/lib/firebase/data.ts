import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  increment,
  limit,
  query,
  setDoc,
  where,
  writeBatch,
  orderBy,
} from 'firebase/firestore';
import type { Database, Inquiry, ResourceKey } from '@/lib/types';
import { slugify } from '@/lib/utils';
import { getClientDb } from './client';

export type ResourceItem = Record<string, unknown> & { id: string };
export type ContentKey = Exclude<ResourceKey, 'inquiries'>;
export type ContentDatabase = Pick<Database, ContentKey>;

export async function readCollection<K extends ResourceKey>(
  key: K,
  direction: 'asc' | 'desc' = 'desc'
): Promise<Database[K]> {
  const { docs } = await getDocs(
    query(collection(getClientDb(), key), orderBy('createdAt', direction))
  );
  return docs.map((d) => ({ ...d.data(), id: d.id })) as unknown as Database[K];
}

export async function getBySlug<K extends ResourceKey>(
  key: K,
  slug: string
): Promise<Database[K][number] | undefined> {
  const snapshot = await getDocs(
    query(collection(getClientDb(), key), where('slug', '==', slug), limit(1))
  );
  if (snapshot.empty) return undefined;
  const doc = snapshot.docs[0];
  return {
    ...(doc.data() as Record<string, unknown>),
    id: doc.id,
  } as Database[K][number];
}

export async function createResource(
  key: ResourceKey,
  prefix: string,
  payload: Record<string, unknown>
): Promise<ResourceItem> {
  const db = getClientDb();
  const label = String(payload.slug || payload.title || payload.name || 'item');
  const baseSlug = slugify(label) || 'item';

  // Check if base slug is taken with a targeted single-document query
  const existing = await getDocs(
    query(collection(db, key), where('slug', '==', baseSlug), limit(1))
  );
  const slug = existing.empty
    ? baseSlug
    : `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

  const id = `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const record: ResourceItem = {
    ...payload,
    id,
    slug,
    createdAt: new Date().toISOString(),
  };

  await setDoc(doc(db, key, id), record);
  return record;
}

export async function updateResource(
  key: ResourceKey,
  id: string,
  patch: Record<string, unknown>
): Promise<ResourceItem> {
  await setDoc(doc(getClientDb(), key, id), patch, { merge: true });
  return { ...patch, id };
}

export async function deleteResource(
  key: ResourceKey,
  id: string
): Promise<void> {
  await deleteDoc(doc(getClientDb(), key, id));
}

export type PublicInquiry = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  notes?: string;
};

export type PublicNewsletter = Pick<PublicInquiry, 'email'>;

function formatInquiry(input: PublicInquiry) {
  return {
    name: input.name?.trim().slice(0, 200) || '',
    email: input.email?.trim().slice(0, 200) || '',
    phone: input.phone?.trim().slice(0, 60) || '',
    subject: input.subject?.trim().slice(0, 200) || 'Website enquiry',
    message: input.message?.trim().slice(0, 8000) || '',
    status: 'new' as const,
    notes: input.notes?.trim().slice(0, 2000) || '',
    createdAt: new Date().toISOString(),
  };
}

export async function createInquiry(input: PublicInquiry): Promise<string> {
  const db = getClientDb();
  const ref = doc(collection(db, 'inquiries'));
  await setDoc(ref, formatInquiry(input));
  return ref.id;
}

export async function updateInquiry(
  id: string,
  patch: Partial<Pick<Inquiry, 'status' | 'notes'>>
): Promise<void> {
  await setDoc(doc(getClientDb(), 'inquiries', id), patch, { merge: true });
}

export async function deleteInquiry(id: string): Promise<void> {
  await deleteDoc(doc(getClientDb(), 'inquiries', id));
}
export async function createNewsletter(
  input: PublicNewsletter
): Promise<string> {
  const db = getClientDb();
  const email = input.email.trim().toLowerCase();
  const ref = doc(db, 'newsletter', encodeURIComponent(email));
  await setDoc(ref, { email });
  return ref.id;
}

export async function createEventBooking(
  input: PublicInquiry,
  eventId: string
): Promise<void> {
  const db = getClientDb();
  const ref = doc(collection(db, 'inquiries'));
  const batch = writeBatch(db);

  batch.set(ref, formatInquiry(input));
  batch.update(doc(db, 'events', eventId), { booked: increment(1) });
  await batch.commit();
}
