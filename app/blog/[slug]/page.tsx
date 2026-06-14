import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug, getCategoryInfo } from "@/lib/content";
import PhraseCard from "@/components/PhraseCard";

const mdxComponents = { Phrase: PhraseCard };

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
      <p className="inline-block rounded-full bg-brand-light px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark">
        {categoryInfo?.title ?? post.category}
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{post.title}</h1>
      <p className="mt-2 text-sm text-ink-faint">{post.date}</p>

      <article className="prose prose-gray mt-8 max-w-none">
        <MDXRemote source={post.content} components={mdxComponents} />
      </article>
    </main>
  );
}
