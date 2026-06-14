import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Survival Korean and what we cover.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">About Survival Korean</h1>
      <div className="prose prose-gray mt-6 max-w-none">
        <p>
          Survival Korean is a simple, free guide that teaches American travelers the
          Korean phrases they actually need — organized by the real situations you'll
          run into on a trip to Korea: airports, taxis, hotels, restaurants, shopping,
          and more.
        </p>
        <p>
          We assume zero prior knowledge of Korean. Every phrase comes with the Korean
          text, an easy-to-read romanization, and a plain-English meaning, so you can
          start using it right away — even on your first trip.
        </p>
        <p>
          We're a small, independent site and we're constantly adding new guides.
          If there's a situation you'd love to see covered, feel free to{" "}
          <a href="/contact">get in touch</a>.
        </p>
      </div>
    </main>
  );
}
