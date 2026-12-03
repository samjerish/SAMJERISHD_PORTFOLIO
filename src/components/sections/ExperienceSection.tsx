import React, { useEffect, useRef, useState } from "react";
import "./ExperienceSection.css";
import profileImg1 from "../../assets/me-opt.jpg";
import profileImg2 from "../../assets/me2-opt.jpg";
import dtsLogo from "../../assets/companies/dts-logo.png";
import swiftantLogo from "../../assets/companies/swiftant-logo.png";
import karunyaLogo from "../../assets/companies/karunya-logo.svg";

const STORY_PHOTOS = [profileImg1, profileImg2];

interface ExperienceItem {
  id: string;
  period: string;
  isCurrent: boolean;
  company: string;
  role: string;
  desc: string;
  skills: string[];
  logo?: string;
  logoTheme?: "dark" | "light";
  employmentType?: string;
  location?: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    period: "2024 – PRESENT",
    isCurrent: true,
    company: "Independent Projects",
    role: "Full Stack Developer",
    desc: "Building web applications and tools end-to-end with React, TypeScript, and modern backend services, focusing on clean architecture and responsive UI.",
    skills: ["React", "TypeScript", "Python", "Node.js", "Firebase", "MongoDB"],
    employmentType: "Independent",
  },
  {
    id: "exp-dts",
    period: "MAY 2026 – PRESENT",
    isCurrent: true,
    company: "Dynamic Tooling Systems - India",
    role: "Web Developer",
    desc: "Developing responsive websites and digital solutions tailored to industrial tooling operations, converting technical needs into clean web experiences.",
    skills: ["React", "TypeScript", "Responsive Design", "UI/UX"],
    logo: dtsLogo,
    logoTheme: "light",
    employmentType: "Freelance",
    location: "Hosur, Tamil Nadu, India",
  },
  {
    id: "exp-2",
    period: "JUNE 2026",
    isCurrent: false,
    company: "@Swiftant",
    role: "Python Development Intern",
    desc: "Engineered Python modules applying object-oriented principles, modular classes, automated scripts, and practical debugging workflows.",
    skills: ["Python", "OOP", "Debugging", "Modular Architecture"],
    logo: swiftantLogo,
    logoTheme: "light",
    employmentType: "Internship",
  },
  {
    id: "exp-3",
    period: "2024 – 2027",
    isCurrent: false,
    company: "@MatrixKarunya",
    role: "Media Coordinator",
    desc: "Handled multimedia coverage, event photography, video editing, and digital media assets for university events and department symposiums.",
    skills: ["Video Production", "Event Coverage", "Premiere Pro", "After Effects"],
    logo: karunyaLogo,
    logoTheme: "light",
    employmentType: "Organization",
  },
];

export const ExperienceSection: React.FC<{
  onNavigate?: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}> = ({ onNavigate: _onNavigate }) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeUnitRef = useRef<HTMLDivElement>(null);
  const strapLeftRef = useRef<SVGPathElement>(null);
  const strapRightRef = useRef<SVGPathElement>(null);
  const strapCenterRef = useRef<SVGPathElement>(null);
  const posRef = useRef({ x: 0, y: 0, rotate: 0 });
  const isInViewRef = useRef(false);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const dragStartRef = useRef<{ startX: number; startY: number }>({ startX: 0, startY: 0 });
  const lastSampleRef = useRef<{ x: number; y: number; time: number }>({ x: 0, y: 0, time: 0 });
  const dragVelRef = useRef<{ vx: number; vy: number }>({ vx: 0, vy: 0 });
  const userOffsetRef = useRef({ x: 0, y: 0, rotate: 0 });
  const userVelRef = useRef({ vx: 0, vy: 0, vRotate: 0 });
  const animFrameRef = useRef<number | null>(null);
  const animateFnRef = useRef<(() => void) | null>(null);

  // Timeline Scroll Tracking Refs
  const timelineWrapperRef = useRef<HTMLDivElement>(null);
  const staticLineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeExpIndexRef = useRef<number>(0);
  const [activeExpIndex, setActiveExpIndex] = useState<number>(0);

  const applyBadgeTransform = (x: number, y: number, rotate: number) => {
    posRef.current = { x, y, rotate };
    if (badgeUnitRef.current) {
      badgeUnitRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg)`;
    }
    const anchorX = 160;
    const anchorY = 0;
    const clipX = 160 + x;
    const clipY = 80 + y;
    const controlY = anchorY + (clipY - anchorY) * 0.5;
    const ctrlX = anchorX + x * 0.3;

    if (strapLeftRef.current) {
      strapLeftRef.current.setAttribute(
        "d",
        `M ${anchorX - 18} ${anchorY} Q ${ctrlX - 10} ${controlY.toFixed(1)} ${(clipX - 12).toFixed(1)} ${clipY.toFixed(1)}`,
      );
    }
    if (strapRightRef.current) {
      strapRightRef.current.setAttribute(
        "d",
        `M ${anchorX + 18} ${anchorY} Q ${ctrlX + 10} ${controlY.toFixed(1)} ${(clipX + 12).toFixed(1)} ${clipY.toFixed(1)}`,
      );
    }
    if (strapCenterRef.current) {
      strapCenterRef.current.setAttribute(
        "d",
        `M ${anchorX} ${anchorY} Q ${ctrlX.toFixed(1)} ${controlY.toFixed(1)} ${clipX.toFixed(1)} ${clipY.toFixed(1)}`,
      );
    }
  };

  useEffect(() => {
    const stiffness = 0.055;
    const damping = 0.88;

    const animate = () => {
      if (!isInViewRef.current && !isDraggingRef.current) {
        animFrameRef.current = null;
        return;
      }

      const t = performance.now() * 0.001;
      const ambientX = Math.sin(t * 1.3) * 14 + Math.sin(t * 0.65) * 4;
      const ambientRotate = Math.sin(t * 1.3 - 0.25) * 3.0 + Math.sin(t * 0.65) * 0.8;
      const ambientY = Math.abs(ambientX) * 0.08;

      if (!isDraggingRef.current) {
        const u = userOffsetRef.current;
        const v = userVelRef.current;

        if (
          Math.abs(u.x) > 0.05 ||
          Math.abs(u.y) > 0.05 ||
          Math.abs(v.vx) > 0.02 ||
          Math.abs(v.vy) > 0.02
        ) {
          const ax = -stiffness * u.x;
          const ay = -stiffness * u.y;
          const aRot = -stiffness * u.rotate;

          v.vx = (v.vx + ax) * damping;
          v.vy = (v.vy + ay) * damping;
          v.vRotate = (v.vRotate + aRot) * damping;

          u.x += v.vx;
          u.y += v.vy;
          u.rotate += v.vRotate;
        } else {
          u.x = 0;
          u.y = 0;
          u.rotate = 0;
          v.vx = 0;
          v.vy = 0;
          v.vRotate = 0;
        }
      }

      applyBadgeTransform(
        ambientX + userOffsetRef.current.x,
        ambientY + userOffsetRef.current.y,
        ambientRotate + userOffsetRef.current.rotate,
      );

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animateFnRef.current = animate;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          if (animFrameRef.current === null) {
            animFrameRef.current = requestAnimationFrame(animate);
          }
        }
      },
      { root: null, rootMargin: "200px 0px", threshold: 0.01 },
    );

    const node = sectionRef.current;
    if (node) observer.observe(node);

    const photoInterval = setInterval(() => {
      if (isInViewRef.current) {
        setPhotoIndex((prev) => (prev + 1) % STORY_PHOTOS.length);
      }
    }, 3500);

    return () => {
      if (node) observer.unobserve(node);
      observer.disconnect();
      clearInterval(photoInterval);
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    };
  }, []);

  // Scroll Tracking for Experience Timeline Beam & Active Dot
  useEffect(() => {
    let rafId: number | null = null;

    const updateTimeline = () => {
      rafId = null;
      const wrapper = timelineWrapperRef.current;
      const staticLine = staticLineRef.current;
      const progLine = progressLineRef.current;
      const pointer = pointerRef.current;
      if (!wrapper || !progLine || !pointer) return;

      const firstItem = itemRefs.current[0];
      const lastItem = itemRefs.current[itemRefs.current.length - 1];
      if (!firstItem || !lastItem) return;

      const getNodeCenterY = (itemEl: HTMLDivElement): number => {
        const nodeContainer = itemEl.querySelector(
          ".timeline-node-container",
        ) as HTMLElement | null;
        if (nodeContainer) {
          return (
            itemEl.offsetTop +
            nodeContainer.offsetTop +
            nodeContainer.offsetHeight / 2
          );
        }
        return itemEl.offsetTop + 34;
      };

      const startY = getNodeCenterY(firstItem);
      const endY = getNodeCenterY(lastItem);

      if (staticLine) {
        staticLine.style.top = `${startY}px`;
        staticLine.style.height = `${Math.max(0, endY - startY)}px`;
        staticLine.style.bottom = "auto";
      }

      const windowH = window.innerHeight;
      const triggerY = windowH * 0.52;

      const firstNodeOffset = getNodeCenterY(firstItem) - firstItem.offsetTop;
      const lastNodeOffset = getNodeCenterY(lastItem) - lastItem.offsetTop;

      const firstNodeViewportY = firstItem.getBoundingClientRect().top + firstNodeOffset;
      const lastNodeViewportY = lastItem.getBoundingClientRect().top + lastNodeOffset;
      const totalScrollRange = lastNodeViewportY - firstNodeViewportY;

      let progress = 0;
      if (totalScrollRange > 0) {
        const rawProgress = (triggerY - firstNodeViewportY) / totalScrollRange;
        progress = Math.max(0, Math.min(1, rawProgress));
      }

      const targetPointerY = startY + progress * (endY - startY);

      progLine.style.top = `${startY}px`;
      progLine.style.height = `${Math.max(0, targetPointerY - startY)}px`;
      pointer.style.top = `${targetPointerY}px`;

      const TOUCH_THRESHOLD = 8;
      let touchedIdx = 0;

      for (let i = itemRefs.current.length - 1; i >= 0; i--) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const nodeY = getNodeCenterY(el);
        if (targetPointerY >= nodeY - TOUCH_THRESHOLD) {
          touchedIdx = i;
          break;
        }
      }

      if (touchedIdx !== activeExpIndexRef.current) {
        activeExpIndexRef.current = touchedIdx;
        setActiveExpIndex(touchedIdx);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateTimeline);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    const lenis = (window as unknown as { __lenis?: { on: (e: string, cb: () => void) => void; off?: (e: string, cb: () => void) => void } }).__lenis;
    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", handleScroll);
    }

    let resizeObserver: ResizeObserver | null = null;
    const wrapper = timelineWrapperRef.current;
    if (typeof ResizeObserver !== "undefined" && wrapper) {
      resizeObserver = new ResizeObserver(() => {
        handleScroll();
      });
      resizeObserver.observe(wrapper);
    }

    updateTimeline();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", handleScroll);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const scrollToItem = (index: number) => {
    const el = itemRefs.current[index];
    if (el) {
      const nodeContainer = el.querySelector(
        ".timeline-node-container",
      ) as HTMLElement | null;
      const nodeCenterOffset = nodeContainer
        ? nodeContainer.offsetTop + nodeContainer.offsetHeight / 2
        : 34;
      const rect = el.getBoundingClientRect();
      const targetY =
        window.scrollY + rect.top + nodeCenterOffset - window.innerHeight * 0.52;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: { duration?: number }) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 0.9 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  const updateDragPosition = (clientX: number, clientY: number) => {
    const rawX = clientX - dragStartRef.current.startX;
    const rawY = clientY - dragStartRef.current.startY;
    const maxX = typeof window !== "undefined" && window.innerWidth <= 768 ? 110 : 180;
    const targetX = Math.max(-maxX, Math.min(maxX, rawX));
    const targetY = Math.max(-75, Math.min(140, rawY));

    if (Math.hypot(targetX - posRef.current.x, targetY - posRef.current.y) > 4) {
      hasDraggedRef.current = true;
    }

    const now = performance.now();
    const dt = Math.max(8, now - lastSampleRef.current.time);
    if (dt < 120) {
      const instVx = ((targetX - lastSampleRef.current.x) / dt) * 16;
      const instVy = ((targetY - lastSampleRef.current.y) / dt) * 16;
      dragVelRef.current = {
        vx: dragVelRef.current.vx * 0.45 + instVx * 0.55,
        vy: dragVelRef.current.vy * 0.45 + instVy * 0.55,
      };
    }
    lastSampleRef.current = { x: targetX, y: targetY, time: now };

    const t = now * 0.001;
    const ambientX = Math.sin(t * 1.3) * 14 + Math.sin(t * 0.65) * 4;
    const ambientY = Math.abs(ambientX) * 0.08;
    const ambientRotate = Math.sin(t * 1.3 - 0.25) * 3.0 + Math.sin(t * 0.65) * 0.8;

    const targetRotate = Math.max(-22, Math.min(22, targetX * 0.1));

    userOffsetRef.current = {
      x: targetX - ambientX,
      y: targetY - ambientY,
      rotate: targetRotate - ambientRotate,
    };

    if (animFrameRef.current === null && animateFnRef.current) {
      animFrameRef.current = requestAnimationFrame(animateFnRef.current);
    }
  };

  const endBadgeDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    activePointerIdRef.current = null;
    setIsDragging(false);

    userVelRef.current = {
      vx: Math.max(-18, Math.min(18, dragVelRef.current.vx * 0.65)),
      vy: Math.max(-18, Math.min(18, dragVelRef.current.vy * 0.65)),
      vRotate: Math.max(-3.5, Math.min(3.5, dragVelRef.current.vx * 0.08)),
    };
    dragVelRef.current = { vx: 0, vy: 0 };
  };

  useEffect(() => {
    const el = badgeUnitRef.current;
    if (!el) return;

    const handleNativeTouchStart = (e: TouchEvent) => {
      e.stopPropagation();
    };

    const handleNativeTouchMove = (e: TouchEvent) => {
      if (isDraggingRef.current && e.cancelable) {
        e.preventDefault();
      }
      e.stopPropagation();
    };

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) {
        return;
      }
      updateDragPosition(e.clientX, e.clientY);
    };

    const handleWindowPointerUp = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) {
        return;
      }
      endBadgeDrag();
    };

    el.addEventListener("touchstart", handleNativeTouchStart, { passive: true });
    el.addEventListener("touchmove", handleNativeTouchMove, { passive: false });
    window.addEventListener("pointermove", handleWindowPointerMove, { passive: true });
    window.addEventListener("pointerup", handleWindowPointerUp, { passive: true });
    window.addEventListener("pointercancel", handleWindowPointerUp, { passive: true });

    return () => {
      el.removeEventListener("touchstart", handleNativeTouchStart);
      el.removeEventListener("touchmove", handleNativeTouchMove);
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerup", handleWindowPointerUp);
      window.removeEventListener("pointercancel", handleWindowPointerUp);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.stopPropagation();
    if (e.pointerType === "mouse") {
      e.preventDefault();
    }
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture is unsupported on some mobile browsers
    }
    activePointerIdRef.current = e.pointerId;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    setIsDragging(true);
    dragVelRef.current = { vx: 0, vy: 0 };
    lastSampleRef.current = {
      x: posRef.current.x,
      y: posRef.current.y,
      time: performance.now(),
    };
    dragStartRef.current = {
      startX: e.clientX - posRef.current.x,
      startY: e.clientY - posRef.current.y,
    };
    if (animFrameRef.current === null && animateFnRef.current) {
      animFrameRef.current = requestAnimationFrame(animateFnRef.current);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      if ((e.currentTarget as HTMLElement).hasPointerCapture?.(e.pointerId)) {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
    endBadgeDrag();
  };

  const handleBadgeClick = () => {
    if (hasDraggedRef.current) {
      return;
    }
    setPhotoIndex((prev) => (prev + 1) % STORY_PHOTOS.length);
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={`experience-container ${isDragging ? "is-card-dragging" : ""}`}
    >
      <div className="experience-content-wrapper">
        <div className="story-experience-combo-block">
          {/* Left Side: Timeline */}
          <div className="experience-timeline-col">
            <div className="story-experience-header">
              <span className="story-experience-kicker">CAREER TIMELINE</span>
              <h3 className="story-experience-title">Experience</h3>
            </div>

            <div ref={timelineWrapperRef} className="story-timeline-wrapper">
              {/* Background Static Track */}
              <div
                ref={staticLineRef}
                className="story-timeline-line"
                aria-hidden="true"
              />

              {/* Glowing Active Track Beam that follows scroll */}
              <div
                ref={progressLineRef}
                className="story-timeline-progress-line"
                aria-hidden="true"
              />

              {/* Glowing Active Traveling Pointer */}
              <div
                ref={pointerRef}
                className="story-timeline-pointer"
                aria-hidden="true"
              >
                <div className="pointer-halo" />
                <div className="pointer-core-dot" />
              </div>

              {EXPERIENCES.map((exp, index) => {
                const isFocused = activeExpIndex === index;
                const isPassed = activeExpIndex >= index;

                return (
                  <div
                    key={exp.id}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className={`story-timeline-item ${
                      isFocused ? "is-focused" : ""
                    } ${isPassed ? "is-passed" : ""}`}
                    onClick={() => scrollToItem(index)}
                    data-cursor-text="VIEW"
                  >
                    <div className="timeline-node-container">
                      <div
                        className={`timeline-node ${
                          exp.isCurrent ? "is-current" : ""
                        } ${isFocused ? "is-node-focused" : ""}`}
                      >
                        {exp.isCurrent && isFocused && <div className="timeline-node-pulse" />}
                        <div className="timeline-node-inner" />
                      </div>
                    </div>

                    <div className="timeline-card-content">
                      <div className="timeline-card-header">
                        <div className="timeline-brand-group">
                          {exp.logo && (
                            <div
                              className={`timeline-logo-badge ${
                                exp.logoTheme === "light" ? "is-light-bg" : ""
                              }`}
                            >
                              <img
                                src={exp.logo}
                                alt={`${exp.company} Logo`}
                                className="timeline-logo-img"
                                loading="eager"
                                decoding="async"
                              />
                            </div>
                          )}
                          <div className="timeline-title-meta">
                            <h4 className="timeline-role-name">{exp.role}</h4>
                            <div className="timeline-company-subline">
                              <span className="timeline-company-name">
                                {exp.company}
                              </span>
                              {exp.employmentType && (
                                <>
                                  <span className="timeline-meta-dot" aria-hidden="true">
                                    •
                                  </span>
                                  <span className="timeline-meta-tag">
                                    {exp.employmentType}
                                  </span>
                                </>
                              )}
                              {exp.location && (
                                <>
                                  <span className="timeline-meta-dot" aria-hidden="true">
                                    •
                                  </span>
                                  <span className="timeline-meta-location">
                                    {exp.location}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <span
                          className={`timeline-period-badge ${
                            exp.isCurrent ? "current" : ""
                          }`}
                        >
                          {exp.isCurrent && <span className="live-dot" />}
                          {exp.period}
                        </span>
                      </div>

                      <p className="timeline-role-desc">{exp.desc}</p>

                      <div className="timeline-skill-chips">
                        {exp.skills.map((skill) => (
                          <span key={skill} className="skill-chip">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: The Hanging ID Card */}
          <div className={`experience-id-card-col ${isDragging ? "is-card-dragging" : ""}`}>
            <div
              ref={containerRef}
              className={`id-card-assembly ${isDragging ? "is-card-dragging" : ""}`}
              onContextMenu={(e) => e.preventDefault()}
            >
              {/* Dynamic SVG Elastic Lanyard Strap */}
              <svg className="id-lanyard-svg" viewBox="0 0 320 600">
                {/* Left Strap Band */}
                <path
                  ref={strapLeftRef}
                  d="M 142 0 Q 150 40 148 80"
                  fill="none"
                  stroke="#1c1c1c"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                {/* Right Strap Band (Two-tone Accent) */}
                <path
                  ref={strapRightRef}
                  d="M 178 0 Q 170 40 172 80"
                  fill="none"
                  stroke="#3a3a3a"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                {/* Center Seam Stripe */}
                <path
                  ref={strapCenterRef}
                  d="M 160 0 Q 160 40 160 80"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="3"
                />
              </svg>

              {/* Fixed Wall/Ceiling Mounting Anchor */}
              <div className="lanyard-fixed-anchor">
                <div className="anchor-metal-pin"></div>
              </div>

              {/* Physical Swinging Badge Unit */}
              <div
                ref={badgeUnitRef}
                className={`id-badge-unit ${isDragging ? "is-dragging" : ""}`}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onClick={handleBadgeClick}
                data-cursor-text="DRAG"
                data-lenis-prevent
              >
                {/* Silver Metal Clip Clasp */}
                <div className="badge-metal-clasp">
                  <div className="clasp-metal-ring"></div>
                  <div className="clasp-spring-buckle"></div>
                </div>

                {/* Sleek Black Molded Outer Badge Casing */}
                <div className="badge-outer-frame">
                  {/* Top Casing Hole Slot */}
                  <div className="badge-slot-punch">
                    <div className="slot-inner-hole"></div>
                  </div>

                  {/* Inner Dark ID Card Surface */}
                  <div className="badge-inner-card">
                    {/* Diagonal Geometric Stripes Background Overlay */}
                    <div className="card-diagonal-stripes"></div>

                    {/* Full Photo Frame */}
                    <div className="id-full-photo-frame">
                      {STORY_PHOTOS.map((photo, index) => {
                        const positionClass =
                          index === photoIndex ? "active" : "hidden";

                        return (
                          <img
                            key={index}
                            src={photo}
                            alt="Sam Jerish"
                            className={`id-card-full-img ${positionClass}`}
                            loading="eager"
                            decoding="async"
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                          />
                        );
                      })}
                      <div className="id-photo-specular-glare"></div>
                    </div>

                    {/* Below Photo: Name and Small Full Stack Developer Text */}
                    <div className="id-identity-bottom">
                      <h3 className="id-person-name">SAM JERISH D</h3>
                      <p className="id-person-subtitle">FULL STACK DEVELOPER</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Touch & Drag Hint */}
            <div className="id-card-mobile-hint" aria-hidden="true">
              <span>✦ DRAG TO SWING ✦</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
