"use client";

import { useEffect } from "react";

/** Smooth wheel scrolling for desktop. Phones scroll natively and never download the library. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const wantsSmoothScroll =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!wantsSmoothScroll) return;

    let cancelled = false;
    let stop = () => {};

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      let frame = requestAnimationFrame(function raf(time: number) {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      });
      stop = () => {
        cancelAnimationFrame(frame);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return <>{children}</>;
}
