import React, { useState, useEffect, useMemo } from "react";
import "./ProjectsSection.css";
import { projects, type Project } from "../../data/projects";
import { ScrollStack, ScrollStackItem } from "../ui/ScrollStack";
import { GlareHover } from "../ui/GlareHover";
import { ProjectModal } from "../ui/ProjectModal";
import { ArrowUpRight, Play } from "lucide-react";

const HOME_HIDDEN_IDS = new Set([4, 5]); // Keep EcoTracker & Autonomous Vision Rover only in All Projects

export const ProjectsSection: React.FC<{
  onNavigate?: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}> = ({ onNavigate }) => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );
  const [modalState, setModalState] = useState<{
    project: Project | null;
    originElement: HTMLElement | null;
  }>({ project: null, originElement: null });

  const featuredProjects = useMemo(
    () => projects.filter((p) => !HOME_HIDDEN_IDS.has(p.id)),
    [],
  );

  useEffect(() => {
    document.body.removeAttribute("data-project-hover");
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      document.body.removeAttribute("data-project-hover");
    };
  }, []);

  return (
    <section className="portfolio-container" id="projects">
      <div className="portfolio-content-wrapper">
        <div className="portfolio-header-static">
          <h1 className="portfolio-headline">FEATURED WORK</h1>
          <p className="portfolio-subtext">
            A curated showcase of flagship products, intelligent systems, and interactive experiences.
          </p>
        </div>

        {/* ScrollStack Showcasing Featured Home Projects in Netflix-Style Full-Picture Cards */}
        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          stackPosition={isMobile ? "10%" : "13%"}
          itemDistance={isMobile ? 56 : 84}
          itemStackDistance={isMobile ? 16 : 24}
          itemScale={0.045}
          baseScale={0.85}
          dimAmount={0.24}
          holdDistance={0}
          className="projects-scroll-stack"
        >
          {featuredProjects.map((project) => (
            <ScrollStackItem
              key={project.id}
              itemClassName="netflix-project-card"
            >
              <GlareHover
                width="100%"
                height="100%"
                borderRadius="inherit"
                borderColor="transparent"
                mode="hover"
                variant="streak"
                glareColor="#ffffff"
                glareOpacity={0.42}
                glareSize={30}
                softness={0.6}
                glareAngle={-45}
                blendMode="screen"
                rimGlint={true}
                transitionDuration={650}
                className="netflix-card-glare"
              >
                <div
                  className="netflix-card-surface"
                  onClick={(e) =>
                    setModalState({
                      project,
                      originElement: e.currentTarget,
                    })
                  }
                  data-cursor-text="VIEW"
                >
                  <img
                    src={project.image}
                    alt={project.brandName || project.name}
                    className="netflix-card-image"
                    loading="eager"
                    decoding="async"
                    draggable={false}
                  />
                  <div className="netflix-card-scrim" aria-hidden="true" />
                  <div className="netflix-card-left-overlay">
                    <h2 className="netflix-card-title">
                      {project.brandName || project.name}
                    </h2>
                    <button
                      type="button"
                      className="netflix-view-project-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalState({
                          project,
                          originElement: e.currentTarget,
                        });
                      }}
                      data-cursor-text="VIEW"
                    >
                      <Play size={14} fill="currentColor" aria-hidden="true" />
                      <span>View Project</span>
                    </button>
                  </div>
                </div>
              </GlareHover>
            </ScrollStackItem>
          ))}
        </ScrollStack>

        {/* Big Explore All Projects Button */}
        <div className="projects-explore-cta-wrap">
          <button
            type="button"
            className="projects-explore-all-btn"
            onClick={() => onNavigate?.("projects")}
            data-cursor-text="EXPLORE"
            aria-label="Explore all projects"
          >
            <span className="projects-explore-btn-label">
              Explore All Projects
            </span>
            <span className="projects-explore-btn-arrow" aria-hidden="true">
              <ArrowUpRight size={22} strokeWidth={2.2} />
            </span>
          </button>
        </div>
      </div>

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
