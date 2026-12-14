import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import { formatDate, safeImage } from "@/lib/utils";

export default function BlogCard({ post}: { post: BlogPost; compact?: boolean }) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/blogs/${post.slug}`}
        className="relative block overflow-hidden aspect-video rounded-[1.75rem] bg-cream-deep"
      >
        <Image
          src={safeImage(post.image, "/images/blog-1.webp")}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 lg:text-[10px] sm:text-[9px] text-[8px] uppercase tracking-[0.2em] text-ink backdrop-blur">
          {post.category}
        </span>
      </Link>
      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center gap-3 text-[9px] sm:text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span className="h-1 w-1 rounded-full bg-gold" />
          <span>{post.readMinutes} min read</span>
        </div>
        <h3 className="mt-2 font-display text-[1.3rem] sm:text-[1.4rem] leading-snug text-ink">
          <Link href={`/blogs/${post.slug}`} className="transition hover:text-teal">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-xs sm:text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
      </div>
    </article>
  );
}
