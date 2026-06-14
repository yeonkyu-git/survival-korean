import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Survival Korean.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">Privacy Policy</h1>
      <div className="prose prose-gray mt-6 max-w-none">
        <p>Last updated: June 2026</p>

        <h2>Overview</h2>
        <p>
          This Privacy Policy explains how Survival Korean ("we", "us", or "our")
          handles information when you visit our website. We respect your privacy
          and aim to be transparent about the data practices on this site.
        </p>

        <h2>Cookies and Advertising</h2>
        <p>
          This site may use cookies and similar technologies, including those from
          third-party advertising partners such as Google AdSense, to serve ads and
          measure their performance. Google and its partners may use cookies to serve
          ads based on a user's prior visits to this website or other websites.
        </p>
        <p>
          You can opt out of personalized advertising by visiting{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>
          . You can also learn more about how Google uses information from sites that
          use its services at{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            policies.google.com/technologies/partner-sites
          </a>
          .
        </p>

        <h2>Third-Party Links</h2>
        <p>
          Our site may contain links to external websites. We are not responsible for
          the content or privacy practices of those sites.
        </p>

        <h2>Analytics</h2>
        <p>
          We may use analytics tools to understand how visitors use our site, such as
          which pages are most popular. This information is aggregated and does not
          personally identify you.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any changes will be
          posted on this page with an updated revision date.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please visit our{" "}
          <a href="/contact">Contact</a> page.
        </p>
      </div>
    </main>
  );
}
