"use client";

import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/types";
import fetchRevalidate from "@/lib/auth/fetchRevalidate";
import { cn, formatDateShort } from "@/lib/utils";
import { ErrorBanner, ToastPill } from "@/components/dashboard/Feedback";
import { StatusBadge } from "@/components/dashboard/ui";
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

type BlogForm = Omit<BlogPost, "id" | "slug" | "createdAt">;

function emptyBlogForm(): BlogForm {
  return {
    title: "",
    excerpt: "",
    content: "",
    category: "Skin",
    author: "Shelley",
    readMinutes: 4,
    image: "/images/blog-1.webp",
    featured: false,
    status: "draft",
    publishedAt: new Date().toISOString().slice(0, 10),
  };
}

export default function BlogsManager() {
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
  } = useResourceCollection("blogs", "blg", "article", "Journal");

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState<BlogPost | "new" | null>(null);
  const [form, setForm] = useState<BlogForm>(emptyBlogForm);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (items ?? []).filter((post) => {
      if (filter !== "all" && post.status !== filter) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q)
      );
    });
  }, [items, query, filter]);

  function openNew() {
    setForm(emptyBlogForm());
    setError("");
    setEditing("new");
  }

  function openEdit(post: BlogPost) {
    setForm({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      author: post.author,
      readMinutes: post.readMinutes,
      image: post.image,
      featured: post.featured,
      status: post.status,
      publishedAt: (post.publishedAt ?? "").slice(0, 10),
    });
    setError("");
    setEditing(post);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const ok =
      editing === "new" ? await create(form) : await update((editing as BlogPost).id, form);
    if (ok) {
      await fetchRevalidate("blogs");
      setEditing(null);
    }
  }

  async function handleDelete() {
    await confirmDelete();
    await fetchRevalidate("blogs");
  }

  return (
    <div>
      <ResourceToolbar
        plural="Journal"
        singular="article"
        query={query}
        onQueryChange={setQuery}
        filterLabel="All statuses"
        filterOptions={["published", "draft"]}
        filter={filter}
        onFilterChange={setFilter}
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
        columns={["Published", "Read"]}
        loading={items === null}
        loadingLabel="Loading journal…"
        empty={filtered.length === 0}
        hasFilters={Boolean(query || filter !== "all")}
        singular="article"
        plural="Journal"
        totalCount={(items ?? []).length}
        filteredCount={filtered.length}
        onNew={openNew}
      >
        {filtered.map((post) => (
          <li
            key={post.id}
            className="grid grid-cols-1 gap-4 px-4 py-4 transition hover:bg-cream/40 md:grid-cols-12 md:items-center md:px-5"
          >
            <ResourceRowIdentity title={post.title} subtitle={post.category} image={post.image} />

            <div className="col-span-2 flex items-center gap-2">
              <StatusBadge status={post.status} />
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Published
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">
                {post.publishedAt ? formatDateShort(post.publishedAt) : "—"}
              </span>
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Read
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">{post.readMinutes}</span>
            </div>

            <ResourceRowActions
              publicHref={`/blogs/${post.slug}`}
              onEdit={() => openEdit(post)}
              onDelete={() => setDeleting(post)}
            />
          </li>
        ))}
      </ResourceTableShell>

      <ToastPill message={toast} />

      <EditorModal
        open={Boolean(editing)}
        isNew={editing === "new"}
        title={editing === "new" ? "New article" : editing?.title ?? ""}
        singular="article"
        saving={saving}
        error={error}
        onClose={() => setEditing(null)}
        onSubmit={save}
      >
        <FormField label="Title" required full>
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Why your skin barrier matters"
            className={dashboardInputClass}
          />
        </FormField>

        <FormField
          label="Excerpt"
          required
          full
          help="One or two sentences shown on cards and in search results."
        >
          <textarea
            required
            rows={3}
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className={cn(dashboardInputClass, "resize-y leading-relaxed")}
          />
        </FormField>

        <FormField
          label="Article"
          full
          help="Use ## for headings, > for quotes, - for lists and **bold** for emphasis."
        >
          <textarea
            rows={9}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className={cn(dashboardInputClass, "resize-y leading-relaxed")}
          />
        </FormField>

        <FormField label="Category" required>
          <select
            required
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={dashboardInputClass}
          >
            {["Skin", "Wellbeing", "Rituals", "Ingredients"].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Author" required>
          <input
            required
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Read time (minutes)">
          <input
            type="number"
            min={1}
            max={60}
            value={form.readMinutes}
            onChange={(e) => setForm({ ...form, readMinutes: Number(e.target.value) })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Publish date">
          <input
            type="date"
            value={form.publishedAt}
            onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
            className={dashboardInputClass}
          />
        </FormField>

        <ImagePickerField value={form.image} onChange={(image) => setForm({ ...form, image })} />

        <CheckboxField
          label="Feature on the homepage"
          description="Yes, show this prominently"
          checked={form.featured}
          onChange={(featured) => setForm({ ...form, featured })}
        />

        <FormField label="Status" required>
          <select
            required
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as BlogPost["status"] })
            }
            className={dashboardInputClass}
          >
            <option value="published">published</option>
            <option value="draft">draft</option>
          </select>
        </FormField>
      </EditorModal>

      <DeleteConfirmModal
        open={Boolean(deleting)}
        singular="article"
        itemTitle={deleting?.title ?? ""}
        saving={saving}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
