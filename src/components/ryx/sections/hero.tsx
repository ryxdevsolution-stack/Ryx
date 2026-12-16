"use client";

import { ScriptText } from "../script-text";
import { PillButton } from "../pill-button";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { prefersLightEffects } from "@/lib/motion-preference";

const Galaxy = dynamic(() => import("../galaxy"), { ssr: false, loading: () => null });

const SERVICES = [
  { num: "01", label: "Custom software development" },
  { num: "02", label: "Full-stack web applications" },
  { num: "03", label: "Business websites & landing pages" },
  { num: "04", label: "Billing & inventory solutions" },
] as const;

export function HeroSection() {
  // Everyone first gets the CSS star field (server-rendered, no JS). Desktops
  // then swap in the animated WebGL galaxy; phones keep the static stars.
  const [showGalaxy, setShowGalaxy] = useState(false);
  // Keep the CSS stars until the galaxy canvas exists, so there is no blank flash.
  const [galaxyReady, setGalaxyReady] = useState(false);
  useEffect(() => {
    if (!prefersLightEffects()) setShowGalaxy(true);
  }, []);

  return (
    <section className="relative min-h-screen bg-ig-dark overflow-hidden" data-no-ribbon>
      {/* Galaxy WebGL background (desktop) or CSS stars (phones, first paint) */}
      {!galaxyReady && <div className="absolute inset-0 hero-stars pointer-events-none" aria-hidden="true" />}
      {showGalaxy && <Galaxy
        onReady={() => setGalaxyReady(true)}
        className="absolute inset-0"
        transparent={true}
        mouseRepulsion
        mouseInteraction
        density={1}
        glowIntensity={0.5}
        saturation={0}
        hueShift={140}
        twinkleIntensity={0.4}
        rotationSpeed={0.05}
        repulsionStrength={2}
        autoCenterRepulsion={0}
        starSpeed={0.5}
        speed={1}
      />}

      {/* Diagonal texture overlay */}
      <div className="absolute inset-0 ig-texture opacity-30 pointer-events-none" />

      <div data-no-ribbon className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 min-h-screen flex flex-col justify-between">
        {/* Main heading */}
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="space-y-0">
            <span
              className="hero-rise block text-[clamp(3rem,12vw,12rem)] font-medium leading-[0.85] tracking-tight text-white"
            >
              Build
            </span>
            <span
              className="hero-rise block text-[clamp(3rem,12vw,12rem)] font-medium leading-[0.85] tracking-tight"
              style={{ animationDelay: "0.15s" }}
            >
              <ScriptText className="text-white/50">&</ScriptText>
            </span>
            <span
              className="hero-rise block text-[clamp(3rem,12vw,12rem)] font-medium leading-[0.85] tracking-tight text-white"
              style={{ animationDelay: "0.3s" }}
            >
              Scale
            </span>
          </h1>
        </div>

        {/* Bottom row - description + services */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 lg:gap-16 mt-8">
          {/* Left - tagline */}
          <div
            className="hero-rise max-w-sm space-y-4"
            style={{ animationDelay: "0.5s" }}
          >
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              We turn bold ideas into standout products and scalable software.
              Let&apos;s bring your vision to life.
            </p>
            <p className="text-xs text-white/40">
              ryxtech.in
            </p>
          </div>

          {/* Right - numbered services + CTA */}
          <div
            className="hero-rise flex flex-col items-start lg:items-end gap-6"
            style={{ animationDelay: "0.6s" }}
          >
            <div className="space-y-3">
              {SERVICES.map((service) => (
                <div
                  key={service.num}
                  className="flex items-center gap-3 text-white/80"
                >
                  <span className="ig-script text-white/50 text-sm">
                    ({service.num})
                  </span>
                  <span className="text-base sm:text-lg font-medium">
                    {service.label}
                  </span>
                </div>
              ))}
            </div>

            <PillButton
              label="Let's work together"
              href="/contact"
              variant="dark"
              size="md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
