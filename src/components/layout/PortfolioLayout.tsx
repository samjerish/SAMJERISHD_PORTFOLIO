import React, { useEffect, useRef, useState } from "react";
import { HeroSection } from "../sections/HeroSection";
import { AboutRevealSection } from "../sections/AboutRevealSection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { BeyondTheLensSection } from "../sections/BeyondTheLensSection";
import { ExperienceSection } from "../sections/ExperienceSection";
import { ContactSection } from "../sections/ContactSection";
import "./PortfolioLayout.css";

interface CinematicSectionProps {
  children: React.ReactNode;
  className?: string;
  initialVisible?: boolean;
  allowTransform?: boolean;
}

const CinematicSection: React.FC<CinematicSectionProps> = ({
  children,
  className = "",
  initialVisible = false,
  allowTransform = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(initialVisible);
  const [scrollDir, setScrollDir] = useState<"above" | "below">("below");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setScrollDir(entry.boundingClientRect.top < 0 ? "above" : "below");
          setIsVisible(false);
        }
      },
      {
        root: null,
        rootMargin: "-4% 0px -4% 0px",
        threshold: 0,
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-scroll-dir={scrollDir}
      className={`scroll-fade-wrapper${allowTransform ? " has-cinematic-drift" : ""}${isVisible ? " is-section-visible" : ""}${className ? ` ${className}` : ""}`}
    >
      {children}
    </div>
  );
};

export const PortfolioLayout: React.FC<{
  onNavigate: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}> = ({ onNavigate }) => {
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const mainRef = React.useRef<HTMLElement>(null);

  useEffect(() => {
    const lenis = (window as unknown as {
      __lenis?: {
        scrollTo: (t: number, o?: { immediate?: boolean; duration?: number }) => void;
        on?: (e: string, cb: () => void) => void;
        off?: (e: string, cb: () => void) => void;
      };
    }).__lenis;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const totalScroll = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (docHeight > 0 && progressBarRef.current) {
        const scroll = (totalScroll / docHeight) * 100;
        progressBarRef.current.style.width = `${scroll}%`;
        const container = progressBarRef.current.parentElement;
        if (container) {
          container.style.opacity = totalScroll > 10 ? "1" : "0";
        }
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", handleScroll);
    }
    updateProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", handleScroll);
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleTimelineAction = (
    e: React.MouseEvent<HTMLDivElement>,
    isDragging: boolean,
  ) => {
    if (isDragging && e.buttons !== 1) return;
    const { clientX } = e;
    const { innerWidth } = window;
    const clickRatio = Math.max(0, Math.min(1, clientX / innerWidth));

    const windowHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const targetScroll = windowHeight * clickRatio;

    const lenis = (window as unknown as {
      __lenis?: {
        scrollTo: (t: number, o?: { immediate?: boolean; duration?: number }) => void;
      };
    }).__lenis;

    if (lenis) {
      lenis.scrollTo(targetScroll, isDragging ? { immediate: true } : { duration: 0.9 });
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: isDragging ? "auto" : "smooth",
      });
    }
  };

  return (
    <div className="portfolio-layout">
      <div
        className="scroll-progress-container"
        onClick={(e) => handleTimelineAction(e, false)}
        onMouseMove={(e) => handleTimelineAction(e, true)}
      >
        <div
          ref={progressBarRef}
          className="scroll-progress-bar"
          style={{ width: "0%" }}
        >
          <div className="timeline-dot" />
        </div>
      </div>
      <main ref={mainRef}>
        <CinematicSection initialVisible>
          <HeroSection onNavigate={onNavigate} />
        </CinematicSection>
        <CinematicSection allowTransform={false}>
          <ProjectsSection onNavigate={onNavigate} />
        </CinematicSection>
        <CinematicSection>
          <AboutRevealSection />
        </CinematicSection>
        <CinematicSection allowTransform={false}>
          <BeyondTheLensSection />
        </CinematicSection>
        <CinematicSection className="experience-section-wrapper">
          <ExperienceSection onNavigate={onNavigate} />
        </CinematicSection>
        <CinematicSection>
          <ContactSection onNavigate={onNavigate} />
        </CinematicSection>
      </main>
    </div>
  );
};
