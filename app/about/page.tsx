import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about K-Culture Guide and what we cover.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">About K-Culture Guide</h1>
      <div className="prose prose-gray mt-6 max-w-none">
        <p>
          K-Culture Guide is a friendly resource for people around the world who are
          curious about Korea — its culture, language, food, travel, and entertainment.
        </p>
        <p>
          Whether you're planning a trip, picking up Korean phrases from your favorite
          dramas, or just want to understand everyday customs a little better, our goal
          is to explain things in a clear, approachable way for readers with no prior
          background.
        </p>
        <p>
          We're a small, independent site and we're constantly adding new guides.
          If there's a topic you'd love to see covered, feel free to{" "}
          <a href="/contact">get in touch</a>.
        </p>
      </div>
    </main>
  );
}
