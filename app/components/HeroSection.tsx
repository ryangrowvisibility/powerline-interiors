import Image from "next/image";

const PHOTO_1 =
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHJw0vRRZ2ecZXhS0dhyUSDszhF5MZFYz92NWGyANF-vT7z14ps3_kjUjNEC1nKaGlur_OTPHYH1FPZtxESNw1G0zbZOJCVEoaE7xWJGR5GITirdJJm50tUL0KJXJyMwfMzZVc=w800-h600-k-no";
const PHOTO_2 =
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHr3zRq6fBQy-bS9pgRf9W8Px4bMvixGs5lz3hUWWebT2eiE1RMAOcsgeTvMlcFBhuv0wl9Do0yzE6vQJo1BKysupXPU0lKWw4aXswIaudU068Chpcl0pHxlA8t87eNO5twzvuP=w800-h600-k-no";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-end pt-32 pb-20 overflow-hidden">
      {/* Orange accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: "var(--accent)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8 fade-up">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold border"
            style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--accent)" }}
              aria-hidden="true"
            />
            Hamilton, Burlington &amp; Ancaster
          </span>
          <span className="flex items-center gap-1 text-xs text-[var(--ink-muted)] font-medium">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-label="4.7 stars">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            4.7 stars &middot; 28 Google reviews
          </span>
        </div>

        {/* Headline — heavy condensed grotesque at display scale */}
        <div className="mb-10 fade-up fade-up-delay-1">
          <h1
            className="font-[family-name:var(--font-anton)] text-[clamp(3.5rem,10vw,9rem)] leading-none tracking-wide uppercase"
            style={{ color: "var(--ink)" }}
          >
            WE TAKE
            <br />
            THE JOBS
            <br />
            <span style={{ color: "var(--accent)" }}>OTHERS</span>
            <br />
            WALK AWAY
            <br />
            FROM.
          </h1>
        </div>

        {/* Sub-row: description + photos */}
        <div className="flex flex-col lg:flex-row gap-10 items-start lg:items-end fade-up fade-up-delay-2">
          <div className="lg:max-w-sm">
            <p className="text-lg text-[var(--ink-muted)] leading-relaxed mb-6">
              Powerline Interiors is Jonah&apos;s Hamilton-area painting crew. If
              another painter backed out because the ceilings are too high, the space is
              too complex, or the job is too tricky — call us. We built our reputation
              by saying yes when others say no.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:9053798338"
                className="group inline-flex items-center gap-3 bg-[var(--ink)] text-white font-semibold px-7 py-4 rounded-full hover:bg-[var(--accent)] transition-all duration-300 active:scale-[0.97]"
              >
                <span>Get a Free Quote</span>
                <span
                  className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px transition-transform duration-200"
                  aria-hidden="true"
                >
                  <svg width="11" height="11" viewBox="0 0 9 9" fill="none">
                    <path d="M1 8L8 1M8 1H2M8 1V7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 border border-black/15 text-[var(--ink)] font-semibold px-7 py-4 rounded-full hover:border-black/40 transition-all duration-200"
              >
                See Services
              </a>
            </div>
          </div>

          {/* Photo pair */}
          <div className="flex gap-3 lg:ml-auto">
            <div className="relative w-40 h-52 lg:w-52 lg:h-64 rounded-2xl overflow-hidden ring-1 ring-black/8 flex-shrink-0">
              <Image
                src={PHOTO_1}
                alt="Powerline Interiors painting project"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 160px, 208px"
              />
            </div>
            <div className="relative w-40 h-52 lg:w-52 lg:h-64 rounded-2xl overflow-hidden ring-1 ring-black/8 flex-shrink-0 mt-6">
              <Image
                src={PHOTO_2}
                alt="Powerline Interiors exterior work"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 160px, 208px"
              />
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div
          className="mt-16 pt-8 border-t border-black/8 grid grid-cols-2 md:grid-cols-4 gap-6 fade-up fade-up-delay-3"
        >
          {[
            { val: "4.7★", label: "Google Rating" },
            { val: "28", label: "Verified Reviews" },
            { val: "905", label: "Local Area Code" },
            { val: "Same-Week", label: "Turnaround Available" },
          ].map((s) => (
            <div key={s.label}>
              <div
                className="text-2xl font-[family-name:var(--font-anton)] tracking-wide"
                style={{ color: "var(--accent)" }}
              >
                {s.val}
              </div>
              <div className="text-xs text-[var(--ink-muted)] mt-0.5 font-medium uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
