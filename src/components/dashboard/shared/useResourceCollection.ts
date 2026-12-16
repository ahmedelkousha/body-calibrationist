"use client";

import { useEffect, useState } from "react";
import type { Database } from "@/lib/types";
import {
  createResource,
  deleteResource,
  readCollection,
  updateResource,
  type ContentKey,
} from "@/lib/firebase/data";
import { useToast } from "@/components/dashboard/Feedback";

export function useResourceCollection<K extends ContentKey>(
  key: K,
  prefix: string,
  singular: string,
  plural: string,
) {
  type Item = Database[K][number];

  const [items, setItems] = useState<Item[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<Item | null>(null);
  const { toast, showToast } = useToast(3000);

  useEffect(() => {
    let cancelled = false;
    readCollection(key)
      .then((rows) => {
        if (!cancelled) setItems(rows as Item[]);
      })
      .catch(() => {
        if (!cancelled) {
          setItems([]);
          setLoadError(
            "Could not load this collection from Firestore. Check that you are signed in and that firestore.rules is deployed.",
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  async function refreshData() {
    setIsRefreshing(true);
    try {
      const rows = (await readCollection(key)) as Item[];
      setItems(rows);
      setLoadError("");
      showToast(`${plural} refreshed`);
    } catch {
      setLoadError(
        "Could not load this collection from Firestore. Check that you are signed in and that firestore.rules is deployed.",
      );
    } finally {
      setIsRefreshing(false);
    }
  }

  async function create(payload: Record<string, unknown>): Promise<boolean> {
    setSaving(true);
    setError("");
    try {
      const saved = (await createResource(key, prefix, payload)) as unknown as Item;
      setItems((current) => [saved, ...(current ?? [])]);
      showToast(`${singular} created`);
      return true;
    } catch {
      setError("Could not save. Please check the fields, your sign-in and firestore.rules.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function update(id: string, patch: Record<string, unknown>): Promise<boolean> {
    setSaving(true);
    setError("");
    try {
      const saved = (await updateResource(key, id, patch)) as unknown as Item;
      setItems((current) =>
        (current ?? []).map((item) => (item.id === saved.id ? { ...item, ...saved } : item)),
      );
      showToast(`${singular} updated`);
      return true;
    } catch {
      setError("Could not save. Please check the fields, your sign-in and firestore.rules.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleting) return;
    setSaving(true);
    try {
      await deleteResource(key, deleting.id);
      setItems((current) => (current ?? []).filter((item) => item.id !== deleting.id));
      setDeleting(null);
      showToast(`${singular} deleted`);
    } catch {
      showToast(
        "Could not delete this item. Check that you are signed in and that firestore.rules is deployed.",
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
