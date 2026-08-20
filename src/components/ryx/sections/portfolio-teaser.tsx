"use client";

import { motion } from "framer-motion";
import { ParallaxBanner, ParallaxBannerLayer } from "react-scroll-parallax";
import { SectionLabel } from "../section-label";
import { PillButton } from "../pill-button";
import { makeStaggerParent, FADE_UP_CHILD, SLIDE_UP_CHILD } from "../motion";
import { CinematicHeading } from "../cinematic-heading";
import { SectionReveal } from "../section-reveal";
import { ProjectPreviewCard } from "@/components/ryx/cards/project-preview-card";
import { PROJECTS } from "@/lib/projects";
import type { ProjectCard } from "@/lib/github";

/**
 * Homepage teaser shows the first four curated projects. The list itself lives in
 * @/lib/projects so the homepage and /portfolio can never disagree about a URL.
 * GitHub stats are omitted here — this section is a teaser, not the full grid.
 */
const TEASER_PROJECTS: ProjectCard[] = PROJECTS.slice(0, 4).map((project) => ({
  ...project,
  githubUrl: null,
  stars: 0,
  forks: 0,
  updatedAt: "",
}));

const headerParent = makeStaggerParent(0.1, 0);
const cardParent = makeStaggerParent(0.15, 0.2);

export function PortfolioTeaserSection() {
  return (
    <ParallaxBanner className="ig-section-dark">
      {/* Background layer — dark texture drifts */}
      <ParallaxBannerLayer
        translateY={[-20, 20]}
        scale={[1.08, 1]}
        shouldAlwaysCompleteAnimation
        className="ig-texture-dark"
      />

      {/* Content drives the banner height */}
      <div className="relative z-10 py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionReveal
            variants={headerParent}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14"
            amount={0.2}
          >
            <div>
              <motion.div variants={FADE_UP_CHILD}>
                <SectionLabel text="Selected work" variant="dark" />
              </motion.div>
              <motion.div variants={FADE_UP_CHILD} className="mt-5">
                <CinematicHeading className="ig-heading-1 text-white" variant="dark" delay={0}>
                  Work that Speaks
                </CinematicHeading>
              </motion.div>
            </div>
            <motion.div variants={FADE_UP_CHILD}>
              <PillButton label="View all projects" href="/portfolio" variant="dark" size="md" />
            </motion.div>
          </SectionReveal>

          <SectionReveal
            variants={cardParent}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
            amount={0.1}
          >
            {TEASER_PROJECTS.map((project, i) => (
              <motion.div
                key={project.slug}
                variants={SLIDE_UP_CHILD}
                className={i % 2 === 1 ? "md:mt-16" : ""}
              >
                <ProjectPreviewCard project={project} href="/portfolio" variant="dark" />
              </motion.div>
            ))}
          </SectionReveal>

        </div>
      </div>
    </ParallaxBanner>
  );
}
