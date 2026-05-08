"use client";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 backdrop-blur-sm border-b border-black/8 py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="font-[family-name:var(--font-anton)] text-xl tracking-wide text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-200"
          aria-label="Powerline Interiors home"
        >
          POWERLINE INTERIORS
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {[
            { label: "Services", href: "#services" },
            { label: "Work", href: "#work" },
            { label: "About", href: "#about" },
            { label: "FAQ", href: "#faq" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:9053798338"
          className="group flex items-center gap-2 bg-[var(--ink)] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[var(--accent)] transition-all duration-300 active:scale-[0.97]"
          aria-label="Call Powerline Interiors"
        >
          <span>905-379-8338</span>
          <span
            className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center group-hover:translate-x-0.5 transition-transform duration-200"
            aria-hidden="true"
          >
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
              <path d="M1 8L8 1M8 1H2M8 1V7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
