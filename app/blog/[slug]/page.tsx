import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug, getCategoryInfo } from "@/lib/content";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const categoryInfo = getCategoryInfo(post.category);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">
        {categoryInfo?.title ?? post.category}
      </p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">{post.title}</h1>
      <p className="mt-2 text-sm text-gray-400">{post.date}</p>

      <AdSlot />

      <article className="prose prose-gray mt-8 max-w-none">
        <MDXRemote source={post.content} />
      </article>

      <AdSlot />
    </main>
  );
}
