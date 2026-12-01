import React, { useEffect, useRef, useCallback, useState } from "react";
import "./ScrollStack.css";
import type { Project } from "../../data/projects";
import { ArrowUpRight, Eye } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { ProjectModal } from "./ProjectModal";

export interface ScrollStackProps {
  projects: Project[];
  stackOffset?: number;
  scaleStep?: number;
  rotationStep?: number;
  dissolveStep?: number;
}

export const ScrollStack: React.FC<ScrollStackProps> = ({
  projects,
  stackOffset = 30,
  scaleStep = 0.024,
  rotationStep: _rotationStep = 0,
}) => {
  const [modalState, setModalState] = useState<{
    project: Project | null;
    originElement: HTMLElement | null;
  }>({ project: null, originElement: null });
  const containerRef = useRef<HTMLDivElement>(null);
  const cardWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 60/120fps direct hardware-accelerated style calculation without React state lag
  const updateStackTransforms = useCallback(() => {
    if (!containerRef.current) return;

    const isMobile = window.innerWidth <= 860;
    const vh = window.innerHeight || 800;
    const currentStackOffset = isMobile
      ? 14
      : Math.min(stackOffset, Math.max(14, Math.round(vh * 0.026)));
    const stickyTopBase = isMobile
      ? 54
      : Math.min(72, Math.max(44, Math.round(vh * 0.075)));
    const transitionZone = isMobile ? 180 : 250;
    const currentScaleStep = isMobile ? 0.014 : scaleStep;

    // Pre-calculate wrapper tops in a single read pass to eliminate layout thrashing
    const wrapperTops: number[] = new Array(projects.length);
    for (let j = 0; j < projects.length; j++) {
      const wrapperEl = cardWrapperRefs.current[j];
      if (wrapperEl) {
        wrapperEl.style.top = `${stickyTopBase + j * currentStackOffset}px`;
        wrapperTops[j] = wrapperEl.getBoundingClientRect().top;
      } else {
        wrapperTops[j] = 99999;
      }
    }

    for (let i = 0; i < projects.length; i++) {
      const cardEl = cardInnerRefs.current[i];
      if (!cardEl) continue;

      let cardsOnTop = 0;
      for (let j = i + 1; j < projects.length; j++) {
        const nextTop = wrapperTops[j];
        const targetStickyTop = stickyTopBase + j * currentStackOffset;

        if (nextTop <= targetStickyTop + transitionZone) {
          const rawProgress = Math.min(
            1,
            Math.max(
              0,
              (targetStickyTop + transitionZone - nextTop) / transitionZone
            )
          );
          const easedProgress = 1 - Math.pow(1 - rawProgress, 3);
          cardsOnTop += easedProgress;
        }
      }

      const scale = Math.max(isMobile ? 0.94 : 0.91, 1 - cardsOnTop * currentScaleStep);
      // Pure GPU-composited transform (no filter repaint on scroll)
      cardEl.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
    }
  }, [projects, stackOffset, scaleStep]);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        updateStackTransforms();
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    const lenis = (
      window as unknown as {
        __lenis?: {
          on: (event: string, cb: () => void) => void;
          off?: (event: string, cb: () => void) => void;
        };
      }
    ).__lenis;

    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", handleScroll);
    }

    updateStackTransforms();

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
  }, [updateStackTransforms]);

  return (
    <div ref={containerRef} className="scroll-stack-container">
      {projects.map((project, index) => {
        return (
          <div
            key={project.id}
            ref={(el) => {
              cardWrapperRefs.current[index] = el;
            }}
            className="scroll-stack-card-wrapper"
            style={{
              top: `calc(var(--stack-top-base, 75px) + var(--stack-offset, ${stackOffset}px) * ${index})`,
              zIndex: index + 10,
            }}
          >
            <div
              ref={(el) => {
                cardInnerRefs.current[index] = el;
              }}
              className={`scroll-stack-card ${project.cardClass || ""} ${project.highlightLabel ? "is-highlighted-card" : ""}`}
              style={{
                transformOrigin: "top center",
              }}
              role="article"
              aria-label={`Project card for ${project.brandName || project.name}`}
            >
              {/* Header Top Strip */}
              <div className="stack-card-header">
                <div className="stack-card-brand">
                  <span className="stack-card-index" aria-label={`Project 0${index + 1}`}>
                    0{index + 1}
                  </span>
                  <span className="stack-brand-name">
                    {project.brandName || project.name}
                  </span>
                  {project.highlightLabel ? (
                    <span className="stack-highlight-badge">
                      ★ {project.highlightLabel}
                    </span>
                  ) : (
                    project.tag && (
                      <span className="stack-card-tag">{project.tag}</span>
                    )
                  )}
                </div>

                {project.date && (
                  <span className="stack-card-year" aria-label="Year built">
                    {project.date}
                  </span>
                )}
              </div>

              {/* Main Card Body (2-Column Desktop Split) */}
              <div className="stack-card-body">
                {/* Left Side: Information Column - Title, 3-Line Description & Action Buttons Alone */}
                <div className="stack-card-info">
                  <div className="stack-card-heading-group">
                    <h2 className="stack-card-headline">
                      {project.brandName || project.name}
                    </h2>
                  </div>

                  {/* 3-Line Clean Description */}
                  <p className="stack-card-description">
                    {project.shortDesc || project.description}
                  </p>

                  {/* Action Buttons: View Case Study, Visit Link & Source Code */}
                  <div className="stack-card-actions">
                    <button
                      type="button"
                      className="stack-card-view-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalState({ project, originElement: e.currentTarget });
                      }}
                      data-cursor-text="VIEW"
                      aria-label={`View problem statement, solution and work for ${project.brandName || project.name}`}
                    >
                      <Eye size={15} strokeWidth={2.2} />
                      <span>View</span>
                    </button>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="stack-card-link-btn stack-live-btn"
                        onClick={(e) => e.stopPropagation()}
                        data-cursor-text="VISIT"
                        aria-label={`Visit ${project.name} live`}
                      >
                        <span>Visit</span>
                        <ArrowUpRight size={15} strokeWidth={2.2} />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="stack-card-link-btn stack-github-btn"
                        onClick={(e) => e.stopPropagation()}
                        data-cursor-text="CODE"
                        aria-label={`View ${project.name} source code on GitHub`}
                      >
                        <FiGithub size={15} />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Side: Project Photo (Click zooms into Project View) */}
                <div className="stack-card-media">
                  <div
                    className="stack-photo-frame"
                    role="button"
                    tabIndex={0}
                    style={{ cursor: "pointer" }}
                    onClick={(e) =>
                      setModalState({ project, originElement: e.currentTarget })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setModalState({ project, originElement: e.currentTarget });
                      }
                    }}
                    data-cursor-text="VIEW"
                    aria-label={`Open project view for ${project.brandName || project.name}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.name} interface preview`}
                      className="stack-project-img"
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <ProjectModal
        project={modalState.project}
        isOpen={Boolean(modalState.project)}
        originElement={modalState.originElement}
        onClose={() => setModalState({ project: null, originElement: null })}
      />
    </div>
  );
};
