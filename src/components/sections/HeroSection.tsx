import React, { useState, useEffect } from "react";
import "./HeroSection.css";
import animatedProfile from "../../assets/animated_profile_opt.png";
import { SpaceBackground } from "../ui/SpaceBackground";
import { SideRays } from "../ui/SideRays";
import { Mail, ChevronDown, FileText } from "lucide-react";

export const HeroSection: React.FC<{
  onNavigate?: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );
  const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== "undefined"
      ? document.body.classList.contains("light-mode")
      : false,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const syncTheme = () => {
      setIsLightMode(document.body.classList.contains("light-mode"));
    };
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const handleScrollDown = () => {
    const nextEl =
      document.getElementById("projects") || document.getElementById("about");
    const lenis = (window as unknown as {
      __lenis?: {
        scrollTo: (
          target: HTMLElement | string,
          options?: { duration?: number; offset?: number },
        ) => void;
      };
    }).__lenis;

    if (lenis && nextEl) {
      lenis.scrollTo(nextEl, { duration: 1.1, offset: -20 });
    } else if (nextEl) {
      nextEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <section
      className="hero-container new-hero"
      id="home"
      aria-label="Hero"
    >
      <SpaceBackground colorTheme="black" />

      {!isMobile && (
        <div className="hero-side-rays-layer" aria-hidden="true">
          <SideRays
            rayColor1="#FFC46B"
            rayColor2="#96c8ff"
            origin="top-right"
            speed={2.5}
            intensity={2}
            spread={2}
            density={5}
            followMouse={true}
            lightMode={isLightMode}
          />
        </div>
      )}

      <div className="hero-content-wrapper center-layout">
        {/* Giant Background Text */}
        <div className="hero-background-text-new">
          <span className="text-line-1">SAM</span>
          <span className="text-line-2">JERISH D</span>
        </div>

        {/* Floating Avatar */}
        <div className="hero-avatar-preloader-wrapper">
          <div className="floating-avatar-new">
            <img
              src={animatedProfile}
              alt="Sam Jerish D avatar"
              className="hero-avatar-img-new"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>

      {/* Bottom Elements */}
      <div className="hero-bottom-elements">
        <div className="hero-intro-text">
          <p>
            Developer building with <strong className="hero-strong">React, TypeScript, and Python</strong>.
            <br />
            I focus on clean interfaces, simple architectures, and software that solves real everyday problems.
          </p>
        </div>

        {/* Center Scroll Down Indicator */}
        <button
          type="button"
          className={`hero-scroll-indicator ${scrolled ? "is-scrolled" : ""}`}
          onClick={handleScrollDown}
          aria-label="Scroll down to featured projects"
          data-cursor-text="SCROLL"
        >
          <div className="scroll-indicator-mouse" aria-hidden="true">
            <div className="scroll-indicator-wheel" />
          </div>
          <div className="scroll-indicator-label">
            <span>SCROLL</span>
            <ChevronDown size={13} className="scroll-indicator-chevron" aria-hidden="true" />
          </div>
        </button>

        <div className="hero-cta-group">
          <a
            href="mailto:samjerishd@gmail.com"
            className="book-call-btn primary-cta"
            data-cursor-text="EMAIL"
            aria-label="Email samjerishd@gmail.com"
          >
            <Mail size={16} strokeWidth={2} />
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            className="book-call-btn resume-hero-btn"
            onClick={() => onNavigate?.("resume")}
            data-cursor-text="RESUME"
            aria-label="View Resume"
          >
            <FileText size={16} strokeWidth={2} />
            <span>Resume</span>
          </button>
        </div>
      </div>
    </section>
  );
};
