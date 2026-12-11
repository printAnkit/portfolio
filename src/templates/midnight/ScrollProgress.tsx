"use client";

import { useEffect } from "react";

/** Thin gradient bar across the top + the page-wide `--scroll` value the backdrop drifts with. */
export default function ScrollProgress() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", (max > 0 ? window.scrollY / max : 0).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      root.style.removeProperty("--scroll");
    };
  }, []);

  return (
    <>
      <div className="mn-progress" aria-hidden />
      <div className="mn-aurora" aria-hidden />
      <div className="mn-grain" aria-hidden />
    </>
  );
}
