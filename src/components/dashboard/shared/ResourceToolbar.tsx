"use client";

import { PlusIcon } from "@/components/ui/icons";
import { RefreshButton } from "@/components/dashboard/Feedback";

export function ResourceToolbar({
  plural,
  singular,
  query,
  onQueryChange,
  filterLabel,
  filterOptions,
  filter,
  onFilterChange,
  isRefreshing,
  onRefresh,
  onNew,
}: {
  plural: string;
  singular: string;
  query: string;
  onQueryChange: (value: string) => void;
  filterLabel?: string;
  filterOptions?: string[];
  filter?: string;
  onFilterChange?: (value: string) => void;
  isRefreshing: boolean;
  onRefresh: () => void;
  onNew: () => void;
}) {
  return (
    <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-sand/60 bg-white/60 p-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={`Search ${plural.toLowerCase()}…`}
          className="w-full rounded-xl border border-transparent bg-transparent py-2 pl-9 pr-3 text-sm outline-none placeholder:text-ink-soft/60 focus:border-sand"
        />
        <svg
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.4}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.2-5.2m0 0A7.5 7.5 0 1 0 5.2 5.2a7.5 7.5 0 0 0 10.6 10.6Z"
          />
        </svg>
      </div>

      {filterOptions && onFilterChange && (
        <select
          value={filter}
          onChange={(event) => onFilterChange(event.target.value)}
          className="rounded-xl border border-sand/70 bg-white/70 px-3 py-2 text-sm outline-none focus:border-teal"
        >
          <option value="all">{filterLabel ?? "All"}</option>
          {filterOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )}

      <RefreshButton
        refreshing={isRefreshing}
        onClick={onRefresh}
        className="rounded-xl px-3.5 py-2.5 tracking-[0.14em] text-ink-soft"
      />

      <button
        onClick={onNew}
        className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-cream transition hover:bg-ink"
      >
        <PlusIcon className="h-3 w-3" />
        <span>New {singular}</span>
      </button>
    </div>
  );
}
