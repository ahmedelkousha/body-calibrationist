"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
  zIndexClass?: string;
};

export function Modal({
  open,
  onClose,
  children,
  maxWidthClass = "max-w-lg",
  zIndexClass = "z-[80]",
}: ModalProps) {
  if (!open) return null;

  return (
    <div className={cn("fixed inset-0 flex items-center justify-center p-4", zIndexClass)}>
      <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cn(
          "relative z-10 w-full overflow-hidden rounded-[1.5rem] bg-cream shadow-2xl",
          maxWidthClass,
        )}
      >
        {children}
      </div>
    </div>
  );
}
