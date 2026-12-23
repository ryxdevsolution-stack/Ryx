import type { CSSProperties } from "react";
import { DollarSign, Clock, Wrench, Target } from "lucide-react";
import { ParallaxBanner, ParallaxBannerLayer } from "../css-parallax";
import { SectionLabel } from "../section-label";
import { CinematicHeading } from "../cinematic-heading";


const HIGHLIGHT_STATS = [
  { value: "4", label: "Projects shipped" },
  { value: "4", label: "Industries served" },
  { value: "2+", label: "Years building" },
];


export function WhyUsSection() {
  return (
    <ParallaxBanner className="ig-section-white">
      {/* Background texture */}
      <ParallaxBannerLayer
        translateY={[-18, 18]}
        scale={[1.07, 1]}
        className="ig-texture opacity-50"
      />

      {/* Content */}
      <div className="relative z-10 py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
            <div>
              <div className="reveal">
                <SectionLabel text="Why teams choose RYX" variant="light" />
              </div>
              <div className="reveal mt-5">
                <CinematicHeading className="ig-heading-1" variant="light" delay={0}>
                  Your brand Deserves better
                </CinematicHeading>
              </div>
            </div>
            <div className="reveal">
              <p className="text-sm text-neutral-500 max-w-xs leading-relaxed text-right hidden sm:block">
                We built RYX because great digital products shouldn&apos;t require a Fortune 500 budget.
              </p>
            </div>
          </div>

          {/* Bento grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {/* Cost Effective — tall left card */}
            <div
              className="reveal transition-transform duration-200 hover:scale-[1.01] lg:col-span-2 lg:row-span-2 bg-black text-white rounded-2xl p-8 flex flex-col justify-between min-h-[280px] group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-ig-green/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-xl bg-ig-green/20 flex items-center justify-center mb-6">
                  <DollarSign size={18} className="text-ig-green" />
                </div>
                <p className="text-xs text-ig-green font-mono mb-3">/ cost-effective</p>
                <h3 className="text-2xl sm:text-3xl font-semibold leading-snug mb-4">
                  Premium quality without<br />the agency price tag.
                </h3>
                <p className="text-sm text-white/60 leading-relaxed max-w-sm">
                  We keep our team lean and our processes tight so every rupee you invest goes into your product — not overhead.
                </p>
              </div>
              <div className="relative z-10 mt-8 h-px w-full bg-gradient-to-r from-ig-green/50 to-transparent" />
            </div>

            {/* Always-on Support */}
            <div
              className="reveal transition-transform duration-200 hover:-translate-y-[3px] bg-neutral-50 border border-neutral-200 rounded-2xl p-7 flex flex-col gap-4 group relative overflow-hidden">
              <div className="w-9 h-9 rounded-lg bg-black flex items-center justify-center">
                <Clock size={16} className="text-white" />
              </div>
              <div>
                <p className="text-xs text-neutral-600 font-mono mb-2">/ always-on</p>
                <h3 className="text-lg font-semibold text-black leading-snug">We&apos;re in your timezone.</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mt-2">
                  Real humans, fast replies. No ticketing queues or 48-hour SLAs.
                </p>
              </div>
            </div>

            {/* Best-in-class Tools */}
            <div
              className="reveal transition-transform duration-200 hover:-translate-y-[3px] bg-neutral-50 border border-neutral-200 rounded-2xl p-7 flex flex-col gap-4 group relative overflow-hidden">
              <div className="w-9 h-9 rounded-lg bg-black flex items-center justify-center">
                <Wrench size={16} className="text-white" />
              </div>
              <div>
                <p className="text-xs text-neutral-600 font-mono mb-2">/ best tools</p>
                <h3 className="text-lg font-semibold text-black leading-snug">Modern stack, no legacy baggage.</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mt-2">
                  Next.js, Flask, PostgreSQL, Supabase, Electron — the same tools powering production-grade products today.
                </p>
              </div>
            </div>

            {/* Strategic Focus — wide bottom card */}
            <div
              className="reveal transition-transform duration-200 hover:scale-[1.01] lg:col-span-2 bg-neutral-900 text-white rounded-2xl p-7 flex flex-col sm:flex-row items-start gap-6 group relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <Target size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xs text-white/40 font-mono mb-2">/ strategy-first</p>
                <h3 className="text-xl font-semibold leading-snug mb-2">We think before we build.</h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  Discovery → wireframe → build. We validate your idea before writing a single line of production code.
                </p>
              </div>
            </div>
          </div>

          {/* Inline stat strip */}
          <div
            className="flex flex-wrap justify-center gap-8 sm:gap-16 pt-4 border-t border-neutral-100">
            {HIGHLIGHT_STATS.map((s, i) => (
              <div key={s.label} className="reveal text-center" style={{ "--reveal-step": i } as CSSProperties}>
                <p className="text-3xl sm:text-4xl font-bold text-black">{s.value}</p>
                <p className="text-xs text-neutral-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </ParallaxBanner>
  );
}
