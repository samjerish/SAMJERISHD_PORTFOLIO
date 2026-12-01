import React, { useEffect, useRef } from "react";

interface GenieScrollSectionProps {
  children: React.ReactNode;
  className?: string;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Wraps section inner content with a scroll-scrubbed macOS Genie funnel reveal
 * as the section enters from the section above it.
 */
export const GenieScrollSection: React.FC<GenieScrollSectionProps> = ({
  children,
  className = "",
}) => {
  const genieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = genieRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let rafId: number | null = null;

    const buildGenieClip = (e: number): string => {
      if (e >= 0.995) return "";
      const rem = 1 - e;
      const topPinch = 36 * rem;
      const botPinch = 5 * rem;
      const steps = 6;
      const leftPts: string[] = [];
      const rightPts: string[] = [];

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        // Cosine S-curve transitions smoothly from pinched genie spout at top to wide body
        const s = (1 - Math.cos(t * Math.PI)) / 2;
        const inset = topPinch + (botPinch - topPinch) * s;
        const yPct = (t * 100).toFixed(1);
        leftPts.push(`${inset.toFixed(2)}% ${yPct}%`);
        rightPts.unshift(`${(100 - inset).toFixed(2)}% ${yPct}%`);
      }

      return `polygon(${[...leftPts, ...rightPts].join(", ")})`;
    };

    const applyGenie = () => {
      rafId = null;
      if (window.innerWidth <= 768) {
        el.style.clipPath = "";
        el.style.transform = "";
        el.style.opacity = "";
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.98;
      const endY = vh * 0.24;
      const rawP = clamp01((startY - rect.top) / Math.max(1, startY - endY));
      const e = 1 - Math.pow(1 - rawP, 2.35);

      if (e >= 0.995) {
        el.style.clipPath = "";
        el.style.transform = "";
        el.style.opacity = "";
        return;
      }

      const rem = 1 - e;
      const scaleX = 0.86 + 0.14 * e;
      const scaleY = 0.84 + 0.16 * e;
      const translateY = rem * 42;
      const rotateX = rem * 10;

      el.style.clipPath = buildGenieClip(e);
      el.style.transform = `perspective(1400px) translate3d(0, ${translateY.toFixed(2)}px, 0) rotateX(${rotateX.toFixed(2)}deg) scale3d(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)}, 1)`;
      el.style.opacity = (0.28 + 0.72 * e).toFixed(3);
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyGenie);
      }
    };

    applyGenie();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const lenis = (window as unknown as {
      __lenis?: {
        on?: (event: string, cb: () => void) => void;
        off?: (event: string, cb: () => void) => void;
      };
    }).__lenis;
    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", schedule);
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", schedule);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={genieRef}
      className={`genie-scroll-wrapper${className ? ` ${className}` : ""}`}
      style={{
        width: "100%",
        transformOrigin: "50% 0%",
        willChange: "transform, clip-path, opacity",
      }}
    >
      {children}
    </div>
  );
};
