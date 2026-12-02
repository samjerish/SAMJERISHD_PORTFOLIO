import React, { useState, useEffect, useRef } from "react";
import "./ProjectsSection.css";
import samDeskLaptop from "../../assets/sam_desk_laptop.png";
import { projects, type Project } from "../../data/projects";
import {
  CardSwap,
  Card,
  type CardSwapHandle,
} from "../ui/CardSwap";
import { ProjectModal } from "../ui/ProjectModal";
import { GenieScrollSection } from "../ui/GenieScrollSection";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  FolderGit2,
} from "lucide-react";
import { FiGithub } from "react-icons/fi";

export const ProjectsSection: React.FC<{
  onNavigate?: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}> = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );
  const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== "undefined"
      ? document.body.classList.contains("light-mode")
      : false,
  );
  const [modalState, setModalState] = useState<{
    project: Project | null;
    originElement: HTMLElement | null;
  }>({ project: null, originElement: null });

  const scrollContainerRef = useRef<HTMLElement>(null);
  const swapRef = useRef<CardSwapHandle>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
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

  useEffect(() => {
    document.body.removeAttribute("data-project-hover");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (scrollContainerRef.current)
            observer.unobserve(scrollContainerRef.current);
        }
      },
      { root: null, rootMargin: "0px", threshold: 0.1 },
    );

    const node = scrollContainerRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
      document.body.removeAttribute("data-project-hover");
    };
  }, []);

  const activeProject = projects[activeIndex] ?? projects[0];

  const handleCardClick = (index: number, element?: HTMLElement) => {
    if (index === activeIndex) {
      setModalState({
        project: projects[index],
        originElement: element ?? null,
      });
    }
  };

  return (
    <section
      ref={scrollContainerRef}
      className={`portfolio-container ${isVisible ? "is-visible" : ""}`}
      id="projects"
    >
      <GenieScrollSection>
        <div className="portfolio-content-wrapper">
          <div className="portfolio-header-static">
            <h1 className="portfolio-headline">FEATURED WORK</h1>
            <p className="portfolio-subtext">
              A curated showcase of flagship products, intelligent systems, and interactive experiences.
            </p>
          </div>

          {/* Two-Column Split: Enlarged Left CardSwap Deck + Right Laptop Portrait */}
          <div className="projects-showcase-split">
            <div className="projects-swap-col">
              <div className="projects-swap-stage-box">
                <CardSwap
                  ref={swapRef}
                  width={isMobile ? 336 : 620}
                  height={isMobile ? 252 : 425}
                  cardDistance={isMobile ? 14 : 38}
                  verticalDistance={isMobile ? 16 : 40}
                  depth={isMobile ? 40 : 68}
                  skewAmount={isMobile ? 2 : 4}
                  visibleCards={isMobile ? 3 : 4}
                  delay={4400}
                  autoplay={!modalState.project}
                  pauseOnHover={!isMobile}
                  draggable
                  speed={1}
                  bounce={0.35}
                  parallax={isMobile ? 0 : 0.4}
                  hoverSpread={isMobile ? 0 : 0.1}
                  dim={0.5}
                  cardRadius={isMobile ? 16 : 22}
                  theme={isLightMode ? "light" : "dark"}
                  onChange={setActiveIndex}
                  onCardClick={handleCardClick}
                >
                  {projects.map((project, idx) => (
                    <Card key={project.id} customClass="project-swap-card">
                      <div className="project-swap-inner">
                        <div className="project-swap-head">
                          <div className="project-swap-brand">
                            <span className="project-swap-num">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="project-swap-icon" aria-hidden="true">
                              <FolderGit2 size={13} />
                            </span>
                            <span className="project-swap-title">
                              {project.brandName || project.name}
                            </span>
                          </div>
                          <span className="project-swap-meta">
                            {project.tag || project.date}
                          </span>
                        </div>

                        <div className="project-swap-media">
                          <img
                            src={project.image}
                            alt={project.brandName || project.name}
                            draggable={false}
                          />
                        </div>
                      </div>
                    </Card>
                  ))}
                </CardSwap>
              </div>

              {/* Active Project Info + Controls Bar */}
              {activeProject && (
                <div className="projects-active-bar">
                  <div className="projects-active-text">
                    <div className="projects-active-kicker-row">
                      <span className="projects-active-counter">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(projects.length).padStart(2, "0")}
                      </span>
                      {activeProject.date && (
                        <span className="projects-active-year">
                          {activeProject.date}
                        </span>
                      )}
                      {activeProject.tag && (
                        <span className="projects-active-tag">
                          {activeProject.tag}
                        </span>
                      )}
                    </div>
                    <h2 className="projects-active-title">
                      {activeProject.brandName || activeProject.name}
                    </h2>
                    <p className="projects-active-desc">
                      {activeProject.headline || activeProject.description}
                    </p>
                  </div>

                  <div className="projects-active-controls">
                    <div className="projects-swap-arrows">
                      <button
                        type="button"
                        className="projects-arrow-btn"
                        onClick={() => swapRef.current?.prev()}
                        aria-label="Previous project"
                        data-cursor-text="PREV"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button
                        type="button"
                        className="projects-arrow-btn"
                        onClick={() => swapRef.current?.next()}
                        aria-label="Next project"
                        data-cursor-text="NEXT"
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>

                    <div className="projects-active-links">
                      <button
                        type="button"
                        className="projects-action-btn primary"
                        onClick={(e) =>
                          setModalState({
                            project: activeProject,
                            originElement: e.currentTarget,
                          })
                        }
                        data-cursor-text="VIEW"
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>

                      {activeProject.link && (
                        <a
                          href={activeProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="projects-action-btn"
                          data-cursor-text="DEMO"
                        >
                          <span>Live</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}

                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="projects-action-btn"
                          data-cursor-text="CODE"
                        >
                          <FiGithub size={14} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Large Desk & Laptop Portrait (desktop/tablet only) */}
            {!isMobile && (
              <div className="projects-laptop-col">
                <div className="projects-laptop-frame">
                  <img
                    src={samDeskLaptop}
                    alt="Sam Jerish D working at desk with laptop"
                    className="projects-laptop-photo"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </GenieScrollSection>

      <ProjectModal
        project={modalState.project}
        isOpen={Boolean(modalState.project)}
        originElement={modalState.originElement}
        onClose={() =>
          setModalState({ project: null, originElement: null })
        }
      />
    </section>
  );
};
