"use client";

import Link from "next/link";
import { useState } from "react";
import type { ServiceOption } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

type Props = {
  slug: string;
  serviceName: string;
  options: ServiceOption[];
};

export default function ServiceOptionPicker({ slug, serviceName, options }: Props) {
  const [selectedId, setSelectedId] = useState(options[0]?.id ?? "default");

  if (options.length === 0) {
    return (
      <>
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full bg-cream-deep px-4 py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-ink">
            By enquiry
          </span>
          <span className="rounded-full bg-sky-light/70 px-4 py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-teal">
            One-to-one
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/contact?treatment=${encodeURIComponent(serviceName)}`}
            className="rounded-full bg-teal px-8 py-3.5 text-center text-[11px] uppercase tracking-[0.18em] text-cream transition hover:bg-ink"
          >
            Enquire to book
          </Link>
        </div>
        <p className="mt-4 text-[11px] text-ink-soft">
          Duration and pricing are determined after a brief consultation. We&apos;ll reply within one
          business day.
        </p>
      </>
    );
  }

  const selected = options.find((option) => option.id === selectedId) ?? options[0];
  const hasMultiple = options.length > 1;

  const checkoutHref = hasMultiple
    ? `/checkout/service/${slug}?option=${encodeURIComponent(selected.id)}`
    : `/checkout/service/${slug}`;

  return (
    <>
      {hasMultiple ? (
        <div className="mt-8">
          <p className="text-[10px] uppercase tracking-[0.24em] text-ink-soft">Choose duration</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {options.map((option) => {
              const active = option.id === selected.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedId(option.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] transition",
                    active
                      ? "border-teal bg-teal text-cream"
                      : "border-sand bg-cream-deep/60 text-ink hover:border-teal/50",
                  )}
                >
                  {option.label ? `${option.label} · ` : ""}
                  {option.duration} min · {formatPrice(option.price)}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full bg-cream-deep px-4 py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-ink">
            {selected.duration} minutes
          </span>
          <span className="rounded-full bg-cream-deep px-4 py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-ink">
            {formatPrice(selected.price)}
          </span>
          <span className="rounded-full bg-sky-light/70 px-4 py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-teal">
            One-to-one
          </span>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href={checkoutHref}
          className="rounded-full bg-teal px-8 py-3.5 text-center text-[11px] uppercase tracking-[0.18em] text-cream transition hover:bg-ink"
        >
          Reserve &amp; pay · {formatPrice(selected.price)}
        </Link>
        <Link
          href={`/contact?treatment=${encodeURIComponent(serviceName)}`}
          className="rounded-full border border-sand px-8 py-3.5 text-center text-[11px] uppercase tracking-[0.18em] text-ink transition hover:border-teal hover:text-teal"
        >
          Enquire first
        </Link>
      </div>
      <p className="mt-4 text-[11px] text-ink-soft">
        Secure card payment through Stripe. We&apos;ll confirm your appointment time by email.
      </p>
    </>
  );
}
