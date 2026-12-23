"use client";

import { useEffect, useRef, useState } from "react";

/** How long the count takes, in ms. */
const COUNT_DURATION_MS = 1500;

/** Fast start, gentle finish (close to the old cubic-bezier(0, 0.9, 0.57, 1)). */
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Counts from 0 to `value` once the number scrolls into view.
 * The final value is server-rendered, so search engines and no-JS visitors
 * see the real number; the count only replays it for people scrolling by.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Numbers already on screen at load keep their value; only ones the
    // visitor scrolls to get the count, so nothing flashes back to 0.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / COUNT_DURATION_MS, 1);
          setShown(Math.floor(easeOutExpo(progress) * value));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.1 }
    );
    // Reset to 0 only once we know the count will play.
    setShown(0);
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{shown}</span>;
}
