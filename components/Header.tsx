import Link from "next/link";

const navLinks = [
  { href: "/culture", label: "Culture" },
  { href: "/language", label: "Language" },
  { href: "/entertainment", label: "Entertainment" },
  { href: "/travel-food", label: "Travel & Food" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-brand">
          K-Culture Guide
        </Link>
        <nav className="flex flex-wrap gap-4 text-sm font-medium text-gray-700">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
