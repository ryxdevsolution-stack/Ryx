import type { CSSProperties } from "react";
import { Code2, Globe, Palette, Receipt, TrendingUp } from "lucide-react";
import { ParallaxBanner, ParallaxBannerLayer } from "../css-parallax";
import { SectionLabel } from "../section-label";
import { PillButton } from "../pill-button";
import { CinematicHeading } from "../cinematic-heading";

const SERVICES = [
  {
    icon: Receipt,
    title: "Billing & Inventory Software",
    desc: "Valoryx — offline-first billing with GST, multi-branch inventory, thermal printing, and Razorpay payments.",
  },
  {
    icon: Code2,
    title: "Web Applications",
    desc: "Full-stack platforms with React, Flask, and PostgreSQL. Admin dashboards, analytics, and role-based access.",
  },
  {
    icon: Globe,
    title: "Business Websites",
    desc: "SEO-optimized landing pages and lead-gen sites. WhatsApp integration, responsive design, fast load times.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Clean, modern interfaces designed in-house — from Valoryx billing dashboards to Acadrix's multi-role campus screens.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Social media, Google Ads, Meta Ads, and content strategy — we grow your brand and generate leads online.",
  },
] as const;


export function ServicesTeaserSection() {
  return (
    <ParallaxBanner className="ig-section-white">
      {/* Background layer — texture drifts at 2× content speed */}
      <ParallaxBannerLayer
        translateY={[-20, 20]}
        scale={[1.08, 1]}
        className="ig-texture opacity-40"
      />

      {/* Content — regular child so it drives the banner height */}
      <div className="relative z-10 py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
            <div>
              <div className="reveal">
                <SectionLabel text="What we do" variant="light" />
              </div>
              <div className="reveal mt-5">
                <CinematicHeading className="ig-heading-1" variant="light" delay={0}>
                  Services that Scale
                </CinematicHeading>
              </div>
            </div>
            <div className="reveal">
              <PillButton label="See all services" href="/services" variant="dark" size="md" />
            </div>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className="reveal transition-[transform,box-shadow] duration-300 hover:-translate-y-[6px] ig-card-light p-6 flex flex-col gap-4 group hover:shadow-md"
                style={{ "--reveal-step": i } as CSSProperties}>
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center flex-shrink-0">
                  <s.icon size={18} className="text-white" />
                </div>
                <h3 className="text-base font-semibold leading-snug">{s.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </ParallaxBanner>
  );
}
