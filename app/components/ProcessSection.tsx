const STEPS = [
  {
    num: "1",
    title: "Call or Text",
    desc: "Reach out to Jonah at 905-379-8338. Describe the job — size, surfaces, colors in mind. He'll ask clarifying questions to understand scope before visiting.",
  },
  {
    num: "2",
    title: "On-Site Assessment",
    desc: "Jonah walks the space in person. He checks ceiling height, surface condition, accessibility challenges, and any prep work needed. No guessing — he prices what he sees.",
  },
  {
    num: "3",
    title: "Detailed Written Quote",
    desc: "You receive a clear, itemized estimate with no vague line items. Labour, materials, number of coats, and expected timeline are all spelled out before you commit.",
  },
  {
    num: "4",
    title: "Prep & Protection",
    desc: "Furniture is moved and covered, floors are protected, and every edge is masked before paint touches a surface. Prep is where most painters cut corners. We don't.",
  },
  {
    num: "5",
    title: "Painting",
    desc: "Jonah and crew apply primer where needed, cut clean edges, and roll consistent texture in every direction. Two coats minimum for coverage. High ceilings and complex spaces get the same precision as an 8-foot wall.",
  },
  {
    num: "6",
    title: "Cleanup & Walkthrough",
    desc: "Everything is cleaned, furniture is restored to position, and Jonah walks the completed work with you. If anything needs a touch-up, it happens before we leave.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span
            className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold mb-4 border"
            style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
          >
            How It Works
          </span>
          <h2
            className="font-[family-name:var(--font-anton)] text-[clamp(2.5rem,6vw,6rem)] leading-none uppercase tracking-wide"
            style={{ color: "var(--ink)" }}
          >
            FROM FIRST
            <br />
            CALL TO
            <br />
            <span style={{ color: "var(--accent)" }}>FINAL COAT</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="group p-1.5 rounded-2xl"
              style={{ background: "var(--surface)" }}
            >
              <div
                className="p-7 rounded-[calc(1rem-0.375rem)] h-full"
                style={{
                  background: "#ffffff",
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.8)",
                }}
              >
                <div
                  className="font-[family-name:var(--font-anton)] text-6xl leading-none tracking-wide mb-4 group-hover:text-[var(--accent)] transition-colors duration-200"
                  style={{ color: "oklch(0.88 0.02 80)" }}
                  aria-hidden="true"
                >
                  {step.num}
                </div>
                <h3
                  className="font-[family-name:var(--font-anton)] text-xl uppercase tracking-wide mb-3"
                  style={{ color: "var(--ink)" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
