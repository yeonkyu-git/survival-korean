import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the K-Culture Guide team.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
      <div className="prose prose-gray mt-6 max-w-none">
        <p>
          Have a question, suggestion, or correction? We'd love to hear from you.
        </p>
        <p>
          You can reach us at{" "}
          <a href="mailto:contact@example.com">contact@example.com</a>.
        </p>
        <p className="text-sm text-gray-500">
          (Site owner: replace this with your real contact email before launch.)
        </p>
      </div>
    </main>
  );
}
