"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";

/**
 * Laxmi's cut-out portrait (transparent PNG) standing on a soft colour glow.
 * The bottom melts into the page (mask + blur) so there is no hard edge, and the
 * whole figure tilts gently toward the cursor.
 */
export default function Portrait({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 40).toFixed(1)}px`);
    el.style.setProperty("--gy", `${(y * 40).toFixed(1)}px`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    for (const k of ["--rx", "--ry", "--gx", "--gy"]) el.style.removeProperty(k);
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="mn-portrait">
      <div className="mn-portrait-halo" aria-hidden />
      <div className="mn-portrait-img">
        <Image
          src="/images/laxmi-cutout.png"
          alt={`Portrait of ${name}`}
          width={1087}
          height={1447}
          sizes="(min-width: 1024px) 380px, 80vw"
          preload
          className="h-full w-full object-contain object-bottom"
        />
      </div>
      <div className="mn-portrait-fade" aria-hidden />
    </div>
  );
}
