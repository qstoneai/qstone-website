import Link from "next/link";

const navLinks = [
  { href: "/about", label: "회사소개" },
  { href: "/services", label: "서비스" },
  { href: "/contact", label: "문의" },
];

export default function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-white/7 backdrop-blur-md"
      style={{ backgroundColor: "rgba(7, 12, 20, 0.88)" }}
    >
      <nav className="mx-auto max-w-6xl px-6 flex h-14 items-center justify-between">
        <Link
          href="/"
          className="text-sm font-bold tracking-[0.15em] text-slate-100"
        >
          QSTONE
        </Link>

        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-slate-400 hover:text-slate-100 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded border border-accent px-4 py-1.5 text-xs font-semibold text-accent hover:bg-accent/10 transition-colors"
          >
            문의하기
          </Link>
        </div>
      </nav>
    </header>
  );
}
