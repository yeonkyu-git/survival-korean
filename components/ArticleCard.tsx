import Link from "next/link";
import type { PostMeta } from "@/lib/content";

export default function ArticleCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <p className="inline-block rounded-full bg-brand-light px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark">
        {post.category.replace("-", " ")}
      </p>
      <h3 className="mt-3 text-lg font-bold text-ink">{post.title}</h3>
      <p className="mt-2 text-sm text-ink-muted">{post.description}</p>
      <p className="mt-3 text-xs text-ink-faint">{post.date}</p>
    </Link>
  );
}
