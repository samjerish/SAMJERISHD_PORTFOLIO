import React, { useEffect, useRef } from "react";
import animatedProfile from "../../assets/animated_profile_opt.png";

interface HeroAboutPhotoFlightProps {
  layoutRef: React.RefObject<HTMLDivElement | null>;
}

interface FlightGeometry {
  heroCx: number;
  heroCy: number;
  heroW: number;
  heroH: number;
  aboutCx: number;
  aboutCy: number;
  aboutW: number;
  startScroll: number;
  endScroll: number;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const readTranslateY = (el: HTMLElement | null): number => {
  if (!el) return 0;
  const tf = window.getComputedStyle(el).transform;
  if (!tf || tf === "none") return 0;
  try {
    return new DOMMatrix(tf).m42;
  } catch {
    return 0;
  }
};

export const HeroAboutPhotoFlight: React.FC<HeroAboutPhotoFlightProps> = ({
  layoutRef,
}) => {
  const flightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layoutEl = layoutRef.current;
    const flightEl = flightRef.current;
    if (!layoutEl || !flightEl) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      flightEl.style.opacity = "0";
      const heroImg = document.getElementById("hero-avatar-img");
      const aboutImg = document.getElementById("about-photo-img");
      if (heroImg) heroImg.style.opacity = "1";
      if (aboutImg) aboutImg.style.opacity = "1";
      return;
    }

    let geometry: FlightGeometry | null = null;
    let capturedFloatY = 0;
    let wasAtRest = true;
    let rafId: number | null = null;

    const measure = (): FlightGeometry | null => {
      const lRect = layoutEl.getBoundingClientRect();
      if (lRect.width === 0) return null;

      const heroAnchor = document.getElementById("hero-avatar-anchor");
      const aboutAnchor = document.getElementById("about-photo-anchor");
      const aboutSection = document.getElementById("about");
      if (!heroAnchor || !aboutAnchor || !aboutSection) return null;

      const hRect = heroAnchor.getBoundingClientRect();
      const aRect = aboutAnchor.getBoundingClientRect();
      const sRect = aboutSection.getBoundingClientRect();
      if (hRect.width <= 0 || aRect.width <= 0) return null;

      const aboutDocTop = sRect.top - lRect.top;

      return {
        heroCx: hRect.left - lRect.left + hRect.width / 2,
        heroCy: hRect.top - lRect.top + hRect.height / 2,
        heroW: hRect.width,
        heroH: hRect.height,
        aboutCx: aRect.left - lRect.left + aRect.width / 2,
        aboutCy: aRect.top - lRect.top + aRect.height / 2,
        aboutW: aRect.width,
        startScroll: 3,
        endScroll: Math.max(220, aboutDocTop - window.innerHeight * 0.16),
      };
    };

    const applyFrame = () => {
      rafId = null;
      const heroImg = document.getElementById("hero-avatar-img");
      const aboutImg = document.getElementById("about-photo-img");
      const heroFloat = document.getElementById("hero-avatar-float");

      if (!geometry) {
        geometry = measure();
      }
      if (!geometry || !heroImg || !aboutImg) return;

      const scrollY = window.scrollY;

      if (scrollY <= geometry.startScroll) {
        wasAtRest = true;
        capturedFloatY = 0;
        heroImg.style.opacity = "1";
        aboutImg.style.opacity = "0";
        flightEl.style.opacity = "0";
        return;
      }

      const span = Math.max(1, geometry.endScroll - geometry.startScroll);
      const rawP = clamp01((scrollY - geometry.startScroll) / span);

      if (rawP >= 0.998) {
        wasAtRest = false;
        heroImg.style.opacity = "0";
        aboutImg.style.opacity = "1";
        flightEl.style.opacity = "0";
        return;
      }

      if (wasAtRest) {
        // Re-measure right as flight starts so any late font/layout changes stay exact
        const fresh = measure();
        if (fresh) geometry = fresh;
        capturedFloatY = readTranslateY(heroFloat);
        wasAtRest = false;
      }

      const ePos = easeInOutCubic(rawP);
      const floatDecay = 1 - easeOutCubic(Math.min(1, rawP / 0.22));
      const liveFloatY = capturedFloatY * floatDecay;

      const cx = geometry.heroCx + (geometry.aboutCx - geometry.heroCx) * ePos;
      const cy =
        geometry.heroCy + (geometry.aboutCy - geometry.heroCy) * ePos + liveFloatY;

      const targetRatio = geometry.aboutW / geometry.heroW;
      const baseScale = 1 + (targetRatio - 1) * ePos;
      const zoomSwell = 1 + Math.sin(rawP * Math.PI) * 0.28;
      const finalScale = baseScale * zoomSwell;

      const tx = cx - geometry.heroW / 2;
      const ty = cy - geometry.heroH / 2;

      flightEl.style.width = `${geometry.heroW}px`;
      flightEl.style.height = `${geometry.heroH}px`;
      flightEl.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${finalScale.toFixed(4)})`;
      flightEl.style.opacity = "1";

      heroImg.style.opacity = "0";
      aboutImg.style.opacity = "0";
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyFrame);
      }
    };

    const handleResize = () => {
      geometry = measure();
      applyFrame();
    };

    geometry = measure();
    applyFrame();

    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    const lenis = (window as unknown as {
      __lenis?: {
        on?: (event: string, cb: () => void) => void;
        off?: (event: string, cb: () => void) => void;
      };
    }).__lenis;

    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", scheduleFrame);
    }

    const ro = new ResizeObserver(handleResize);
    ro.observe(layoutEl);

    return () => {
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", handleResize);
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", scheduleFrame);
      }
      ro.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [layoutRef]);

  return (
    <div
      ref={flightRef}
      className="hero-about-flight-layer"
      aria-hidden="true"
    >
      <img
        src={animatedProfile}
        alt=""
        className="hero-about-flight-img"
        decoding="async"
        draggable={false}
      />
    </div>
  );
};
