import Link from "next/link";
import { CATEGORIES, getAllPosts } from "@/lib/content";
import ArticleCard from "@/components/ArticleCard";

const CATEGORY_ICONS: Record<string, string> = {
  basics: "👋",
  airport: "✈️",
  accommodation: "🏨",
  dining: "🍜",
  shopping: "🛍️",
  emergency: "🆘",
};

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Speak Korean for every step of your trip
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-muted">
          Simple, situation-based Korean phrases for absolute beginners.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-ink">Explore by Situation</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className="block rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="text-3xl">{CATEGORY_ICONS[category.slug]}</span>
              <h3 className="mt-3 text-lg font-bold text-ink">{category.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-ink">Latest Guides</h2>
        {posts.length === 0 ? (
          <p className="mt-4 text-ink-faint">New guides are coming soon.</p>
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
