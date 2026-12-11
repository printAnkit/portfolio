"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Wraps a block and writes its scroll progress (0 → 1) into the CSS variable
 * `--p`, so styles in globals.css can move things as the page scrolls.
 *
 * - "through": 0 when the block's top meets the bottom of the screen,
 *   1 when its bottom leaves the top.
 * - "exit": 0 while the block sits at the top of the page, 1 once it has
 *   scrolled fully out (used by the hero).
 *
 * With reduced motion the value is pinned to the block's resting state.
 */
export default function Scene({
  children,
  mode = "through",
  tag = "div",
  id,
  className = "",
  style,
}: {
  children: ReactNode;
  mode?: "through" | "exit" | "sticky";
  tag?: "div" | "section";
  id?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      let p: number;
      if (reduce) {
        p = mode === "exit" ? 0 : 1;
      } else {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        p =
          mode === "exit"
            ? -r.top / Math.max(r.height, 1)
            : mode === "sticky"
              ? -r.top / Math.max(r.height - vh, 1)
              : (vh - r.top) / (vh + r.height);
      }
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    if (reduce) return;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [mode]);

  return tag === "section" ? (
    <section ref={ref} id={id} className={className} style={style}>
      {children}
    </section>
  ) : (
    <div ref={ref} id={id} className={className} style={style}>
      {children}
    </div>
  );
}
