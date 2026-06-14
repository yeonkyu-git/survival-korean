import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, getCategoryInfo, getPostsByCategory, type Category } from "@/lib/content";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const info = getCategoryInfo(category as Category);
  if (!info) return {};

  return {
    title: info.title,
    description: info.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const info = getCategoryInfo(category as Category);
  if (!info) notFound();

  const posts = getPostsByCategory(info.slug);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">{info.title}</h1>
      <p className="mt-2 max-w-2xl text-gray-600">{info.description}</p>

      <AdSlot />

      {posts.length === 0 ? (
        <p className="mt-8 text-gray-500">No articles yet — check back soon.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}
