import Image from "next/image";

const PHOTOS = [
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHJw0vRRZ2ecZXhS0dhyUSDszhF5MZFYz92NWGyANF-vT7z14ps3_kjUjNEC1nKaGlur_OTPHYH1FPZtxESNw1G0zbZOJCVEoaE7xWJGR5GITirdJJm50tUL0KJXJyMwfMzZVc=w800-h600-k-no",
    alt: "Powerline Interiors painting project — interior work",
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHr3zRq6fBQy-bS9pgRf9W8Px4bMvixGs5lz3hUWWebT2eiE1RMAOcsgeTvMlcFBhuv0wl9Do0yzE6vQJo1BKysupXPU0lKWw4aXswIaudU068Chpcl0pHxlA8t87eNO5twzvuP=w800-h600-k-no",
    alt: "Powerline Interiors exterior painting and fence staining",
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE4yXltsqDuKCgHXGU8aLi69S4lovMkygc1-SJbMoTmTrq6LjWDXAnN3B6nHovjAn7x9zOM7IS6rgFltClDkxEIrCpDnYJMGMYBYW34r6kTAUY1NphIM3KW61sytDlwLqp_Xf77=w800-h600-k-no",
    alt: "Powerline Interiors completed painting project",
  },
];

export default function PhotoGallery() {
  return (
    <section id="work" className="py-28 px-6" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold mb-4 border"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              Portfolio
            </span>
            <h2
              className="font-[family-name:var(--font-anton)] text-[clamp(2.5rem,6vw,5rem)] leading-none uppercase tracking-wide"
              style={{ color: "var(--ink)" }}
            >
              THE
              <br />
              WORK
            </h2>
          </div>
          <p className="md:max-w-xs text-[var(--ink-muted)] leading-relaxed">
            Real jobs, real clients. Interior painting, exterior refinishes, fencing,
            outdoor living spaces — all in the Hamilton area.
          </p>
        </div>

        {/* Photo grid: 3-col on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.url}
              className="relative overflow-hidden rounded-2xl ring-1 ring-black/6"
              style={{ aspectRatio: i === 0 ? "3/4" : "4/3" }}
            >
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                sizes="(max-width: 768px) 100vw, 33vw"
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
