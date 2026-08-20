'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectCard } from '@/lib/github';

interface ProjectPreviewCardProps {
  project: ProjectCard;
  /** Opens the detail modal. Ignored when `href` is set. */
  onClick?: () => void;
  /**
   * Navigate instead of opening a modal. Renders the stretched control as a real
   * Link so it client-side routes and reads correctly to assistive tech.
   */
  href?: string;
  /** Featured cards span two columns and use a wider crop. */
  featured?: boolean;
  /** Kept for API compatibility — the overlay treatment is dark on every surface. */
  variant?: 'light' | 'dark';
  /** Above-the-fold cards skip lazy loading to protect LCP. */
  priority?: boolean;
  /** Hides the hover reveal. Used where cards are stacked and partly occluded. */
  compact?: boolean;
}

/**
 * Branded stand-in for projects with no screenshot yet. Deliberately abstract —
 * it must never read as a screenshot of a product that does not look like this.
 */
function FallbackPoster({ project }: { project: ProjectCard }) {
  const initials = project.name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('');

  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(120% 110% at 50% 15%, ${project.accent}55 0%, #0a0f16 68%)`,
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.16) 1px,transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at 50% 35%, black 10%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 35%, black 10%, transparent 78%)',
        }}
      />
      <span
        className="relative -translate-y-5 text-5xl font-semibold tracking-tight sm:text-6xl"
        style={{ color: project.accent }}
      >
        {initials}
      </span>
    </div>
  );
}

export function ProjectPreviewCard({
  project,
  onClick,
  href,
  featured = false,
  priority = false,
  compact = false,
}: ProjectPreviewCardProps) {
  // Reveal state lives in React rather than `grid-rows-[0fr] group-hover:...`.
  // That utility is JIT-generated: when its CSS is missing the row defaults to
  // auto and every card shows its chips and links permanently expanded.
  const [revealed, setRevealed] = useState(false);
  const isLive = project.liveStatus === 'live';
  const domain = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const visibleStack = project.stack.slice(0, 4);
  const extraStack = project.stack.length - visibleStack.length;

  return (
    <article
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onFocusCapture={() => setRevealed(true)}
      onBlurCapture={(e) => {
        // Only collapse once focus has left the card entirely, so tabbing
        // between the Visit and Source links does not close it mid-way.
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setRevealed(false);
      }}
      // Structural CSS is inline on purpose. Arbitrary Tailwind values
      // (aspect-[16/10], h-[78%], grid-rows-[0fr]) are JIT-generated; when that
      // stylesheet is stale or cached the card silently loses its height, the
      // scrim collapses to 0px and white text lands on a bright screenshot.
      // Inline styles cannot go missing.
      style={{ aspectRatio: featured ? '16 / 10' : '4 / 3' }}
      className="group relative isolate overflow-hidden rounded-3xl bg-neutral-900 shadow-md transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-2xl focus-within:ring-2 focus-within:ring-ig-green focus-within:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* ── Screenshot fills the whole card ──────────────────────────────────── */}
      {project.preview ? (
        <Image
          src={project.preview}
          alt={`Screenshot of the ${project.name} ${project.category.toLowerCase()} homepage`}
          fill
          sizes={
            featured
              ? '(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 60vw'
              : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
          }
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <FallbackPoster project={project} />
      )}

      {/* Two targeted scrims instead of one full-card wash. A single gradient
          strong enough for the text also greyed out the middle of the screenshot,
          which is the part worth showing. These darken only where text sits. */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: '80%',
          backgroundImage:
            'linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.94) 42%, rgba(0,0,0,0.62) 66%, rgba(0,0,0,0) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0"
        style={{
          height: '96px',
          backgroundImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0))',
        }}
        aria-hidden="true"
      />

      {/* ── Top row: the real domain, and status ─────────────────────────────── */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-3.5 sm:p-4">
        <span className="truncate rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] text-white/85 backdrop-blur-sm">
          {domain}
        </span>
        {/* Status is carried by text, never colour alone */}
        <span className="flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
          <span
            className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-ig-green' : 'bg-amber-400'}`}
            aria-hidden="true"
          />
          {isLive ? 'Live' : 'Launching soon'}
        </span>
      </div>

      {/* ── Bottom block, anchored so the reveal grows upward over the image ─── */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <p className="text-[11px] uppercase tracking-[0.14em] text-white/70">
          {project.category} · {project.year}
        </p>

        <div className="mt-1 flex items-start justify-between gap-3">
          <h3
            className={`font-semibold leading-tight text-white ${
              featured ? 'text-2xl' : 'text-lg'
            }`}
          >
            {/* Stretched control: the whole card is clickable, but stays a real
                focusable element — a Link when it navigates, a button when it
                opens the modal. On touch there is no hover, so this tap is the
                route to everything the reveal would otherwise show. */}
            {href ? (
              <Link
                href={href}
                className="text-left after:absolute after:inset-0 after:content-[''] focus:outline-none"
              >
                {project.name}
                <span className="sr-only"> — see all projects</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={onClick}
                className="text-left after:absolute after:inset-0 after:content-[''] focus:outline-none"
              >
                {project.name}
                <span className="sr-only"> — open project details</span>
              </button>
            )}
          </h3>
          <span
            className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-ig-green group-hover:text-black"
            aria-hidden="true"
          >
            <ArrowUpRight size={15} />
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/75">
          {project.tagline}
        </p>

        {/* Hover / keyboard-focus reveal. Animating grid-template-rows keeps the
            card box fixed (height comes from aspect-ratio), so nothing reflows —
            the content just grows upward into the scrim. */}
        {!compact && (
          <div
            style={{
              display: 'grid',
              gridTemplateRows: revealed ? '1fr' : '0fr',
              transition: 'grid-template-rows 300ms ease-out',
            }}
          >
            <div style={{ overflow: 'hidden' }}>
              <ul
                className="flex flex-wrap gap-1.5 pt-3"
                aria-label={`${project.name} tech stack`}
              >
                {visibleStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm"
                  >
                    {tech}
                  </li>
                ))}
                {extraStack > 0 && (
                  <li className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
                    +{extraStack}
                  </li>
                )}
              </ul>

              <div className="mt-3 flex items-center gap-4 border-t border-white/15 pt-3">
                {isLive ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center gap-1.5 py-1 text-xs font-medium text-white transition-colors hover:text-ig-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green"
                  >
                    Visit site
                    <ArrowUpRight size={13} aria-hidden="true" />
                    <span className="sr-only">{project.name} (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="relative z-10 inline-flex items-center gap-1.5 py-1 text-xs font-medium text-white transition-colors hover:text-ig-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green"
                  >
                    Request a walkthrough
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 ml-auto inline-flex items-center gap-1.5 py-1 text-xs text-white/75 transition-colors hover:text-ig-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green"
                  >
                    <Github size={13} aria-hidden="true" />
                    Source
                    <span className="sr-only">
                      {project.name} on GitHub (opens in a new tab)
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
