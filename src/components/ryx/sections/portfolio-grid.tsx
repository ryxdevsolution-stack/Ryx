'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { SectionLabel } from '@/components/ryx/section-label';
import { ProjectPreviewCard } from '@/components/ryx/cards/project-preview-card';
import { EASE_STANDARD } from '@/components/ryx/motion';
import type { ProjectCard } from '@/lib/github';

interface PortfolioGridSectionProps {
  projects: ProjectCard[];
  onSelectProject: (project: ProjectCard) => void;
}

/**
 * 6-column bento: featured projects take half a row, the rest take a third.
 * The closing CTA absorbs whatever columns are left over so the grid never ends
 * on a ragged row — computed rather than hardcoded, so adding or removing a
 * project keeps the layout intact.
 */
const SPAN_FEATURED = 'sm:col-span-6 lg:col-span-3';
const SPAN_STANDARD = 'sm:col-span-3 lg:col-span-2';

const CTA_SPAN_BY_REMAINDER: Record<number, string> = {
  0: 'sm:col-span-6 lg:col-span-6', // rows are full — CTA becomes a full-width banner
  2: 'sm:col-span-6 lg:col-span-4',
  3: 'sm:col-span-3 lg:col-span-3',
  4: 'sm:col-span-3 lg:col-span-2',
};

function ctaSpan(projects: ProjectCard[]): string {
  const columns = projects.reduce((sum, p) => sum + (p.featured ? 3 : 2), 0);
  return CTA_SPAN_BY_REMAINDER[columns % 6] ?? SPAN_STANDARD;
}

export function PortfolioGridSection({ projects, onSelectProject }: PortfolioGridSectionProps) {
  const ctaClass = ctaSpan(projects);
  const isBanner = ctaClass.includes('lg:col-span-6');

  /**
   * The cards are the content of this page, so they render visible. Full stop.
   *
   * They previously started at opacity 0 and waited for a scroll observer. Any
   * failure in that chain — a stale bundle, reduced-motion resolving late, the
   * observer not firing — left the entire portfolio blank with no way to
   * recover. An entrance animation is not worth a blank page, so the fade was
   * removed rather than made conditional.
   */
  const reduceMotion = useReducedMotion();

  return (
    <section id="selected-work" className="ig-section-white scroll-mt-24 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel text="Featured projects" variant="light" />

        <motion.h2
          className="ig-heading-2 mt-6 mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE_STANDARD }}
        >
          Selected Work
        </motion.h2>
        <p className="text-neutral-500 max-w-xl mb-12 leading-relaxed">
          Products we own and client work we shipped. Screenshots are captured from the
          running sites — nothing here is a mockup.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-6 gap-5 lg:gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              className={project.featured ? SPAN_FEATURED : SPAN_STANDARD}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.4, ease: EASE_STANDARD }}
            >
              <ProjectPreviewCard
                project={project}
                onClick={() => onSelectProject(project)}
                featured={project.featured}
                priority={i < 2}
              />
            </motion.div>
          ))}

          {/* CTA tile — occupies the trailing grid slot */}
          <motion.div
            className={ctaClass}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.4, ease: EASE_STANDARD }}
          >
            {/* Content is centred rather than spread apart: this tile sits in a row
                whose height is set by a full project card, so `justify-between`
                stranded the label at the top and the CTA at the bottom with a large
                empty middle. Centring keeps it readable at any row height. */}
            <Link
              href="/contact"
              className={`group flex h-full flex-col rounded-3xl border-2 border-dashed border-neutral-200 p-6 transition-colors duration-300 hover:border-ig-green hover:bg-neutral-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green focus-visible:ring-offset-2 sm:p-8 ${
                isBanner
                  ? 'gap-6 md:flex-row md:items-center md:justify-between'
                  : 'min-h-[280px] justify-center gap-6'
              }`}
            >
              <span className="block">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Next up
                </span>
                <span className="mt-2 block text-xl font-semibold leading-tight text-neutral-900 sm:text-2xl">
                  Your project here
                </span>
                <span className="mt-2 block max-w-md text-sm leading-relaxed text-neutral-500">
                  We&apos;re always shipping. Tell us what you need built and talk to the
                  developer who&apos;ll build it.
                </span>
              </span>
              <span className="inline-flex flex-shrink-0 items-center gap-2 text-sm font-medium text-neutral-900">
                Start your project
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-white transition-colors duration-300 group-hover:bg-ig-green group-hover:text-black">
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
