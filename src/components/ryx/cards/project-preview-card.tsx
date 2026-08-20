'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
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
  /** Featured cards span two columns and show a taller preview. */
  featured?: boolean;
  /** Dark sections (homepage teaser) invert the surface. */
  variant?: 'light' | 'dark';
  /** Above-the-fold cards skip lazy loading to protect LCP. */
  priority?: boolean;
  /**
   * Trims the stack chips and action row. Used where cards are stacked and
   * partially occluded (the hero), so the visible portion carries the message.
   */
  compact?: boolean;
}

/**
 * Branded stand-in for projects with no screenshot yet. Deliberately abstract —
 * it must never read as a screenshot of a product that does not look like this.
 */
function FallbackPoster({ project, dark }: { project: ProjectCard; dark: boolean }) {
  const initials = project.name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('');

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden"
      style={{
        background: dark
          ? `radial-gradient(120% 100% at 50% 0%, ${project.accent}33 0%, #0a0f16 70%)`
          : `radial-gradient(120% 100% at 50% 0%, ${project.accent}26 0%, #fafafa 70%)`,
      }}
      aria-hidden="true"
    >
      {/* Grid field — decoration only, keeps the tile from reading as an empty box */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: dark
            ? 'linear-gradient(rgba(255,255,255,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.16) 1px,transparent 1px)'
            : 'linear-gradient(rgba(0,0,0,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.10) 1px,transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at 50% 30%, black 10%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 10%, transparent 78%)',
        }}
      />
      {/* Accent bloom behind the monogram */}
      <div
        className="absolute h-32 w-32 rounded-full blur-3xl"
        style={{ background: project.accent, opacity: dark ? 0.3 : 0.22 }}
      />
      <span
        className="relative text-5xl font-semibold tracking-tight sm:text-6xl"
        style={{ color: project.accent }}
      >
        {initials}
      </span>
      <span
        className={`relative text-[10px] font-medium uppercase tracking-[0.2em] ${
          dark ? 'text-white/70' : 'text-neutral-600'
        }`}
      >
        Launching soon
      </span>
    </div>
  );
}

export function ProjectPreviewCard({
  project,
  onClick,
  href,
  featured = false,
  variant = 'light',
  priority = false,
  compact = false,
}: ProjectPreviewCardProps) {
  const dark = variant === 'dark';
  const isLive = project.liveStatus === 'live';
  const domain = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const surface = dark
    ? 'bg-ig-dark-card border-ig-white-10 hover:border-white/25'
    : 'bg-white border-neutral-200/80 hover:border-neutral-300';
  const chrome = dark ? 'bg-white/[0.04] border-ig-white-10' : 'bg-neutral-50 border-neutral-100';
  const title = dark ? 'text-white' : 'text-neutral-900';
  const body = dark ? 'text-white/60' : 'text-neutral-600';
  // WCAG AA: neutral-400 measures 2.52:1 on white and white/40 ~3.7:1 on the dark
  // card — both fail the 4.5:1 floor for text this size. These clear it.
  const meta = dark ? 'text-white/60' : 'text-neutral-500';
  const chip = dark
    ? 'bg-white/[0.06] text-white/70 border-ig-white-10'
    : 'bg-neutral-50 text-neutral-600 border-neutral-200/80';

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:shadow-xl hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-within:ring-2 focus-within:ring-ig-green focus-within:ring-offset-2 ${
        dark ? 'focus-within:ring-offset-ig-dark' : 'focus-within:ring-offset-white'
      } ${surface}`}
    >
      {/* ── Browser chrome — carries the real domain, no invented UI ─────────── */}
      <div className={`flex flex-shrink-0 items-center gap-3 border-b px-4 py-3 ${chrome}`}>
        <div className="flex flex-shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        </div>
        <div
          className={`flex min-w-0 flex-1 items-center gap-1.5 rounded-full border px-3 py-1 ${
            dark ? 'border-ig-white-10 bg-black/30' : 'border-neutral-200 bg-white'
          }`}
        >
          <Lock size={9} className={meta} aria-hidden="true" />
          <span className={`truncate font-mono text-[10px] ${meta}`}>{domain}</span>
        </div>
        {/* Status: colour is always backed by text, never colour alone */}
        <span
          className={`flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium ${
            isLive ? (dark ? 'text-white/70' : 'text-neutral-600') : meta
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-ig-green' : 'bg-amber-400'}`}
            aria-hidden="true"
          />
          {isLive ? 'Live' : 'Launching soon'}
        </span>
      </div>

      {/* ── Preview ──────────────────────────────────────────────────────────── */}
      <div
        className={`relative w-full overflow-hidden ${featured ? 'aspect-[16/9]' : 'aspect-[16/10]'} ${
          dark ? 'bg-black/40' : 'bg-neutral-100'
        }`}
      >
        {project.preview ? (
          <Image
            src={project.preview}
            alt={`Screenshot of the ${project.name} ${project.category.toLowerCase()} homepage`}
            fill
            sizes={featured ? '(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <FallbackPoster project={project} dark={dark} />
        )}
      </div>

      {/* ── Content ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className={`text-[11px] uppercase tracking-[0.14em] ${meta}`}>
              {project.category} · {project.year}
            </p>
            <h3 className={`mt-1.5 text-xl font-semibold leading-tight ${title}`}>
              {/* Stretched control: the whole card is clickable, but it stays a real
                  focusable element — a Link when it navigates, a button when it opens
                  the modal. The ::after overlay is what expands the hit area. */}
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
          </div>
          <span
            className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
              dark
                ? 'bg-white/10 text-white group-hover:bg-ig-green group-hover:text-black'
                : 'bg-neutral-900 text-white group-hover:bg-ig-green group-hover:text-black'
            }`}
            aria-hidden="true"
          >
            <ArrowUpRight size={16} />
          </span>
        </div>

        <p className={`text-sm leading-relaxed ${body}`}>{project.tagline}</p>

        {!compact && (
        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} tech stack`}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className={`rounded-full border px-2.5 py-1 font-mono text-[10px] ${chip}`}
            >
              {tech}
            </li>
          ))}
        </ul>
        )}

        {/* ── Actions — sit above the stretched button ───────────────────────── */}
        {!compact && (
        <div
          className={`mt-auto flex items-center gap-4 border-t pt-4 ${
            dark ? 'border-ig-white-10' : 'border-neutral-100'
          }`}
        >
          {isLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-1 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green ${
                dark ? 'text-white hover:text-ig-green' : 'text-neutral-900 hover:text-ig-green'
              }`}
            >
              Visit site
              <ArrowUpRight size={13} aria-hidden="true" />
              <span className="sr-only">{project.name} (opens in a new tab)</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-1 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green ${
                dark ? 'text-white hover:text-ig-green' : 'text-neutral-900 hover:text-ig-green'
              }`}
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
              className={`relative z-10 ml-auto inline-flex items-center gap-1.5 rounded-full px-1 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green ${meta} hover:text-ig-green`}
            >
              <Github size={13} aria-hidden="true" />
              Source
              <span className="sr-only">
                {project.name} on GitHub (opens in a new tab)
              </span>
            </a>
          )}
        </div>
        )}
      </div>
    </article>
  );
}
