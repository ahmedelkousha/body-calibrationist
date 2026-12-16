"use client";

import { useMemo, useState } from "react";
import type { Service, ServiceOption } from "@/lib/types";
import fetchRevalidate from "@/lib/auth/fetchRevalidate";
import { cn, formatServiceDuration, formatServicePrice } from "@/lib/utils";
import { ErrorBanner, ToastPill } from "@/components/dashboard/Feedback";
import { ServiceOptionsEditor } from "./ServiceOptionsEditor";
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

type ServiceForm = Omit<Service, "id" | "slug" | "createdAt"> & {
  benefitsText: string;
};

function emptyServiceForm(): ServiceForm {
  return {
    name: "",
    tagline: "",
    description: "",
    longDescription: "",
    enquiryOnly: false,
    options: [{ id: "opt-1", label: "", duration: 60, price: 150 }],
    image: "/images/service-massage.webp",
    benefits: [],
    benefitsText: "",
    featured: false,
  };
}

export default function ServicesManager() {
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
  } = useResourceCollection("services", "svc", "treatment", "Treatments & Services");

  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Service | "new" | null>(null);
  const [form, setForm] = useState<ServiceForm>(emptyServiceForm);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (items ?? []).filter((service) => {
      if (!q) return true;
      return (
        service.name.toLowerCase().includes(q) ||
        service.tagline.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q)
      );
    });
  }, [items, query]);

  function openNew() {
    setForm(emptyServiceForm());
    setError("");
    setEditing("new");
  }

  function openEdit(service: Service) {
    setForm({
      name: service.name,
      tagline: service.tagline,
      description: service.description,
      longDescription: service.longDescription,
      enquiryOnly: Boolean(service.enquiryOnly),
      options: service.enquiryOnly
        ? []
        : Array.isArray(service.options)
          ? service.options.map((opt) => ({ ...opt }))
          : [],
      image: service.image,
      benefits: service.benefits ?? [],
      benefitsText: Array.isArray(service.benefits) ? service.benefits.join(", ") : "",
      featured: service.featured,
    });
    setError("");
    setEditing(service);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();

    let cleanOptions: ServiceOption[] = [];
    if (!form.enquiryOnly) {
      cleanOptions = (form.options ?? [])
        .filter((opt) => Number(opt.duration) > 0 && Number(opt.price) >= 0)
        .map((opt, index) => {
          const duration = Math.round(Number(opt.duration));
          const price = Number(opt.price);
          const label = typeof opt.label === "string" ? opt.label.trim() : "";
          const id =
            typeof opt.id === "string" && opt.id.trim()
              ? opt.id.trim()
              : `opt-${duration}-${index + 1}-${Math.random().toString(36).slice(2, 5)}`;
          return label ? { id, label, duration, price } : { id, duration, price };
        });

      if (cleanOptions.length === 0) {
        setError("Add at least one duration and price option, or mark as enquiry required.");
        return;
      }
    }

    const payload = {
      name: form.name,
      tagline: form.tagline,
      description: form.description,
      longDescription: form.longDescription,
      enquiryOnly: Boolean(form.enquiryOnly),
      options: cleanOptions,
      image: form.image,
      benefits: form.benefitsText
        .split(",")
        .map((entry) => entry.trim())
        .filter(Boolean),
      featured: form.featured,
    };

    const ok =
      editing === "new" ? await create(payload) : await update((editing as Service).id, payload);
    if (ok) {
      await fetchRevalidate("services");
      setEditing(null);
    }
  }

  async function handleDelete() {
    await confirmDelete();
    await fetchRevalidate("services");
  }

  return (
    <div>
      <ResourceToolbar
        plural="Treatments & Services"
        singular="treatment"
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
        columns={["Duration", "Price"]}
        loading={items === null}
        loadingLabel="Loading treatments & services…"
        empty={filtered.length === 0}
        hasFilters={Boolean(query)}
        singular="treatment"
        plural="Treatments & Services"
        totalCount={(items ?? []).length}
        filteredCount={filtered.length}
        onNew={openNew}
      >
        {filtered.map((service) => (
          <li
            key={service.id}
            className="grid grid-cols-1 gap-4 px-4 py-4 transition hover:bg-cream/40 md:grid-cols-12 md:items-center md:px-5"
          >
            <ResourceRowIdentity
              title={service.name}
              subtitle={service.tagline}
              image={service.image}
            />

            <div className="col-span-2 flex items-center gap-2">
              <span className="text-xs text-ink-soft">—</span>
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Duration
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">
                {formatServiceDuration(service)}
              </span>
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Price
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">
                {formatServicePrice(service)}
              </span>
            </div>

            <ResourceRowActions
              publicHref={`/treatments/${service.slug}`}
              onEdit={() => openEdit(service)}
              onDelete={() => setDeleting(service)}
            />
          </li>
        ))}
      </ResourceTableShell>

      <ToastPill message={toast} />

      <EditorModal
        open={Boolean(editing)}
        isNew={editing === "new"}
        title={editing === "new" ? "New treatment" : editing?.name ?? ""}
        singular="treatment"
        saving={saving}
        error={error}
        onClose={() => setEditing(null)}
        onSubmit={save}
      >
        <FormField label="Treatment name" required full>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Tagline" required full>
          <input
            required
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            placeholder="Slow, intentional bodywork."
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Card description" required full>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={cn(dashboardInputClass, "resize-y leading-relaxed")}
          />
        </FormField>

        <FormField label="Full description" full help="Markdown supported.">
          <textarea
            rows={9}
            value={form.longDescription}
            onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
            className={cn(dashboardInputClass, "resize-y leading-relaxed")}
          />
        </FormField>

        <CheckboxField
          label="Enquiry required first (no fixed duration or price)"
          description="Yes, require an enquiry before setting duration and price"
          checked={Boolean(form.enquiryOnly)}
          onChange={(enquiryOnly) => setForm({ ...form, enquiryOnly })}
          full
        />

        {!form.enquiryOnly && (
          <FormField
            label="Duration & price options"
            full
            help="Add one or more duration and price options (e.g. 60 min / $155, 90 min / $210)."
          >
            <ServiceOptionsEditor
              options={form.options}
              onChange={(options) => setForm({ ...form, options })}
              inputClass={dashboardInputClass}
            />
          </FormField>
        )}

        <FormField label="Benefits" full help="Separate each benefit with a comma.">
          <input
            value={form.benefitsText}
            onChange={(e) => setForm({ ...form, benefitsText: e.target.value })}
            placeholder="Deep rest, Better sleep, Release of tension"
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
      </EditorModal>

      <DeleteConfirmModal
        open={Boolean(deleting)}
        singular="treatment"
        itemTitle={deleting?.name ?? ""}
        saving={saving}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
