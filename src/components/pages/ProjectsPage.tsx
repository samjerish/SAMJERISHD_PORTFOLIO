import React, { useEffect, useMemo, useState } from "react";
import "./ProjectsPage.css";
import "../sections/ProjectsSection.css";
import { ArrowLeft, ArrowUpRight, Building2, Eye, Factory } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { projects, type Project } from "../../data/projects";
import { ChromaGrid, type ChromaItem } from "../ui/ChromaGrid";
import { GradientASCII } from "../ui/GradientASCII";
import { ProjectModal } from "../ui/ProjectModal";
import { TechText } from "../ui/TechText";
import { Footer } from "../layout/Footer";

const OTHER_ACCENTS = ["#a855f7", "#f59e0b", "#fb7185"];

export const ProjectsPage: React.FC<{
  onNavigate: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}> = ({ onNavigate }) => {
  const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== "undefined"
      ? document.body.classList.contains("light-mode")
      : false,
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );
  const [modalState, setModalState] = useState<{
    project: Project | null;
    originElement: HTMLElement | null;
  }>({ project: null, originElement: null });

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
    return () => clearTimeout(timer);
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

  const dtsProject = useMemo(
    () => projects.find((p) => p.id === 0) ?? projects[0],
    [],
  );

  const communityProject = useMemo(
    () => projects.find((p) => p.id === 2) ?? null,
    [],
  );

  const otherProjects = useMemo(
    () => projects.filter((p) => p.id !== dtsProject?.id && p.id !== communityProject?.id),
    [dtsProject, communityProject],
  );

  const otherChromaItems: ChromaItem[] = useMemo(
    () =>
      otherProjects.map((project, index) => ({
        image: project.image,
        title: project.brandName || project.name,
        subtitle: [project.tag, project.date].filter(Boolean).join(" · "),
        accent: OTHER_ACCENTS[index % OTHER_ACCENTS.length],
        url: project.link || project.githubUrl || undefined,
      })),
    [otherProjects],
  );

  return (
    <div className="projects-page-wrapper is-visible">
      <div className="projects-top-hero">
        <div className="projects-top-ascii-bg" aria-hidden="true">
          <GradientASCII
            colors={
              isLightMode
                ? ["#1e3fd8", "#18181b", "#38bdf8", "#0284c7"]
                : ["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"]
            }
            shape="horizon"
            characters=" =+xX0S8#@"
            cellSize={isMobile ? 14 : 18}
            density={0.8}
            lightMode={isLightMode}
            fontFamily='"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
          />
        </div>

        <nav className="projects-nav">
          <button
            className="back-btn"
            onClick={() => onNavigate("home")}
            aria-label="Back to Home"
            data-cursor-text="BACK"
          >
            <ArrowLeft size={16} strokeWidth={2} />
            <span>Back to Home</span>
          </button>
        </nav>

        <div className="projects-story-section">
          <div className="projects-story-text-container">
            <h1 className="projects-page-heading">My Featured Works</h1>
            <p className="story-line line-1">
              Things I've built to solve everyday problems, deliver real-world client work, and understand how systems scale.
            </p>
          </div>
        </div>
      </div>

      <div className="projects-page-content">

        {/* 1. First & Flagship Alone: Dynamic Tooling Systems (Freelance · Industry) */}
        {dtsProject && (
          <section
            className="projects-solo-spotlight"
            aria-label="Flagship Industry Freelance Project"
          >
            <article className="project-spotlight-card is-industry">
              <div className="project-spotlight-media">
                <img
                  src={dtsProject.image}
                  alt={dtsProject.brandName || dtsProject.name}
                  loading="eager"
                  draggable={false}
                />
                <span className="project-spotlight-year">{dtsProject.date || "2026"}</span>
              </div>

              <div className="project-spotlight-body">
                <div className="project-spotlight-badges">
                  <span className="project-role-badge is-industry">
                    <Factory size={13} />
                    <span>Freelance · Industry</span>
                  </span>
                  <span className="project-client-highlight">
                    Built for Dynamic Tooling Systems, Hosur
                  </span>
                </div>

                <h2 className="project-spotlight-title">
                  {dtsProject.brandName || dtsProject.name}
                </h2>

                <div className="project-spotlight-story">
                  <p>
                    My dad has always invested in my education and supported my journey in Artificial Intelligence and Machine Learning. As I'm also learning web development, I thought, why not put those skills to use and build something meaningful for him? That thought became the motivation behind developing this website.
                  </p>
                  <p>
                    Excited to share the development and launch of the official website for Dynamic Tooling Systems, Hosur — a project that is especially close to my heart.
                  </p>
                </div>

                {dtsProject.pills && dtsProject.pills.length > 0 && (
                  <div className="project-spotlight-pills">
                    {dtsProject.pills.map((pill) => (
                      <span key={pill} className="project-spotlight-pill">
                        {pill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-spotlight-actions">
                  {dtsProject.link && (
                    <a
                      href={dtsProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-spotlight-btn primary"
                      data-cursor-text="VISIT"
                    >
                      <span>Visit Official Website</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="project-spotlight-btn"
                    onClick={(e) =>
                      setModalState({
                        project: dtsProject,
                        originElement: e.currentTarget,
                      })
                    }
                    data-cursor-text="VIEW"
                  >
                    <Eye size={16} />
                    <span>View Case Study</span>
                  </button>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* 2. Separate Showcase: Community Maintenance Management System (Freelance · Organization) */}
        {communityProject && (
          <section
            className="projects-org-showcase"
            aria-label="Organization Freelance Project"
          >
            <article className="project-spotlight-card is-organization">
              <div className="project-spotlight-media">
                <img
                  src={communityProject.image}
                  alt={communityProject.brandName || communityProject.name}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
                <span className="project-spotlight-year">
                  {communityProject.date || "2025"}
                </span>
              </div>

              <div className="project-spotlight-body">
                <div className="project-spotlight-badges">
                  <span className="project-role-badge is-organization">
                    <Building2 size={13} />
                    <span>Freelance · Organization</span>
                  </span>
                  <span className="project-client-highlight">
                    Built for SSN NAGAR, Hosur
                  </span>
                </div>

                <h3 className="project-spotlight-title is-org-title">
                  {communityProject.brandName || communityProject.name}
                </h3>

                <div className="project-spotlight-story">
                  <p>
                    {communityProject.shortDesc || communityProject.description}
                  </p>
                </div>

                {communityProject.pills && communityProject.pills.length > 0 && (
                  <div className="project-spotlight-pills">
                    {communityProject.pills.map((pill) => (
                      <span key={pill} className="project-spotlight-pill">
                        {pill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-spotlight-actions">
                  <button
                    type="button"
                    className="project-spotlight-btn primary"
                    onClick={(e) =>
                      setModalState({
                        project: communityProject,
                        originElement: e.currentTarget,
                      })
                    }
                    data-cursor-text="VIEW"
                  >
                    <Eye size={16} />
                    <span>View Case Study</span>
                  </button>
                  {communityProject.githubUrl && (
                    <a
                      href={communityProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-spotlight-btn"
                      data-cursor-text="CODE"
                    >
                      <FiGithub size={16} />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </section>
        )}

        {/* 3. Other Projects in React Bits ChromaGrid Theme */}
        <section
          className="projects-other-showcase"
          aria-label="Other Projects"
        >
          <div className="projects-subblock-header">
            <span className="projects-subblock-kicker">MORE BUILDS</span>
            <h2 className="projects-subblock-title">Other Projects</h2>
          </div>

          <div className="projects-chroma-showcase">
            <ChromaGrid
              items={otherChromaItems}
              columns={3}
              minCardWidth={240}
              gap={16}
              radius={280}
              aspectRatio="16 / 10"
              cardRadius={22}
              frame
              theme={isLightMode ? "light" : "dark"}
              onItemClick={(_, index, element) => {
                const target = otherProjects[index];
                if (target) {
                  setModalState({ project: target, originElement: element });
                }
              }}
            />
          </div>
        </section>

        <div className="github-cta-section">
          <h2>Code on GitHub</h2>
          <p>
            Explore the repositories for these projects, setup instructions, and smaller technical experiments.
          </p>
          <a
            href="https://github.com/samjerish"
            target="_blank"
            rel="noopener noreferrer"
            className="github-link-btn"
          >
            Visit GitHub Profile
          </a>
        </div>

        <div className="projects-techtext-section">
          <TechText
            text="SAM JERISH D"
            fontFamily='"Plus Jakarta Sans", "Outfit", sans-serif'
            fontWeight={800}
            fontSize={150}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
          />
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

      <Footer />
    </div>
  );
};
