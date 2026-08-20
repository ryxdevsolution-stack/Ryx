"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, GitFork, ExternalLink, Github } from "lucide-react";
import type { ProjectCard } from "@/lib/github";
import { EASE_STANDARD } from "@/components/ryx/motion";

interface ProjectModalProps {
  project: ProjectCard | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape to dismiss, and lock body scroll while open
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  const isLive = project?.liveStatus === "live";
  // "0 stars, 0 forks" is noise — only show counts that actually say something
  const hasCounts = Boolean(project && (project.stars > 0 || project.forks > 0));
  const hasRepoStats = Boolean(project?.githubUrl && (hasCounts || project?.updatedAt));

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative my-auto bg-white rounded-2xl shadow-2xl w-full max-w-xl pointer-events-auto overflow-hidden"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ duration: 0.28, ease: EASE_STANDARD }}
            >
              {/* Close button — first focusable element in the dialog */}
              <button
                ref={closeRef}
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur hover:bg-white shadow-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green"
                aria-label={`Close ${project.name} details`}
              >
                <X size={15} />
              </button>

              {/* Real screenshot when we have one */}
              {project.preview && (
                <div className="relative w-full aspect-[16/9] bg-neutral-100">
                  <Image
                    src={project.preview}
                    alt={`Screenshot of ${project.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 576px"
                    className="object-cover object-top"
                  />
                </div>
              )}

              {/* Green accent bar */}
              <div className="h-1.5 w-full bg-ig-green" />

              <div className="p-7 sm:p-8">
                <span className="text-xs text-neutral-500 uppercase tracking-widest mb-2 block">
                  {project.category} · {project.year}
                </span>

                <h2 id="project-modal-title" className="ig-heading-3 mb-4 pr-10">
                  {project.name}
                </h2>

                {/* Stats — only meaningful when a public repo backs the project */}
                {hasRepoStats && (
                  <div className="flex items-center gap-4 text-sm text-neutral-500 mb-5">
                    {hasCounts && (
                      <>
                        <span className="flex items-center gap-1">
                          <Star size={13} aria-hidden="true" />
                          {project.stars}
                          <span className="sr-only">GitHub stars</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork size={13} aria-hidden="true" />
                          {project.forks}
                          <span className="sr-only">forks</span>
                        </span>
                      </>
                    )}
                    {project.updatedAt && (
                      <span>
                        Updated{" "}
                        {new Date(project.updatedAt).toLocaleDateString("en-IN", {
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech stack */}
                <ul className="flex flex-wrap gap-1.5 mb-7" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[10px] text-neutral-600"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {/* Action links */}
                <div className="flex flex-wrap gap-3">
                  {isLive ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-sm font-medium hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green focus-visible:ring-offset-2"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      Visit live site
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <a
                      href="/contact"
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-sm font-medium hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green focus-visible:ring-offset-2"
                    >
                      Request a walkthrough
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200 text-neutral-700 text-sm font-medium hover:border-neutral-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green focus-visible:ring-offset-2"
                    >
                      <Github size={14} aria-hidden="true" />
                      View source
                      <span className="sr-only">on GitHub (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
