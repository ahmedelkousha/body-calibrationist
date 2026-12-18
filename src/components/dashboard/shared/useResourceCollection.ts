'use client';

import { useState } from 'react';
import type { Database } from '@/lib/types';
import {
  createResource,
  deleteResource,
  readCollection,
  updateResource,
  type ContentKey,
} from '@/lib/firebase/data';
import { useToast } from '@/components/dashboard/Feedback';
import { useStudioData } from '@/components/dashboard/StudioDataProvider';

const LOAD_ERROR =
  'Could not load this collection from Firestore. Check that you are signed in and that firestore.rules is deployed.';
const SAVE_ERROR =
  'Could not save. Please check the fields, your sign-in and firestore.rules.';

export function useResourceCollection<K extends ContentKey>(
  key: K,
  prefix: string,
  singular: string,
  plural: string
) {
  type Item = Database[K][number];

  const { data, setData, error: dataError, refresh } = useStudioData();
  const [refreshError, setRefreshError] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState<Item | null>(null);
  const { toast, showToast } = useToast(3000);

  // null means "still loading"
  const items: Item[] | null = data
    ? (data[key] as unknown as Item[])
    : dataError
      ? []
      : null;

  const loadError = refreshError || (!data && dataError ? LOAD_ERROR : '');

  // Writes to the shared data, so every dashboard page sees the change
  function setItems(change: (current: Item[]) => Item[]) {
    setData((current) =>
      current
        ? { ...current, [key]: change(current[key] as unknown as Item[]) }
        : current
    );
  }

  async function refreshData() {
    setIsRefreshing(true);
    try {
      // The first load failed, so fetch everything again
      if (!data) {
        await refresh();
        return;
      }
      const rows = (await readCollection(key)) as Item[];
      setItems(() => rows);
      setRefreshError('');
      showToast(`${plural} refreshed`);
    } catch {
      setRefreshError(LOAD_ERROR);
    } finally {
      setIsRefreshing(false);
    }
  }

  async function create(payload: Record<string, unknown>): Promise<boolean> {
    setSaving(true);
    setError('');
    try {
      const saved = (await createResource(
        key,
        prefix,
        payload
      )) as unknown as Item;
      setItems((current) => [saved, ...current]);
      showToast(`${singular} created`);
      return true;
    } catch (err) {
      console.error('Create failed:', err);
      setError(SAVE_ERROR);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function update(
    id: string,
    patch: Record<string, unknown>
  ): Promise<boolean> {
    setSaving(true);
    setError('');
    try {
      const saved = (await updateResource(key, id, patch)) as unknown as Item;
      setItems((current) =>
        current.map((item) =>
          item.id === saved.id ? { ...item, ...saved } : item
        )
      );
      showToast(`${singular} updated`);
      return true;
    } catch (err) {
      console.error('Update failed:', err);
      setError(SAVE_ERROR);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleting) return;
    const { id } = deleting;
    setSaving(true);
    try {
      await deleteResource(key, id);
      setItems((current) => current.filter((item) => item.id !== id));
      setDeleting(null);
      showToast(`${singular} deleted`);
    } catch (err) {
      console.error('Delete failed:', err);
      showToast(
        'Could not delete this item. Check that you are signed in and that firestore.rules is deployed.'
      );
    } finally {
      setSaving(false);
    }
  }

  return {
    items,
    loadError,
    isRefreshing,
    saving,
    error,
    setError,
    deleting,
    setDeleting,
    toast,
    refreshData,
    create,
    update,
    confirmDelete,
  };
}
