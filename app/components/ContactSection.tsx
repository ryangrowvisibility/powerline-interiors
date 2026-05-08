export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-28 px-6"
      style={{ background: "var(--surface)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — oversized phone CTA */}
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold mb-6 border"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              Get In Touch
            </span>
            <h2
              className="font-[family-name:var(--font-anton)] text-[clamp(2rem,5vw,4.5rem)] leading-none uppercase tracking-wide mb-8"
              style={{ color: "var(--ink)" }}
            >
              READY TO
              <br />
              START?
            </h2>
            <p className="text-[var(--ink-muted)] leading-relaxed mb-10 max-w-sm">
              Call or text Jonah directly. He answers during business hours and
              often has same-week availability. Free in-person estimates — no
              obligation.
            </p>

            {/* Big phone number */}
            <a
              href="tel:9053798338"
              className="group block"
              aria-label="Call Powerline Interiors at 905-379-8338"
            >
              <div
                className="inline-flex items-center gap-4 px-8 py-6 rounded-2xl hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                style={{ background: "var(--ink)" }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--accent)" }}
                  aria-hidden="true"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.45-1.45a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                  </svg>
                </div>
                <div>
                  <div
                    className="font-[family-name:var(--font-anton)] text-3xl tracking-wide text-white leading-none"
                  >
                    905-379-8338
                  </div>
                  <div className="text-white/50 text-xs mt-1 font-medium uppercase tracking-wider">
                    Call or text Jonah
                  </div>
                </div>
              </div>
            </a>
          </div>

          {/* Right — contact details */}
          <div className="space-y-6 pt-4">
            {[
              {
                label: "Phone",
                value: "905-379-8338",
                href: "tel:9053798338",
              },
              {
                label: "Service Area",
                value: "Hamilton, Burlington, Ancaster & surrounding communities",
                href: null,
              },
              {
                label: "Hours",
                value: "Monday–Friday, closes 6 PM",
                href: null,
              },
              {
                label: "Services",
                value: "Interior painting, exterior painting, fence staining, soffits, new construction",
                href: null,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-6 rounded-2xl"
                style={{ background: "white", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}
              >
                <p
                  className="text-xs uppercase tracking-widest font-semibold mb-1"
                  style={{ color: "var(--accent)" }}
                >
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-[var(--ink)] font-semibold hover:text-[var(--accent)] transition-colors duration-200"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-[var(--ink-muted)]">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
