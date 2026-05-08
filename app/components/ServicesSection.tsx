const SERVICES = [
  {
    num: "01",
    title: "Interior Painting",
    desc: "Two-story walls, high ceilings, complex stairwells, and open-concept spaces that other painters won't touch. We tackle jobs that require more preparation, more scaffolding, and more expertise. Every room gets careful masking, edge-perfect cutting, and a flawless rolled finish.",
    tags: ["Living Rooms", "High Ceilings", "Stairwells", "Complex Spaces"],
  },
  {
    num: "02",
    title: "Exterior Painting",
    desc: "Full home exterior refreshes for Hamilton and Burlington homeowners. We handle all prep — power washing, scraping, priming — before a single brush touches the siding. New construction and existing homes alike. Protecting your biggest investment starts with doing it right.",
    tags: ["House Exteriors", "New Construction", "Prep Work", "Siding"],
  },
  {
    num: "03",
    title: "Fence Staining & Outdoor Structures",
    desc: "Fences, sheds, outdoor living space ceilings, decks, and pergolas. Jonah and crew apply the same precision outdoors that they do inside. Proper oil-based stains that penetrate and protect, not just coat. Your backyard deserves the same quality as your living room.",
    tags: ["Fence Staining", "Shed Painting", "Outdoor Ceilings", "Deck Finishing"],
  },
  {
    num: "04",
    title: "Soffit & Trim Painting",
    desc: "Soffits, fascia boards, and exterior trim complete a home's look. We paint them as part of full exterior packages or as standalone projects. Clean lines, no drips onto siding or windows, and color-matched to the homeowner's spec.",
    tags: ["Soffits", "Fascia", "Exterior Trim", "Detail Work"],
  },
  {
    num: "05",
    title: "New Construction Painting",
    desc: "We work alongside builders and general contractors on new builds throughout the Hamilton-Burlington corridor. Reliable scheduling, clean trades, and product that passes inspection. Builders come back to Jonah because he shows up when he says he will.",
    tags: ["Builder Partnerships", "Inspection-Ready", "On-Schedule", "GC Coordination"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold mb-4 border"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              What We Do
            </span>
            <h2
              className="font-[family-name:var(--font-anton)] text-[clamp(2.5rem,6vw,6rem)] leading-none uppercase tracking-wide"
              style={{ color: "var(--ink)" }}
            >
              EVERY
              <br />
              SERVICE
            </h2>
          </div>
          <p className="md:max-w-xs text-[var(--ink-muted)] leading-relaxed">
            Interior, exterior, new construction, staining — we cover it all in
            Hamilton, Burlington, and Ancaster.
          </p>
        </div>

        {/* Service cards */}
        <div className="space-y-px border-t border-black/8">
          {SERVICES.map((svc) => (
            <div
              key={svc.num}
              className="group flex flex-col md:flex-row md:items-start gap-6 py-10 border-b border-black/8 hover:bg-[var(--surface)] transition-colors duration-200 -mx-4 px-4 rounded-xl"
            >
              {/* Number */}
              <div
                className="font-[family-name:var(--font-anton)] text-5xl leading-none tracking-wide flex-shrink-0 w-20 group-hover:text-[var(--accent)] transition-colors duration-200"
                style={{ color: "oklch(0.85 0.02 80)" }}
                aria-hidden="true"
              >
                {svc.num}
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3
                  className="font-[family-name:var(--font-anton)] text-3xl uppercase tracking-wide mb-3"
                  style={{ color: "var(--ink)" }}
                >
                  {svc.title}
                </h3>
                <p className="text-[var(--ink-muted)] leading-relaxed mb-4 max-w-2xl">
                  {svc.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider"
                      style={{
                        background: "var(--surface)",
                        color: "var(--ink-muted)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow */}
              <div
                className="flex-shrink-0 w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] transition-all duration-200 self-start mt-1"
                aria-hidden="true"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="group-hover:stroke-white transition-colors duration-200"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 10L10 2M10 2H4M10 2V8" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
