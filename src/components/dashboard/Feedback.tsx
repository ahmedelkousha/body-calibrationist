"use client";

import { useCallback, useRef, useState } from "react";
import { RefreshIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function useToast(durationMs = 2600) {
  const [toast, setToast] = useState("");
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (message: string) => {
      setToast(message);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setToast("");
        timerRef.current = null;
      }, durationMs);
    },
    [durationMs],
  );

  return { toast, showToast };
}

export function ToastPill({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[90] rounded-full bg-ink px-5 py-3 text-sm text-cream shadow-xl">
      {message}
    </div>
  );
}

export function RefreshButton({
  refreshing,
  onClick,
  className,
}: {
  refreshing: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={refreshing}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-sand bg-white/70 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-ink transition hover:border-teal hover:text-teal disabled:opacity-50",
        className,
      )}
    >
      <RefreshIcon className={cn("h-3.5 w-3.5", refreshing && "animate-spin text-teal")} />
      Refresh
    </button>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
      {message}
    </div>
  );
}
