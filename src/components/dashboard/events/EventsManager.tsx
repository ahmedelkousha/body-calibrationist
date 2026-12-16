"use client";

import { useMemo, useState } from "react";
import type { Event } from "@/lib/types";
import fetchRevalidate from "@/lib/auth/fetchRevalidate";
import { cn, formatDateShort, formatPrice } from "@/lib/utils";
import { ErrorBanner, ToastPill } from "@/components/dashboard/Feedback";
import { StatusBadge } from "@/components/dashboard/ui";
import { dashboardInputClass } from "@/components/ui/FormControls";
import {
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

type EventForm = Omit<Event, "id" | "slug" | "createdAt">;

function emptyEventForm(): EventForm {
  return {
    title: "",
    description: "",
    longDescription: "",
    date: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    time: "6:30pm – 8:30pm",
    location: "The Studio, 14 Marine Parade",
    price: 65,
    capacity: 12,
    booked: 0,
    image: "/images/workshop.webp",
    status: "upcoming",
  };
}

export default function EventsManager() {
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
  } = useResourceCollection("events", "evt", "event", "Workshops & Events");

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState<Event | "new" | null>(null);
  const [form, setForm] = useState<EventForm>(emptyEventForm);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (items ?? []).filter((event) => {
      if (filter !== "all" && event.status !== filter) return false;
      if (!q) return true;
      return (
        event.title.toLowerCase().includes(q) || event.location.toLowerCase().includes(q)
      );
    });
  }, [items, query, filter]);

  function openNew() {
    setForm(emptyEventForm());
    setError("");
    setEditing("new");
  }

  function openEdit(event: Event) {
    setForm({
      title: event.title,
      description: event.description,
      longDescription: event.longDescription,
      date: (event.date ?? "").slice(0, 10),
      time: event.time,
      location: event.location,
      price: event.price,
      capacity: event.capacity,
      booked: event.booked,
      image: event.image,
      status: event.status,
    });
    setError("");
    setEditing(event);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const ok =
      editing === "new" ? await create(form) : await update((editing as Event).id, form);
    if (ok) {
      await fetchRevalidate("events");
      setEditing(null);
    }
  }

  async function handleDelete() {
    await confirmDelete();
    await fetchRevalidate("events");
  }

  return (
    <div>
      <ResourceToolbar
        plural="Workshops & Events"
        singular="event"
        query={query}
        onQueryChange={setQuery}
        filterLabel="All statuses"
        filterOptions={["upcoming", "sold-out", "past"]}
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
        columns={["Date", "Price"]}
        loading={items === null}
        loadingLabel="Loading workshops & events…"
        empty={filtered.length === 0}
        hasFilters={Boolean(query || filter !== "all")}
        singular="event"
        plural="Workshops & Events"
        totalCount={(items ?? []).length}
        filteredCount={filtered.length}
        onNew={openNew}
      >
        {filtered.map((event) => (
          <li
            key={event.id}
            className="grid grid-cols-1 gap-4 px-4 py-4 transition hover:bg-cream/40 md:grid-cols-12 md:items-center md:px-5"
          >
            <ResourceRowIdentity
              title={event.title}
              subtitle={event.location}
              image={event.image}
            />

            <div className="col-span-2 flex items-center gap-2">
              <StatusBadge status={event.status} />
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Date
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">
                {event.date ? formatDateShort(event.date) : "—"}
              </span>
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Price
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">
                {formatPrice(event.price)}
              </span>
            </div>

            <ResourceRowActions
              publicHref="/workshops"
              onEdit={() => openEdit(event)}
              onDelete={() => setDeleting(event)}
            />
          </li>
        ))}
      </ResourceTableShell>

      <ToastPill message={toast} />

      <EditorModal
        open={Boolean(editing)}
        isNew={editing === "new"}
        title={editing === "new" ? "New event" : editing?.title ?? ""}
        singular="event"
        saving={saving}
        error={error}
        onClose={() => setEditing(null)}
        onSubmit={save}
      >
        <FormField label="Event title" required full>
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Short description" required full>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={cn(dashboardInputClass, "resize-y leading-relaxed")}
          />
        </FormField>

        <FormField label="Full description" full>
          <textarea
            rows={9}
            value={form.longDescription}
            onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
            className={cn(dashboardInputClass, "resize-y leading-relaxed")}
          />
        </FormField>

        <FormField label="Date" required>
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Time" required>
          <input
            required
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            placeholder="6:30pm – 8:30pm"
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Location" required full>
          <input
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Price (AUD)" required>
          <input
            type="number"
            required
            min={0}
            step={5}
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Capacity" required>
          <input
            type="number"
            required
            min={1}
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Seats booked">
          <input
            type="number"
            min={0}
            value={form.booked}
            onChange={(e) => setForm({ ...form, booked: Number(e.target.value) })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Status" required>
          <select
            required
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as Event["status"] })
            }
            className={dashboardInputClass}
          >
            <option value="upcoming">upcoming</option>
            <option value="sold-out">sold-out</option>
            <option value="past">past</option>
          </select>
        </FormField>

        <ImagePickerField value={form.image} onChange={(image) => setForm({ ...form, image })} />
      </EditorModal>

      <DeleteConfirmModal
        open={Boolean(deleting)}
        singular="event"
        itemTitle={deleting?.title ?? ""}
        saving={saving}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
