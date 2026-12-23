import { ParallaxBanner, ParallaxBannerLayer } from "../css-parallax";
import { SectionLabel } from "../section-label";
import { PillButton } from "../pill-button";
import { CountUp } from "../count-up";
import { SITE_CONFIG } from "@/lib/site-config";
import { CinematicHeading } from "../cinematic-heading";

function parseStat(raw: string): { value: number; suffix: string } {
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return { value: 0, suffix: raw };
  return { value: parseInt(match[1], 10), suffix: match[2] };
}

const STAT_DESCRIPTIONS: Record<string, string> = {
  "Projects Delivered": "Each project built with real business requirements and shipped to production.",
  "Industries Served": "Retail billing, community platforms, tax consulting, and fashion — diverse domains, consistent quality.",
  "Core Team Members": "Dedicated experts who own every project from start to launch.",
  "Founded": "Building impactful software since our founding year.",
};

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  return (
    <div className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight">
      <CountUp value={value} />
      <span className="text-3xl sm:text-4xl font-normal text-ig-text-muted">{suffix}</span>
    </div>
  );
}


export function MetricsSection() {
  return (
    <ParallaxBanner className="bg-white text-black">
      {/* Background layer — texture drifts */}
      <ParallaxBannerLayer
        translateY={[-20, 20]}
        scale={[1.08, 1]}
        className="ig-texture"
      />

      {/* Content drives the banner height */}
      <div className="relative z-10 py-20 sm:py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            <div>
              <div className="reveal">
                <SectionLabel text="Our track record" variant="light" className="mb-6" />
              </div>
              <div className="reveal mb-8">
                <CinematicHeading className="ig-heading-1" variant="light" delay={0}>
                  Metrics that Prove value
                </CinematicHeading>
              </div>
              <div className="reveal">
                <PillButton label="Know more about us" href="/about" variant="dark" size="md" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {SITE_CONFIG.stats.map((stat) => {
                const { value, suffix } = parseStat(stat.value);
                const description =
                  STAT_DESCRIPTIONS[stat.label] ?? `${stat.label} — measured by real results.`;
                return (
                  <div
                    key={`${stat.value}-${stat.label}`}
                    className="reveal flex items-start gap-6 pb-8 border-b border-ig-border-light last:border-0">
                    <AnimatedCounter value={value} suffix={suffix} />
                    <p className="text-ig-text-muted text-sm sm:text-base leading-relaxed pt-2 max-w-xs">
                      {description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </ParallaxBanner>
  );
}
