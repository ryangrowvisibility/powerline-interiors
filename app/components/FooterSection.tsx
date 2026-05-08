export default function FooterSection() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="py-12 px-6 border-t border-black/8"
      style={{ background: "var(--ink)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p
            className="font-[family-name:var(--font-anton)] text-xl tracking-wide text-white mb-1"
          >
            POWERLINE INTERIORS
          </p>
          <p className="text-white/40 text-sm">
            Hamilton&apos;s painter who takes the jobs others walk away from.
          </p>
        </div>

        <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
          {[
            { label: "Services", href: "#services" },
            { label: "Work", href: "#work" },
            { label: "About", href: "#about" },
            { label: "FAQ", href: "#faq" },
            { label: "Contact", href: "#contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/50 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="text-right">
          <a
            href="tel:9053798338"
            className="text-white font-semibold hover:text-[var(--accent)] transition-colors duration-200 block mb-1"
          >
            905-379-8338
          </a>
          <p className="text-white/30 text-xs">
            &copy; {year} Powerline Interiors
          </p>
        </div>
      </div>
    </footer>
  );
}
