import type { CSSProperties } from "react";
import { ParallaxBanner, ParallaxBannerLayer } from "../css-parallax";
import { SectionLabel } from "../section-label";
import { PillButton } from "../pill-button";
import { CinematicHeading } from "../cinematic-heading";

const STORY_STATS = [
  {
    id: "founded",
    value: "2025",
    label: "The year we stopped waiting and started building",
  },
  {
    id: "products",
    value: "4 Products",
    label: "Each one harder and more ambitious than the last",
  },
  {
    id: "goal",
    value: "∞",
    label: "What we're aiming for — products used by millions",
  },
] as const;


export function ManifestoSection() {
  return (
    <ParallaxBanner className="ig-section-dark">
      {/* Ambient green glow — top-left */}
      <div
        className="absolute top-0 left-0 w-full max-w-xl h-64 sm:h-[32rem] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 0%, rgba(0,255,100,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Background texture */}
      <ParallaxBannerLayer
        translateY={[-20, 20]}
        scale={[1.08, 1]}
        className="ig-texture-dark"
      />

      {/* Content */}
      <div className="relative z-10 py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* LEFT — Pull quote */}
            <div>
              <div className="reveal">
                <SectionLabel text="Our story" variant="dark" className="mb-6" />
              </div>

              {/* Green accent line */}
              <div
                className="reveal h-px bg-ig-green mb-8"
                style={{ transformOrigin: "left" }}
              />

              <div className="reveal mb-8">
                <CinematicHeading
                  className="ig-heading-1 text-white"
                  variant="dark"
                  delay={0}
                >
                  We started small. We&apos;re building something that lasts.
                </CinematicHeading>
              </div>

              <p
                className="reveal text-ig-text-light-muted text-base sm:text-lg leading-relaxed mb-10 max-w-md">
                Three developers. One obsession. Build products that actually work.
              </p>

              <div className="reveal">
                <PillButton
                  label="Our story"
                  href="/about"
                  variant="dark"
                  size="md"
                />
              </div>
            </div>

            {/* RIGHT — Narrative stats */}
            <div
              className="flex flex-col gap-0">
              {STORY_STATS.map((stat, i) => (
                <div
                  key={stat.id}
                  style={{ "--reveal-step": i } as CSSProperties}
                  className={`reveal flex items-start gap-6 py-8 ${
                    i < STORY_STATS.length - 1
                      ? "border-b border-ig-white-10"
                      : ""
                  }`}
                >
                  {/* Value */}
                  <div className="min-w-[100px] sm:min-w-[120px]">
                    <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                      {stat.value}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="w-px self-stretch bg-ig-green opacity-50 flex-shrink-0" />

                  {/* Label */}
                  <p className="text-sm sm:text-base text-ig-text-light-muted leading-relaxed pt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </ParallaxBanner>
  );
}
