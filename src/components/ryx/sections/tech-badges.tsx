import type { CSSProperties } from "react";
import { ParallaxBanner, ParallaxBannerLayer } from "../css-parallax";
import { SectionLabel } from "../section-label";
import { SITE_CONFIG } from "@/lib/site-config";


export function TechBadgesSection() {
  const techs = SITE_CONFIG.technologies;

  return (
    <ParallaxBanner className="ig-section-white">
      {/* Background layer — texture drifts */}
      <ParallaxBannerLayer
        translateY={[-15, 15]}
        scale={[1.06, 1]}
        className="ig-texture opacity-40"
      />

      {/* Content drives the banner height */}
      <div className="relative z-10 py-14 sm:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col items-center gap-8">
            <div className="reveal">
              <SectionLabel text="Technologies we build with" variant="light" />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {techs.map((tech, i) => (
                <span
                  key={tech}
                  style={{ "--reveal-step": i } as CSSProperties}
                  className="reveal transition-[transform,color,border-color] duration-200 hover:scale-[1.06] px-5 py-2.5 rounded-full border border-neutral-200 bg-white text-sm font-medium text-neutral-600 hover:border-black hover:text-black cursor-default shadow-sm">
                  {tech}
                </span>
              ))}
            </div>

            <p className="reveal text-sm text-neutral-500 text-center max-w-xs">
              Every tool here is used in our shipped projects
            </p>
          </div>

        </div>
      </div>
    </ParallaxBanner>
  );
}
