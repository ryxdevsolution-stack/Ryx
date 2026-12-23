import type { CSSProperties } from "react";

interface CinematicHeadingProps {
  children: string;
  className?: string;
  /** "dark" sections get a white glow, "light" sections get a dark glow */
  variant?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  /** Extra stagger steps before the first word (each step ≈ one word). */
  delay?: number;
}

const GLOW_CLASSES = {
  dark: "hover:[text-shadow:0_0_30px_rgba(255,255,255,0.25)]",
  light: "hover:[text-shadow:0_0_30px_rgba(0,0,0,0.15)]",
} as const;

/** Seconds of the old framer delay that equal one CSS stagger step. */
const SECONDS_PER_STEP = 0.07;

/**
 * Splits text into words that rise in one after another on scroll entry
 * (CSS scroll timeline, see `.reveal` in globals.css).
 */
export function CinematicHeading({
  children,
  className = "",
  variant = "light",
  as: Tag = "h2",
  delay = 0,
}: CinematicHeadingProps) {
  const words = children.split(" ");
  const firstStep = Math.round(delay / SECONDS_PER_STEP);

  return (
    <Tag className={`${className} flex flex-wrap gap-x-[0.25em] gap-y-0`}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={`reveal inline-block transition-[text-shadow] duration-200 ${GLOW_CLASSES[variant]}`}
          style={{ "--reveal-step": firstStep + i } as CSSProperties}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
