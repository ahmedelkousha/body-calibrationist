"use client";

import type { ServiceOption } from "@/lib/types";
import { PlusIcon } from "@/components/ui/icons";

export function ServiceOptionsEditor({
  options,
  onChange,
  inputClass,
}: {
  options: ServiceOption[];
  onChange: (next: ServiceOption[]) => void;
  inputClass: string;
}) {
  function updateRow(index: number, patch: Partial<ServiceOption>) {
    onChange(options.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function addRow() {
    onChange([
      ...options,
      {
        id: `opt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
        label: "",
        duration: 60,
        price: 150,
      },
    ]);
  }

  function removeRow(index: number) {
    onChange(options.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-2.5">
      {options.map((option, index) => (
        <div
          key={option.id || index}
          className="grid grid-cols-12 items-end gap-2 rounded-xl border border-sand/70 bg-white/50 p-2.5"
        >
          <div className="col-span-12 sm:col-span-5">
            <span className="mb-1 block text-[9px] uppercase tracking-[0.14em] text-ink-soft">
              Label (optional)
            </span>
            <input
              type="text"
              value={option.label ?? ""}
              onChange={(event) => updateRow(index, { label: event.target.value })}
              placeholder="e.g. Signature"
              aria-label="Option label"
              className={inputClass}
            />
          </div>
          <div className="col-span-5 sm:col-span-3">
            <span className="mb-1 block text-[9px] uppercase tracking-[0.14em] text-ink-soft">
              Duration (min)
            </span>
            <input
              type="number"
              min={15}
              max={300}
              required
              value={option.duration ?? ""}
              onChange={(event) => updateRow(index, { duration: Number(event.target.value) })}
              placeholder="60"
              aria-label="Duration in minutes"
              className={inputClass}
            />
          </div>
          <div className="col-span-5 sm:col-span-3">
            <span className="mb-1 block text-[9px] uppercase tracking-[0.14em] text-ink-soft">
              Price (AUD)
            </span>
            <input
              type="number"
              min={0}
              step="any"
              required
              value={option.price ?? ""}
              onChange={(event) => updateRow(index, { price: Number(event.target.value) })}
              placeholder="150"
              aria-label="Price in AUD"
              className={inputClass}
            />
          </div>
          <button
            type="button"
            onClick={() => removeRow(index)}
            disabled={options.length <= 1}
            aria-label="Remove option"
            className="col-span-2 flex h-[42px] items-center justify-center rounded-xl border border-sand text-xs text-ink-soft transition hover:border-red-300 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40 sm:col-span-1"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={addRow}
        className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white/70 px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-ink transition hover:border-teal hover:text-teal"
      >
        <PlusIcon className="h-3 w-3" />
        Add option
      </button>
    </div>
  );
}
