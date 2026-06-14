import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-ink-faint sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Survival Korean. All rights reserved.</p>
        <nav className="flex gap-4">
          <Link href="/about" className="hover:text-brand">
            About
          </Link>
          <Link href="/contact" className="hover:text-brand">
            Contact
          </Link>
          <Link href="/privacy-policy" className="hover:text-brand">
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
