export default function AboutSection() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Standards statement */}
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold mb-6 border"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              About Jonah &amp; Powerline
            </span>
            <h2
              className="font-[family-name:var(--font-anton)] text-[clamp(2rem,5vw,4.5rem)] leading-none uppercase tracking-wide mb-8"
              style={{ color: "var(--ink)" }}
            >
              THE PAINTER
              <br />
              YOUR
              <br />
              CONTRACTOR
              <br />
              <span style={{ color: "var(--accent)" }}>RECOMMENDS</span>
            </h2>

            <div className="space-y-5 text-[var(--ink-muted)] leading-relaxed">
              <p>
                Powerline Interiors was built on a reputation for taking on the
                jobs that make other painters uncomfortable. Two-story walls.
                Complex stairwells. Tight timelines. Spaces that require
                scaffolding and careful planning before a brush ever touches a
                surface.
              </p>
              <p>
                Jonah built his client list one challenging job at a time. When a
                Burlington homeowner&apos;s original painter backed out the week
                before move-in, Jonah took the call and finished on schedule.
                When a contractor in Ancaster needed a reliable painting sub for a
                multi-unit build, Jonah&apos;s crew showed up, worked clean, and
                passed inspection first time.
              </p>
              <p>
                This is why Powerline gets referrals from contractors, not just
                homeowners. When a general contractor trusts a painter, that&apos;s a
                signal the painter deserves your business too.
              </p>
              <p>
                We serve Hamilton, Burlington, and Ancaster. We close at 6 PM
                most days and can often schedule same-week. Call 905-379-8338 to
                start a conversation.
              </p>
            </div>
          </div>

          {/* Right: Standards columns */}
          <div className="space-y-6">
            {[
              {
                title: "We Do What We Say",
                body: "Jonah quotes what he sees in person — not a low number to win the job and a surprise invoice at the end. If the scope changes, you hear about it before the change happens.",
              },
              {
                title: "We Work Clean",
                body: "Every surface we don't paint is covered. Floors, furniture, switches, outlets. Your home is not a drop cloth. Cleanup is part of the job, not an afterthought.",
              },
              {
                title: "We Solve Problems",
                body: "If there&apos;s a way to do a painting job, Jonah will find it. High ceilings, awkward angles, tight access — these are challenges, not reasons to say no.",
              },
              {
                title: "We Show Up",
                body: "Same-week availability when possible. Reliable scheduling for new construction. We know your project depends on us not being a bottleneck.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl border border-black/6 hover:border-[var(--accent)] transition-colors duration-200"
              >
                <h3
                  className="font-[family-name:var(--font-anton)] text-xl uppercase tracking-wide mb-2"
                  style={{ color: "var(--ink)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
