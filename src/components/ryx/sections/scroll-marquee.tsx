import type { CSSProperties } from "react";

const CLIENTS = [
  "Valoryx",
  "BigTeam",
  "Acadrix",
  "SuiteZai",
  "Garment OS",
  "Next.js",
  "React",
  "Python",
  "Flask",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS",
  "Electron",
  "SQLite",
  "Highcharts",
];

/** Average scroll speed in px per second; the CSS duration is derived from it. */
const PX_PER_ITEM = 150;

/**
 * One infinite track, animated by CSS (`.marquee-track` in globals.css): the
 * list is doubled and slid by exactly half its width, so the loop is seamless.
 */
function MarqueeTrack({
  items,
  speed = 40,
  reverse = false,
}: {
  items: string[];
  speed?: number;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  const durationSeconds = Math.round((items.length * PX_PER_ITEM) / speed);

  return (
    <div className="overflow-hidden">
      <div
        className={`marquee-track flex gap-4 w-max ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--marquee-duration": `${durationSeconds}s` } as CSSProperties}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-ig-white-10 bg-ig-white-5 text-sm font-medium text-white/60 whitespace-nowrap select-none"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-ig-green flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ScrollMarqueeSection() {
  return (
    <section className="ig-section-dark py-14 overflow-hidden">
      {/* Top fade mask */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-ig-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-ig-dark to-transparent z-10 pointer-events-none" />

        <div className="flex flex-col gap-4">
          <MarqueeTrack items={CLIENTS} speed={38} reverse={false} />
          <MarqueeTrack items={[...CLIENTS].reverse()} speed={32} reverse={true} />
        </div>
      </div>

      {/* Label */}
      <p className="text-center text-xs text-white/30 mt-8 tracking-widest uppercase">
        Our clients &amp; technologies
      </p>
    </section>
  );
}
