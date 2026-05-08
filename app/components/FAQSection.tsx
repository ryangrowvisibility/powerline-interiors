"use client";
import { useState } from "react";

const FAQS = [
  {
    q: "Do you offer free estimates?",
    a: "Yes. Jonah visits the site in person and provides a detailed written estimate at no charge. We don't quote over the phone — in-person assessment means accurate pricing.",
  },
  {
    q: "What areas do you serve?",
    a: "Powerline Interiors serves Hamilton, Burlington, Ancaster, Dundas, Stoney Creek, Waterdown, Oakville, and Grimsby. If you're in the broader Hamilton-Burlington corridor, call and ask — we may be able to travel.",
  },
  {
    q: "Do you take on high-ceiling and complex interior jobs?",
    a: "Yes — this is a specialty. Jonah's crew handles two-story walls, stairwells, cathedral ceilings, and complex access situations that other painters decline. We bring the proper equipment and scaffolding when needed.",
  },
  {
    q: "What paints and products do you use?",
    a: "We work with premium interior and exterior paints from major manufacturers. For exterior projects we recommend oil-based stains on wood for proper penetration. Product selection is always discussed with the homeowner before work begins.",
  },
  {
    q: "How quickly can you start?",
    a: "Same-week availability is often possible for residential jobs. New construction and larger commercial projects are scheduled based on build timelines — Jonah works with your general contractor's schedule.",
  },
  {
    q: "Are you insured?",
    a: "Yes. Powerline Interiors carries liability insurance for all work performed. Ask Jonah for documentation when you call.",
  },
  {
    q: "What's included in the price?",
    a: "Labour, all prep work (masking, covering furniture, protecting floors), paint application (primer plus two finish coats minimum), and cleanup. Materials are itemized in the written estimate.",
  },
  {
    q: "What are your hours?",
    a: "Powerline Interiors operates Monday through Friday, closing at 6 PM. Jonah is reachable by phone or text at 905-379-8338 for scheduling inquiries.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-14">
          <span
            className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold mb-4 border"
            style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
          >
            FAQ
          </span>
          <h2
            className="font-[family-name:var(--font-anton)] text-[clamp(2.5rem,6vw,5rem)] leading-none uppercase tracking-wide"
            style={{ color: "var(--ink)" }}
          >
            COMMON
            <br />
            QUESTIONS
          </h2>
        </div>

        <div className="space-y-1">
          {FAQS.map((faq, i) => (
            <div key={i} className="border-b border-black/8">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left group"
                aria-expanded={open === i}
              >
                <span
                  className="font-semibold text-base group-hover:text-[var(--accent)] transition-colors duration-200 pr-4"
                  style={{ color: "var(--ink)" }}
                >
                  {faq.q}
                </span>
                <span
                  className="flex-shrink-0 w-8 h-8 rounded-full border border-black/10 flex items-center justify-center group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] transition-all duration-200"
                  aria-hidden="true"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className={`transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
                    stroke={open === i ? "white" : "currentColor"}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 2v8M2 6h8" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <p className="pb-5 text-[var(--ink-muted)] leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
