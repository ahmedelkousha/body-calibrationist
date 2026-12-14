"use client";

import { useState } from "react";
import { createNewsletter } from "@/lib/firebase/data";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error" | "exists">("idle");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email) return;
    setState("loading");
    try {
      await createNewsletter({
        email: email.trim().toLowerCase()
      });
      setState("done");
      setEmail("");
    } catch (err) {
  const code = (err as { code?: string }).code;
  setState(code === "permission-denied" ? "exists" : "error");
}
  }

  if (state === "done") {
    return (
      <p className="mt-5 rounded-2xl border border-cream/20 bg-cream/10 px-4 py-3 text-sm text-cream">
        You&apos;re in. Thanks for joining us.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 max-w-[85vw] sm:w-auto">
      <div className="flex items-center gap-2 rounded-full border border-cream/25 bg-cream/5 px-2 py-1.5">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm text-cream outline-none placeholder:text-cream/40"
          required
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="rounded-full bg-cream px-4 py-1.5 text-xs font-medium text-teal transition hover:bg-gold-light disabled:opacity-60"
        >
          {state === "loading" ? "…" : "Join"}
        </button>
      </div>
      {state === "error" && <p className="mt-2 text-xs text-gold-light">Something went wrong. Please try again.</p>}
      {state === "exists" && <p className="mt-2 text-xs text-gold-light">You&apos;re already in our list, thank you for joining us!</p>}
    </form>
  );
}
