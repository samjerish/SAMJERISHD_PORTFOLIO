import React, { useEffect, useLayoutEffect, useState, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import "./ProjectModal.css";
import type { Project } from "../../data/projects";
import { ArrowUpRight } from "lucide-react";
import { FiGithub, FiLock, FiX } from "react-icons/fi";
import { LaserFlow } from "./LaserFlow";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  originElement?: HTMLElement | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  originElement,
  onClose,
}) => {
  const [isClosing, setIsClosing] = useState(false);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);
  const lastOriginRectRef = useRef<DOMRect | null>(null);
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const touchStartTimeRef = useRef(0);
  const isGestureActiveRef = useRef(false);

  const getOriginDelta = useCallback((modalRect: DOMRect) => {
    const rect =
      originElement && document.contains(originElement)
        ? originElement.getBoundingClientRect()
        : lastOriginRectRef.current;

    if (!rect) return null;
    lastOriginRectRef.current = rect;

    const originCenterX = rect.left + rect.width / 2;
    const originCenterY = rect.top + rect.height / 2;
    const modalCenterX = modalRect.left + modalRect.width / 2;
    const modalCenterY = modalRect.top + modalRect.height / 2;

    const dx = originCenterX - modalCenterX;
    const dy = originCenterY - modalCenterY;
    const sx = Math.max(0.06, Math.min(0.45, rect.width / Math.max(1, modalRect.width)));
    const sy = Math.max(0.06, Math.min(0.45, rect.height / Math.max(1, modalRect.height)));
    const scale = Math.max(0.08, Math.min(sx, sy));

    return { dx, dy, scale };
  }, [originElement]);

  // Zoom IN from the clicked View button when opening
  useLayoutEffect(() => {
    if (!isOpen || !project) return;
    isClosingRef.current = false;
    setIsClosing(false);

    const winEl = windowRef.current;
    const ovEl = overlayRef.current;
    if (!winEl) return;

    const modalRect = winEl.getBoundingClientRect();
    const delta = getOriginDelta(modalRect);

    if (ovEl) {
      ovEl.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 320,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "both",
      });
    }

    if (delta) {
      winEl.animate(
        [
          {
            opacity: 0.15,
            transform: `translate3d(${delta.dx}px, ${delta.dy}px, 0) scale(${delta.scale})`,
            borderRadius: "48px",
          },
          {
            opacity: 1,
            transform: "translate3d(0, 0, 0) scale(1)",
            borderRadius: "22px",
          },
        ],
        {
          duration: 420,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "both",
        },
      );
    } else {
      winEl.animate(
        [
          { opacity: 0, transform: "scale(0.92)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        {
          duration: 320,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "both",
        },
      );
    }
  }, [isOpen, project, getOriginDelta]);

  // Zoom OUT back into the clicked View button when closing
  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    setIsClosing(true);

    const winEl = windowRef.current;
    const ovEl = overlayRef.current;

    if (!winEl) {
      onClose();
      return;
    }

    const modalRect = winEl.getBoundingClientRect();
    const delta = getOriginDelta(modalRect);

    if (ovEl) {
      ovEl.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 280,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      });
    }

    const anim = delta
      ? winEl.animate(
          [
            {
              opacity: 1,
              transform: "translate3d(0, 0, 0) scale(1)",
              borderRadius: "22px",
            },
            {
              opacity: 0,
              transform: `translate3d(${delta.dx}px, ${delta.dy}px, 0) scale(${delta.scale})`,
              borderRadius: "48px",
            },
          ],
          {
            duration: 320,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            fill: "forwards",
          },
        )
      : winEl.animate(
          [
            { opacity: 1, transform: "scale(1)" },
            { opacity: 0, transform: "scale(0.92)" },
          ],
          {
            duration: 240,
            easing: "ease",
            fill: "forwards",
          },
        );

    anim.onfinish = () => {
      isClosingRef.current = false;
      setIsClosing(false);
      onClose();
    };
  }, [getOriginDelta, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (typeof window !== "undefined" && window.innerWidth > 768) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    touchStartTimeRef.current = performance.now();
    isGestureActiveRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (typeof window !== "undefined" && window.innerWidth > 768) return;
    const dx = e.touches[0].clientX - touchStartXRef.current;
    const dy = e.touches[0].clientY - touchStartYRef.current;

    if (!isGestureActiveRef.current) {
      if (touchStartXRef.current < 95 && dx > 10 && dx > Math.abs(dy) * 1.2) {
        isGestureActiveRef.current = true;
        setIsSwiping(true);
      }
    }

    if (isGestureActiveRef.current && dx >= 0) {
      setSwipeOffset(dx);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isGestureActiveRef.current) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dt = Math.max(1, performance.now() - touchStartTimeRef.current);
    const velocity = dx / dt;
    isGestureActiveRef.current = false;

    if (dx > 75 || velocity > 0.35) {
      setIsSwiping(false);
      handleClose();
    } else {
      setIsSwiping(false);
      setSwipeOffset(0);
    }
  };

  // Lock background scrolling in-place (without position: fixed) so the page stays exactly where View was clicked
  useEffect(() => {
    if (!isOpen) return;

    const lenis = (window as unknown as {
      __lenis?: {
        stop?: () => void;
        start?: () => void;
        scrollTo?: (y: number, opts?: { immediate?: boolean; force?: boolean }) => void;
      };
    }).__lenis;

    const savedScrollY =
      window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop;

    if (lenis && typeof lenis.stop === "function") {
      lenis.stop();
    }

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");

      window.scrollTo(0, savedScrollY);
      if (lenis) {
        if (typeof lenis.start === "function") lenis.start();
        if (typeof lenis.scrollTo === "function") {
          lenis.scrollTo(savedScrollY, { immediate: true, force: true });
        }
      }
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && !isClosing) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isClosing, handleClose]);

  if (!isOpen || !project) return null;

  const isLiveProject = Boolean(project.link);
  const hasGithub = Boolean(project.githubUrl);

  const displayUrl = project.link
    ? project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : project.githubUrl
      ? project.githubUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : `samjerish.dev/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  const problemText =
    project.problemStatement ||
    project.aiInsights?.problem ||
    project.summaryLines[0];
  const solutionText =
    project.solution ||
    project.summaryLines[1] ||
    project.description;
  const myWorkItems =
    project.myWork && project.myWork.length > 0
      ? project.myWork
      : project.summaryLines;
  const usageText =
    project.usage || project.impact || project.aiInsights?.impact || "";

  return createPortal(
    <div
      ref={overlayRef}
      className="pm-overlay"
      data-lenis-prevent
      style={{
        opacity: isSwiping ? Math.max(0, 1 - swipeOffset / 350) : undefined,
      }}
      onClick={handleClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
        }
      }}
      role="presentation"
    >
      <LaserFlow
        key={project.id}
        className="pm-laser-flow"
        surfaceRef={windowRef}
        beamPosition={0.58}
        color="#3847ff"
        intensity={1.8}
        beamWidth={1.5}
        flare={1.5}
        spread={1.5}
        spill={1}
        fog={0.2}
        dust={1.6}
        streaks={1.5}
        dots={1}
        pulse={1.5}
        speed={1.5}
        seed={3}
        revealImage={project.image}
        revealRadius={220}
        revealOpacity={0.55}
        intro
        theme="dark"
        paused={isClosing}
      />

      <div
        ref={windowRef}
        className="pm-window"
        style={{
          transform: isSwiping ? `translate3d(${swipeOffset}px, 0, 0)` : undefined,
          transition: isSwiping ? "none" : undefined,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-project-title"
      >
        {/* Minimal Monochromatic Browser Topbar matching portfolio aesthetic */}
        <header className="pm-topbar">
          <div className="pm-window-dots" aria-hidden="true">
            <button
              type="button"
              className="pm-dot pm-dot-close"
              onClick={handleClose}
              aria-label="Close window"
              title="Close"
            />
            <span className="pm-dot" />
            <span className="pm-dot" />
          </div>

          <div className="pm-address-pill">
            <FiLock size={11} className="pm-address-lock" aria-hidden="true" />
            <span className="pm-address-text">{displayUrl}</span>
          </div>

          <button
            type="button"
            className="pm-close-btn"
            onClick={handleClose}
            aria-label="Close project view"
            data-cursor-text="CLOSE"
          >
            <span className="pm-esc-label">ESC</span>
            <FiX size={15} />
          </button>
        </header>

        {/* Clean Two-Column Content */}
        <div className="pm-body" data-lenis-prevent>
          {/* Left Column: Browser Preview Frame + Tech Stack + Actions */}
          <div className="pm-media-col">
            <div className="pm-screenshot-frame">
              <img
                src={project.image}
                alt={`${project.brandName || project.name} preview`}
                className="pm-screenshot-img"
                draggable={false}
              />
            </div>

            {project.techStack && project.techStack.length > 0 && (
              <div className="pm-block">
                <span className="pm-kicker">TECH STACK</span>
                <div className="pm-tech-list">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="pm-tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pm-actions">
              {isLiveProject && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-btn-primary"
                  data-cursor-text="VISIT"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight size={15} strokeWidth={2.2} />
                </a>
              )}
              {hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-btn-secondary"
                  data-cursor-text="CODE"
                >
                  <FiGithub size={15} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Editorial Monochrome Narrative */}
          <div className="pm-details-col">
            <div className="pm-header">
              <div className="pm-meta-row">
                <span className="pm-meta-tag">
                  {project.highlightLabel || project.tag || "FEATURED WORK"}
                </span>
                {project.date && <span className="pm-meta-year">{project.date}</span>}
              </div>
              <h2 id="pm-project-title" className="pm-title">
                {project.brandName || project.name}
              </h2>
              {project.headline && (
                <p className="pm-headline">{project.headline}</p>
              )}
            </div>

            <div className="pm-two-col">
              <div className="pm-block">
                <span className="pm-kicker">01 // PROBLEM STATEMENT</span>
                <p className="pm-text">{problemText}</p>
              </div>

              <div className="pm-block">
                <span className="pm-kicker">02 // SOLUTION</span>
                <p className="pm-text">{solutionText}</p>
              </div>
            </div>

            <div className="pm-block">
              <span className="pm-kicker">03 // MY WORK</span>
              <ul className="pm-work-list">
                {myWorkItems.map((item, idx) => (
                  <li key={idx} className="pm-work-item">
                    <span className="pm-work-index">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {usageText && (
              <div className="pm-block">
                <span className="pm-kicker">04 // USAGE & IMPACT</span>
                <p className="pm-text">{usageText}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
