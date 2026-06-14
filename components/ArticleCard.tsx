import Link from "next/link";
import type { PostMeta } from "@/lib/content";

export default function ArticleCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">
        {post.category.replace("-", " ")}
      </p>
      <h3 className="mt-2 text-lg font-semibold text-gray-900">{post.title}</h3>
      <p className="mt-2 text-sm text-gray-600">{post.description}</p>
      <p className="mt-3 text-xs text-gray-400">{post.date}</p>
    </Link>
  );
}
