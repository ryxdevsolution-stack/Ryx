import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Drop-in, CSS-only replacement for react-scroll-parallax's ParallaxBanner.
// The drift runs on the browser's scroll timeline, so it costs no JavaScript
// on load or while scrolling. See `.parallax-layer` in globals.css.

/** Share of the requested travel actually applied; the layer is padded by the full amount, so it never shows an edge. */
const DRIFT_FACTOR = 0.5;

interface ParallaxBannerProps {
  className?: string;
  children: ReactNode;
}

export function ParallaxBanner({ className, children }: ParallaxBannerProps) {
  return <div className={cn("relative overflow-hidden", className)}>{children}</div>;
}

interface ParallaxBannerLayerProps {
  /** Start and end vertical offset, in % (same meaning as react-scroll-parallax). */
  translateY?: [number, number];
  /** Start and end scale. */
  scale?: [number, number];
  className?: string;
  children?: ReactNode;
}

export function ParallaxBannerLayer({
  translateY = [0, 0],
  scale = [1, 1],
  className,
  children,
}: ParallaxBannerLayerProps) {
  const travel = Math.max(Math.abs(translateY[0]), Math.abs(translateY[1]));
  const style = {
    "--px-pad": `${travel}%`,
    "--px-from": `${translateY[0] * DRIFT_FACTOR}%`,
    "--px-to": `${translateY[1] * DRIFT_FACTOR}%`,
    "--px-scale-from": scale[0],
    "--px-scale-to": scale[1],
  } as CSSProperties;

  return (
    <div aria-hidden="true" className={cn("parallax-layer", className)} style={style}>
      {children}
    </div>
  );
}
