"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn, safeImage } from "@/lib/utils";
import { PlusIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { dashboardInputClass } from "@/components/ui/FormControls";

export const STUDIO_IMAGES = [
  "/images/service-massage.webp",
  "/images/service-facial.webp",
  "/images/service-skin.webp",
  "/images/service-ritual.webp",
  "/images/product-oil.webp",
  "/images/product-serum.webp",
  "/images/product-balm.webp",
  "/images/product-kit.webp",
  "/images/blog-1.webp",
  "/images/blog-2.webp",
  "/images/blog-3.webp",
  "/images/workshop.webp",
  "/images/story-1.webp",
  "/images/story-2.webp",
  "/images/story-3.webp",
  "/images/approach.webp",
  "/images/hero.webp",
];

export function FormField({
  label,
  required,
  help,
  full,
  children,
}: {
  label: string;
  required?: boolean;
  help?: string;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn(full && "sm:col-span-2")}>
      <label className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-ink-soft">
        <span>
          {label}
          {required && <span className="text-gold"> *</span>}
        </span>
        {help && (
          <span className="hidden text-[9px] normal-case tracking-normal text-ink-soft/60 sm:inline">
            {help}
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

export function ImagePickerField({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <FormField
      label="Cover image"
      full
      help="Choose from the studio library. Drop in a new file at public/images to add more."
    >
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {STUDIO_IMAGES.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-lg border-2 transition",
                value === option
                  ? "border-teal ring-2 ring-teal/20"
                  : "border-transparent hover:border-sand",
              )}
            >
              <Image src={option} alt="" fill sizes="100px" className="object-cover" />
            </button>
          ))}
        </div>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="/images/your-image.webp"
          className={dashboardInputClass}
        />
      </div>
    </FormField>
  );
}

export function CheckboxField({
  label,
  description,
  checked,
  onChange,
  full,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  full?: boolean;
}) {
  return (
    <FormField label={label} full={full}>
      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-sand bg-white/60 px-3.5 py-2.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="h-4 w-4 accent-teal"
        />
        <span className="text-sm text-ink-soft">{description}</span>
      </label>
    </FormField>
  );
}

export function ResourceTableShell({
  columns,
  loading,
  loadingLabel,
  empty,
  hasFilters,
  singular,
  plural,
  totalCount,
  filteredCount,
  onNew,
  children,
}: {
  columns: string[];
  loading: boolean;
  loadingLabel: string;
  empty: boolean;
  hasFilters: boolean;
  singular: string;
  plural: string;
  totalCount: number;
  filteredCount: number;
  onNew: () => void;
  children: ReactNode;
}) {
  return (
    <>
      <div className="mt-4 overflow-hidden rounded-2xl border border-sand/60 bg-white/70">
        <div className="hidden grid-cols-12 gap-4 border-b border-sand/60 px-5 py-3 text-[10px] uppercase tracking-[0.16em] text-ink-soft md:grid">
          <span className="col-span-6">Item</span>
          <span className="col-span-2">Status</span>
          {columns.map((col) => (
            <span key={col} className="col-span-1">
              {col}
            </span>
          ))}
          <span className="col-span-2 text-right">Actions</span>
        </div>

        {loading ? (
          <div className="px-6 py-16 text-center">
            <p className="font-display text-xl text-ink">{loadingLabel}</p>
            <p className="mt-1 text-sm text-ink-soft">
              Reading the collection from Cloud Firestore.
            </p>
          </div>
        ) : empty ? (
          <div className="px-6 py-14 text-center">
            <p className="font-display text-xl text-ink">Nothing here yet</p>
            <p className="mt-1 text-sm text-ink-soft">
              {hasFilters
                ? "No matches for these filters."
                : `Create your first ${singular} to see it on the website.`}
            </p>
            <button
              onClick={onNew}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-cream transition hover:bg-ink"
            >
              <PlusIcon className="h-3 w-3" />
              <span>New {singular}</span>
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-sand/50">{children}</ul>
        )}
      </div>
      <p className="mt-3 text-[11px] text-ink-soft">
        Showing {filteredCount} of {totalCount} {plural.toLowerCase()}
      </p>
    </>
  );
}

export function ResourceRowIdentity({
  title,
  subtitle,
  image,
}: {
  title: string;
  subtitle?: string;
  image?: string;
}) {
  const safe = image ? safeImage(image) : "";
  return (
    <div className="col-span-6 flex min-w-0 items-center gap-3">
      {safe ? (
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
          <Image src={safe} alt="" fill sizes="48px" className="object-cover" />
        </div>
      ) : (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cream-deep font-display text-ink-soft">
          {title.charAt(0)}
        </div>
      )}
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink">{title}</p>
        {subtitle && <p className="truncate text-xs text-ink-soft">{subtitle}</p>}
      </div>
    </div>
  );
}

export function ResourceRowActions({
  publicHref,
  onEdit,
  onDelete,
}: {
  publicHref?: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="col-span-2 flex items-center gap-2 md:justify-end">
      {publicHref && (
        <Link
          href={publicHref}
          target="_blank"
          title="View on website"
          className="rounded-lg border border-sand/70 p-2 text-ink-soft transition hover:border-teal hover:text-teal"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.4}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 6H17.25m0 0v3.75M17.25 6l-4.5 4.5M10.5 18H6.75m0 0v-3.75M6.75 18l4.5-4.5"
            />
          </svg>
        </Link>
      )}
      <button
        onClick={onEdit}
        className="rounded-lg border border-sand/70 px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-ink transition hover:border-teal hover:text-teal"
      >
        Edit
      </button>
      <button
        onClick={onDelete}
        className="rounded-lg border border-transparent p-2 text-ink-soft transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        title="Delete"
        aria-label="Delete"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.4}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.74 9l-.35 9m-4.78 0L9.26 9m9.97-3.21c.34.05.68.11 1.02.17m-1.02-.17-1.05 13.66a2.25 2.25 0 0 1-2.24 2.08H8.06a2.25 2.25 0 0 1-2.24-2.08L4.77 5.79m14.46 0a48.1 48.1 0 0 0-3.48-.4m-11 0c.34-.06.68-.12 1.02-.17m0 0a48.1 48.1 0 0 1 3.48-.4m7.5 0v-.92c0-1.18-.91-2.16-2.09-2.2a51.9 51.9 0 0 0-3.32 0c-1.18.04-2.09 1.02-2.09 2.2v.92m7.5 0a48.7 48.7 0 0 0-7.5 0"
          />
        </svg>
      </button>
    </div>
  );
}

export function EditorModal({
  open,
  isNew,
  title,
  singular,
  saving,
  error,
  onClose,
  onSubmit,
  children,
}: {
  open: boolean;
  isNew: boolean;
  title: string;
  singular: string;
  saving: boolean;
  error: string;
  onClose: () => void;
  onSubmit: (event: React.FormEvent) => void;
  children: ReactNode;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-3xl rounded-[1.75rem]"
      zIndexClass="z-[80]"
    >
      <div className="flex items-start justify-between border-b border-sand/70 px-6 py-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
            {isNew ? "Create" : "Edit"}
          </p>
          <h2 className="mt-1 font-display text-2xl text-ink">{title}</h2>
        </div>
        <button onClick={onClose} className="p-1 text-ink-soft hover:text-ink" aria-label="Close">
          ✕
        </button>
      </div>
      <form onSubmit={onSubmit}>
        <div className="grid max-h-[65vh] gap-4 overflow-y-auto px-6 py-5 sm:grid-cols-2">
          {children}
        </div>
        {error && <p className="px-6 text-xs text-rose-600">{error}</p>}
        <div className="flex flex-col-reverse gap-3 border-t border-sand/70 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] uppercase tracking-[0.14em] text-ink-soft hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-teal px-7 py-3 text-[11px] uppercase tracking-[0.16em] text-cream transition hover:bg-ink disabled:opacity-60"
          >
            {saving ? "Saving…" : isNew ? `Create ${singular}` : "Save changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function DeleteConfirmModal({
  open,
  singular,
  itemTitle,
  saving,
  onClose,
  onConfirm,
}: {
  open: boolean;
  singular: string;
  itemTitle: string;
  saving: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} maxWidthClass="max-w-sm" zIndexClass="z-[85]">
      <div className="p-6">
        <p className="font-display text-2xl text-ink">Delete this {singular}?</p>
        <p className="mt-2 text-sm text-ink-soft">
          “{itemTitle}” will be removed from the website. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-ink-soft"
          >
            Keep it
          </button>
          <button
            onClick={onConfirm}
            disabled={saving}
            className="rounded-full bg-rose-600 px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-white hover:bg-rose-700 disabled:opacity-60"
          >
            {saving ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
