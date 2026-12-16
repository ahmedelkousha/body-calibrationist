"use client";

import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/types";
import BlogCard from "./BlogCard";
import { cn } from "@/lib/utils";
import Reveal from "../ui/Reveal";

const PAGE_SIZE = 6;

export default function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts],
  );
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = category === "All" ? posts : posts.filter((post) => post.category === category);
  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  function selectCategory(item: string) {
    setCategory(item);
    setVisible(PAGE_SIZE); // start from the first batch when the filter changes
  }

  return (
    <div>
      <div className="flex flex-nowrap flex-row overflow-x-auto snap-x snap-mandatory gap-2 border-y border-sand/60 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => selectCategory(item)}
            className={cn(
              "snap-start whitespace-nowrap rounded-full border px-4 py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] transition",
              category === item
                ? "border-teal bg-teal text-cream"
                : "border-sand text-ink-soft hover:border-teal/40 hover:text-ink",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-2 sm:gap-x-5 gap-y-10 lg:grid-cols-3">
        {shown.map((post, index) => (
          <Reveal key={post.id} delay={index * 80}>
          <BlogCard key={post.id} post={post} />
          </Reveal>
        ))}
      </div>

      {filtered.length > PAGE_SIZE && (
        <div className="mt-14 flex flex-col items-center gap-4">
          <p className="text-[11px] uppercase tracking-[0.16em] text-ink-soft" aria-live="polite">
            Showing {shown.length} of {filtered.length}
          </p>
          {remaining > 0 && (
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-full border border-teal px-8 py-3 text-[11px] uppercase tracking-[0.18em] text-teal transition hover:bg-teal hover:text-cream"
            >
              Load more
            </button>
          )}
        </div>
      )}
    </div>
  );
}