"use client";

import { useMemo, useState } from "react";
import type { Story } from "@/lib/types";
import fetchRevalidate from "@/lib/auth/fetchRevalidate";
import { cn } from "@/lib/utils";
import { ErrorBanner, ToastPill } from "@/components/dashboard/Feedback";
import { dashboardInputClass } from "@/components/ui/FormControls";
import {
  CheckboxField,
  DeleteConfirmModal,
  EditorModal,
  FormField,
  ImagePickerField,
  ResourceRowActions,
  ResourceRowIdentity,
  ResourceTableShell,
} from "@/components/dashboard/shared/ResourcePrimitives";
import { ResourceToolbar } from "@/components/dashboard/shared/ResourceToolbar";
import { useResourceCollection } from "@/components/dashboard/shared/useResourceCollection";

type StoryForm = Omit<Story, "id" | "createdAt">;

function emptyStoryForm(): StoryForm {
  return {
    name: "",
    headline: "",
    quote: "",
    service: "Signature Holistic Massage",
    rating: 5,
    image: "/images/story-1.webp",
    featured: true,
  };
}

export default function StoriesManager() {
  const {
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
  } = useResourceCollection("stories", "str", "story", "Transformation Stories");

  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Story | "new" | null>(null);
  const [form, setForm] = useState<StoryForm>(emptyStoryForm);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (items ?? []).filter((story) => {
      if (!q) return true;
      return (
        story.name.toLowerCase().includes(q) ||
        story.headline.toLowerCase().includes(q) ||
        story.service.toLowerCase().includes(q)
      );
    });
  }, [items, query]);

  function openNew() {
    setForm(emptyStoryForm());
    setError("");
    setEditing("new");
  }

  function openEdit(story: Story) {
    setForm({
      name: story.name,
      headline: story.headline,
      quote: story.quote,
      service: story.service,
      rating: story.rating,
      image: story.image,
      featured: story.featured,
    });
    setError("");
    setEditing(story);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const ok =
      editing === "new" ? await create(form) : await update((editing as Story).id, form);
    if (ok) {
      await fetchRevalidate("stories");
      setEditing(null);
    }
  }

  async function handleDelete() {
    await confirmDelete();
    await fetchRevalidate("stories");
  }

  return (
    <div>
      <ResourceToolbar
        plural="Transformation Stories"
        singular="story"
        query={query}
        onQueryChange={setQuery}
        isRefreshing={isRefreshing}
        onRefresh={refreshData}
        onNew={openNew}
      />

      {loadError && (
        <div className="mt-4">
          <ErrorBanner message={loadError} />
        </div>
      )}

      <ResourceTableShell
        columns={["Rating"]}
        loading={items === null}
        loadingLabel="Loading transformation stories…"
        empty={filtered.length === 0}
        hasFilters={Boolean(query)}
        singular="story"
        plural="Transformation Stories"
        totalCount={(items ?? []).length}
        filteredCount={filtered.length}
        onNew={openNew}
      >
        {filtered.map((story) => (
          <li
            key={story.id}
            className="grid grid-cols-1 gap-4 px-4 py-4 transition hover:bg-cream/40 md:grid-cols-12 md:items-center md:px-5"
          >
            <ResourceRowIdentity
              title={story.name}
              subtitle={story.service}
              image={story.image}
            />

            <div className="col-span-2 flex items-center gap-2">
              <span className="text-xs text-ink-soft">—</span>
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Rating
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">{story.rating}</span>
            </div>

            <ResourceRowActions
              onEdit={() => openEdit(story)}
              onDelete={() => setDeleting(story)}
            />
          </li>
        ))}
      </ResourceTableShell>

      <ToastPill message={toast} />

      <EditorModal
        open={Boolean(editing)}
        isNew={editing === "new"}
        title={editing === "new" ? "New story" : editing?.name ?? ""}
        singular="story"
        saving={saving}
        error={error}
        onClose={() => setEditing(null)}
        onSubmit={save}
      >
        <FormField label="Client name" required>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Amelia R."
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Treatment" required>
          <input
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Headline" required full>
          <input
            required
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            placeholder="The first routine that held"
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Quote" required full>
          <textarea
            required
            rows={3}
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
            className={cn(dashboardInputClass, "resize-y leading-relaxed")}
          />
        </FormField>

        <FormField label="Rating">
          <input
            type="number"
            min={1}
            max={5}
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            className={dashboardInputClass}
          />
        </FormField>

        <ImagePickerField value={form.image} onChange={(image) => setForm({ ...form, image })} />

        <CheckboxField
          label="Show in the homepage carousel"
          description="Yes, show this prominently"
          checked={form.featured}
          onChange={(featured) => setForm({ ...form, featured })}
        />
      </EditorModal>

      <DeleteConfirmModal
        open={Boolean(deleting)}
        singular="story"
        itemTitle={deleting?.name ?? ""}
        saving={saving}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
