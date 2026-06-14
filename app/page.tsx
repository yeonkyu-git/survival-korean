import Link from "next/link";
import { CATEGORIES, getAllPosts } from "@/lib/content";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
          K-Culture Guide
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Your friendly guide to Korean culture, language, food, travel, and
          entertainment — written for curious people around the world.
        </p>
      </section>

      <AdSlot />

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-gray-900">Explore by Category</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className="block rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">Latest Articles</h2>
        {posts.length === 0 ? (
          <p className="mt-4 text-gray-500">New articles are coming soon.</p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
