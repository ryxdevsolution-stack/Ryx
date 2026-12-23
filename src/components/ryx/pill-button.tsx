import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface PillButtonProps {
  label: string;
  href: string;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
}

// Static lookup maps — defined at module scope to avoid per-render object allocation
const SIZE_CLASSES = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
} as const;

const VARIANT_CLASSES = {
  dark: "bg-ig-dark text-white border-ig-white-10 hover:bg-ig-dark/90",
  light: "bg-white text-black border-ig-border-light hover:bg-ig-light",
} as const;

const ARROW_BG = {
  dark: "bg-white text-black",
  light: "bg-black text-white",
} as const;

const ARROW_SIZE = {
  sm: "w-6 h-6",
  md: "w-8 h-8",
  lg: "w-10 h-10",
} as const;

const ICON_SIZE = {
  sm: 12,
  md: 14,
  lg: 16,
} as const;

/** Shared hover motion: the label rolls up and the arrow turns, in plain CSS. */
const HOVER_EASE = "duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]";

export function PillButton({
  label,
  href,
  variant = "dark",
  size = "md",
  external = false,
  className = "",
}: PillButtonProps) {
  const content = (
    <span
      className={`group inline-flex items-center gap-3 rounded-full border font-medium transition-colors duration-300 ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {/* Text with slide effect */}
      <span className="relative overflow-hidden">
        <span className={`block transition-transform ${HOVER_EASE} group-hover:-translate-y-full`}>
          {label}
        </span>
        <span
          className={`absolute left-0 top-0 block translate-y-full transition-transform ${HOVER_EASE} group-hover:translate-y-0`}
          aria-hidden
        >
          {label}
        </span>
      </span>

      {/* Arrow circle */}
      <span
        className={`inline-flex items-center justify-center rounded-full transition-transform ${HOVER_EASE} group-hover:-rotate-45 ${ARROW_BG[variant]} ${ARROW_SIZE[size]}`}
      >
        <ArrowRight size={ICON_SIZE[size]} />
      </span>
    </span>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return <Link href={href}>{content}</Link>;
}
