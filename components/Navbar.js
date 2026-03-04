import Link from "next/link";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="container-page flex items-center justify-between py-4">
        <Link href="/" className="heading text-lg font-bold uppercase tracking-[0.18em]">
          Pete McPherson
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

