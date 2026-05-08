export default function PullQuote() {
  return (
    <section
      className="py-24 px-6"
      style={{ background: "var(--ink)" }}
      aria-label="Customer testimonial"
    >
      <div className="max-w-5xl mx-auto text-center">
        <p
          className="font-[family-name:var(--font-anton)] text-[clamp(1.8rem,5vw,4rem)] leading-tight tracking-wide uppercase text-white"
        >
          &ldquo;The previous painter backed out — said he wasn&rsquo;t equipped for
          two-story walls. Jonah came in and nailed it.{" "}
          <span style={{ color: "var(--accent)" }}>Absolutely amazing</span> to work
          with.&rdquo;
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <div
            className="w-10 h-px"
            style={{ background: "var(--accent)" }}
            aria-hidden="true"
          />
          <p className="text-sm text-white/60 font-medium uppercase tracking-widest">
            Blair N. &mdash; Interior High-Ceiling Painting, Hamilton
          </p>
          <div
            className="w-10 h-px"
            style={{ background: "var(--accent)" }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
