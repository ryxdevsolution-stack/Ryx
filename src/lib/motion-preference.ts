// Decides whether heavy, always-running effects (WebGL loops, cursor trails)
// should be skipped. Phones and touch devices pay the most for them and gain
// the least: there is no cursor to follow, and every frame costs battery and
// blocks the main thread while the page is still loading.

/** Below this width we treat the device as a phone. Matches Tailwind's `md`. */
export const LIGHT_EFFECTS_MAX_WIDTH_PX = 767;

const LIGHT_EFFECTS_QUERY = [
  "(prefers-reduced-motion: reduce)",
  "(pointer: coarse)",
  `(max-width: ${LIGHT_EFFECTS_MAX_WIDTH_PX}px)`,
].join(", ");

/** True when the visitor should get the static version of animated effects. */
export function prefersLightEffects(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia(LIGHT_EFFECTS_QUERY).matches;
}
