import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Survival Korean team.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">
        Contact Us
      </h1>
      <div className="prose prose-gray mt-6 max-w-none">
        <p>
          Have a question, suggestion, or correction? We'd love to hear from
          you.
        </p>
        <p>
          You can reach us at{" "}
          <a href="mailto:yk0924.kim@gmail.com">yk0924.kim@gmail.com</a>.
        </p>
      </div>
    </main>
  );
}
