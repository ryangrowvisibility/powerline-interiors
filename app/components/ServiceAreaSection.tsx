const CITIES = [
  "Hamilton",
  "Burlington",
  "Ancaster",
  "Dundas",
  "Stoney Creek",
  "Waterdown",
  "Oakville",
  "Grimsby",
];

export default function ServiceAreaSection() {
  return (
    <section
      className="py-24 px-6"
      style={{ background: "var(--ink)" }}
      aria-label="Service area"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold mb-4 border border-white/20 text-white/60"
            >
              Where We Work
            </span>
            <h2
              className="font-[family-name:var(--font-anton)] text-[clamp(2rem,5vw,4.5rem)] leading-none uppercase tracking-wide text-white"
            >
              SERVICE AREA
            </h2>
          </div>
          <p className="md:max-w-xs text-white/50 leading-relaxed">
            Powerline Interiors operates throughout the Hamilton-Burlington
            corridor and surrounding communities.
          </p>
        </div>

        {/* City grid */}
        <div className="flex flex-wrap gap-3 mb-12">
          {CITIES.map((city) => (
            <span
              key={city}
              className="px-4 py-2 rounded-full border border-white/15 text-sm font-medium text-white/70 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              {city}
            </span>
          ))}
        </div>

        {/* Map embed */}
        <div className="rounded-2xl overflow-hidden ring-1 ring-white/10 h-64 md:h-80">
          <iframe
            src="https://maps.google.com/maps?q=Hamilton,Burlington,Ontario,Canada&output=embed"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Powerline Interiors service area map — Hamilton and Burlington Ontario"
            className="w-full h-full"
            style={{ border: 0, filter: "grayscale(40%)" }}
          />
        </div>
      </div>
    </section>
  );
}
