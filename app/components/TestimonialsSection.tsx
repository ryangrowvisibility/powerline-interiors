import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Blair N.",
    location: "Hamilton",
    service: "Interior High-Ceiling Painting",
    quote:
      "The previous painter backed out saying he wasn't equipped for two-story walls. Jonah came in and nailed it. Absolutely amazing to work with.",
    photo:
      "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHJw0vRRZ2ecZXhS0dhyUSDszhF5MZFYz92NWGyANF-vT7z14ps3_kjUjNEC1nKaGlur_OTPHYH1FPZtxESNw1G0zbZOJCVEoaE7xWJGR5GITirdJJm50tUL0KJXJyMwfMzZVc=w800-h600-k-no",
    stars: 5,
  },
  {
    name: "Amanda I.",
    location: "Burlington",
    service: "Quick Turnaround Interior Painting",
    quote:
      "I heard of Jonah through my contractor. He responded immediately and fit me in the very next week. Professional, personable, and the results speak for themselves.",
    stars: 5,
  },
  {
    name: "Dave B.",
    location: "Ancaster",
    service: "Outdoor Fence Staining & Shed Painting",
    quote:
      "Jonah and crew stained our fence, painted the new shed with trim details, and did the outdoor living space ceiling. Very pleased with every part of it.",
    photo:
      "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHr3zRq6fBQy-bS9pgRf9W8Px4bMvixGs5lz3hUWWebT2eiE1RMAOcsgeTvMlcFBhuv0wl9Do0yzE6vQJo1BKysupXPU0lKWw4aXswIaudU068Chpcl0pHxlA8t87eNO5twzvuP=w800-h600-k-no",
    stars: 5,
  },
  {
    name: "Local Homeowner",
    location: "Hamilton Area",
    service: "Exterior Painting",
    quote:
      "Jonah is a true professional. Detailed quote, kept to the schedule, and the finish on our exterior is flawless. We'll use Powerline for every project going forward.",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: "var(--accent)" }} aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      className="py-28 px-6"
      style={{ background: "var(--surface)" }}
      aria-label="Customer reviews"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold mb-4 border"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              4.7★ on Google
            </span>
            <h2
              className="font-[family-name:var(--font-anton)] text-[clamp(2.5rem,6vw,5rem)] leading-none uppercase tracking-wide"
              style={{ color: "var(--ink)" }}
            >
              WHAT
              <br />
              CLIENTS SAY
            </h2>
          </div>
          <p className="md:max-w-xs text-[var(--ink-muted)] leading-relaxed">
            28 Google reviews from Hamilton, Burlington, and Ancaster homeowners and
            contractors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name + t.service}
              className="p-1.5 rounded-2xl"
              style={{ background: "white", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
            >
              <div
                className="p-6 rounded-[calc(1rem-0.375rem)] h-full flex flex-col gap-4"
                style={{ background: "var(--surface)" }}
              >
                {/* Photo + star row */}
                {t.photo ? (
                  <div className="flex items-start gap-4">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 ring-1 ring-black/6">
                      <Image
                        src={t.photo}
                        alt={`Project for ${t.name}`}
                        fill
                        className="object-cover"
                        sizes="64px"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <Stars count={t.stars} />
                      <p className="text-xs text-[var(--ink-muted)] mt-1 uppercase tracking-wider font-medium">
                        {t.service}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <Stars count={t.stars} />
                    <p className="text-xs text-[var(--ink-muted)] mt-1 uppercase tracking-wider font-medium">
                      {t.service}
                    </p>
                  </div>
                )}

                {/* Quote */}
                <blockquote className="text-[var(--ink)] leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Attribution */}
                <footer className="flex items-center gap-2 pt-2 border-t border-black/6">
                  <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                    {t.name}
                  </span>
                  <span className="text-[var(--ink-muted)] text-xs">&middot;</span>
                  <span className="text-xs text-[var(--ink-muted)]">{t.location}</span>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
