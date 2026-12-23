interface SectionLabelProps {
  text: string;
  variant?: "dark" | "light";
  className?: string;
}

const COLOR_CLASSES = {
  dark: "text-ig-text-light-muted",
  light: "text-ig-text-muted",
} as const;

export function SectionLabel({
  text,
  variant = "light",
  className = "",
}: SectionLabelProps) {
  return (
    <div
      className={`reveal ig-section-label ${COLOR_CLASSES[variant]} ${className}`}
      style={{ "--reveal-distance": "10px" } as React.CSSProperties}
    >
      {/* Green dot + short rule — clean agency style */}
      <span className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-ig-green flex-shrink-0" />
        <span className="w-5 h-px bg-current opacity-30 flex-shrink-0" />
      </span>
      <span>{text}</span>
    </div>
  );
}
