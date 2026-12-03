import { useState, useCallback, useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LoadingIntro } from "./components/ui/LoadingIntro";
import { RibbonTransition } from "./components/ui/RibbonTransition";
import { PortfolioLayout } from "./components/layout/PortfolioLayout";
import { CustomCursor } from "./components/ui/CustomCursor";

import { MyMediaPage } from "./components/pages/MyMediaPage";
import { AboutPage } from "./components/pages/AboutPage";
import { ProjectsPage } from "./components/pages/ProjectsPage";
import { ContactPage } from "./components/pages/ContactPage";
import { ResumePage } from "./components/pages/ResumePage";
import { BeyondTheLensSection } from "./components/sections/BeyondTheLensSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { ContactSection } from "./components/sections/ContactSection";

function App() {
  const preview = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("preview") : null;
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [isRevealed, setIsRevealed] = useState(Boolean(preview));
  const [currentPage, setCurrentPage] = useState<
    "home" | "media" | "about" | "projects" | "contact" | "resume"
  >("home");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [targetPage, setTargetPage] = useState<
    "home" | "media" | "about" | "projects" | "contact" | "resume"
  >("home");

  const handleNavigate = (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => {
    if (page === currentPage) return;
    setTargetPage(page);
    setIsTransitioning(true);
  };

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (preview || isRevealed) {
      document.documentElement.classList.remove("preload-active");
      document.body.classList.remove("preload-active");
      if (isRevealed && !preview) {
        window.scrollTo(0, 0);
        lenis?.scrollTo(0, { immediate: true });
        lenis?.start();
        gsap.registerPlugin(ScrollTrigger);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    } else {
      window.scrollTo(0, 0);
      document.documentElement.classList.add("preload-active");
      document.body.classList.add("preload-active");
      lenis?.scrollTo(0, { immediate: true });
      lenis?.stop();
    }
    return () => {
      document.documentElement.classList.remove("preload-active");
      document.body.classList.remove("preload-active");
    };
  }, [isRevealed, preview]);

  useEffect(() => {
    if (preview) return;

    const isCoarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches &&
      !window.matchMedia("(pointer: fine)").matches;

    const lenis = new Lenis({
      lerp: 0.11,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !isCoarsePointer,
      wheelMultiplier: 1,
      syncTouch: false,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    if (document.documentElement.classList.contains("preload-active")) {
      lenis.stop();
    }

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, [preview]);

  const handleIntroReveal = useCallback(() => {
    setIsRevealed(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIsIntroDone(true);
  }, []);

  const handleReveal = useCallback(() => {
    setCurrentPage(targetPage);
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [targetPage]);

  const handleTransitionComplete = useCallback(() => {
    setIsTransitioning(false);
  }, []);

  return (
    <>
      <CustomCursor />

      {preview === "lens" && (
        <div style={{ width: "100%", minHeight: "100vh", background: "#050507" }}>
          <BeyondTheLensSection />
        </div>
      )}

      {preview === "experience" && (
        <div style={{ width: "100%", minHeight: "100vh", background: "#050507", padding: "40px 0" }}>
          <ExperienceSection />
        </div>
      )}

      {preview === "contact" && (
        <div style={{ width: "100%", minHeight: "100vh", background: "#050507", padding: "40px 0" }}>
          <ContactSection />
        </div>
      )}

      {!preview && (
        <>
          {/* Initial Preloader: Welcome Showcase + Marquee Ribbons */}
          {!isIntroDone && (
            <LoadingIntro
              onReveal={handleIntroReveal}
              onComplete={handleIntroComplete}
            />
          )}

          {/* Ribbon Transition for page navigation */}
          {isTransitioning && (
            <RibbonTransition
              onReveal={handleReveal}
              onComplete={handleTransitionComplete}
            />
          )}

          {/* Home Page - pre-mounted behind LoadingIntro for instant zero-delay ribbon reveal */}
          <div
            className="app-home-layer"
            style={{
              display: currentPage !== "home" ? "none" : "block",
            }}
          >
            <PortfolioLayout onNavigate={handleNavigate} />
          </div>

          {/* Subpages */}
          {currentPage !== "home" && (
            <>
              {currentPage === "media" && (
                <MyMediaPage onNavigate={handleNavigate} />
              )}
              {currentPage === "about" && (
                <AboutPage onNavigate={handleNavigate} />
              )}
              {currentPage === "projects" && (
                <ProjectsPage onNavigate={handleNavigate} />
              )}
              {currentPage === "contact" && (
                <ContactPage onNavigate={handleNavigate} />
              )}
              {currentPage === "resume" && (
                <ResumePage onNavigate={handleNavigate} />
              )}
            </>
          )}
        </>
      )}
    </>
  );
}

export default App;
