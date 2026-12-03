import React, { useEffect } from "react";
import "./ResumePage.css";
import {
  ArrowLeft,
  Binary,
  BrainCircuit,
  Download,
  Eye,
  Layers3,
  MessageSquareCode,
} from "lucide-react";
import { SiC, SiClaude, SiDavinciresolve } from "react-icons/si";
import { Footer } from "../layout/Footer";
import { TechText } from "../ui/TechText";
import dtsLogo from "../../assets/companies/dts-logo.png";
import swiftantLogo from "../../assets/companies/swiftant-logo.png";

interface ResumePageProps {
  onNavigate?: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}

interface TechSkillItem {
  name: string;
  url?: string;
  renderIcon?: () => React.ReactNode;
}

const CORE_EXPERTISE = [
  {
    name: "Computer Vision",
    tag: "Image Processing & Visual AI",
    icon: Eye,
  },
  {
    name: "Machine Learning",
    tag: "Supervised & Unsupervised Models",
    icon: BrainCircuit,
  },
  {
    name: "Deep Learning",
    tag: "Neural Architectures & Training",
    icon: Layers3,
  },
  {
    name: "Natural Language Processing",
    tag: "Text Understanding & LLM Workflows",
    icon: MessageSquareCode,
  },
  {
    name: "Data Structures & Algorithms",
    tag: "Problem Solving & Optimization",
    icon: Binary,
  },
];

const CanvaBadgeIcon: React.FC = () => (
  <svg
    viewBox="0 0 32 32"
    className="resume-skill-logo"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00C4CC" />
        <stop offset="55%" stopColor="#2D6BFF" />
        <stop offset="100%" stopColor="#7D2AE8" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="16" r="15" fill="url(#canvaGrad)" />
    <text
      x="16"
      y="20.2"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="11"
      fontWeight="700"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontStyle="italic"
    >
      Canva
    </text>
  </svg>
);

export const ResumePage: React.FC<ResumePageProps> = ({ onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  const techSkills: TechSkillItem[] = [
    {
      name: "Python",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    },
    {
      name: "Java",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
    },
    {
      name: "C Programming",
      renderIcon: () => (
        <SiC
          className="resume-skill-logo"
          style={{ color: "#5C8DBC" }}
          aria-hidden="true"
        />
      ),
    },
    {
      name: "HTML",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
    },
    {
      name: "CSS",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
    },
    {
      name: "React",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    },
    {
      name: "TypeScript",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    },
    {
      name: "SQL",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
    },
    {
      name: "Claude",
      renderIcon: () => (
        <SiClaude
          className="resume-skill-logo"
          style={{ color: "#D97757" }}
          aria-hidden="true"
        />
      ),
    },
    {
      name: "DaVinci Resolve",
      renderIcon: () => (
        <SiDavinciresolve
          className="resume-skill-logo"
          style={{ color: "#FF6B6B" }}
          aria-hidden="true"
        />
      ),
    },
    {
      name: "Canva",
      renderIcon: () => <CanvaBadgeIcon />,
    },
    {
      name: "Adobe Premiere Pro",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg",
    },
    {
      name: "Adobe After Effects",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/aftereffects/aftereffects-original.svg",
    },
    {
      name: "Blender",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg",
    },
  ];

  return (
    <div className="pro-resume-container fade-in-page">
      {/* ACTION BAR */}
      <div className="resume-action-bar">
        <button
          className="back-btn"
          onClick={() => onNavigate && onNavigate("home")}
          aria-label="Back to Home"
          data-cursor-text="BACK"
        >
          <ArrowLeft size={16} strokeWidth={2} />
          <span>Back to Home</span>
        </button>

        <a
          href="https://drive.google.com/file/d/1UDob2GDrfJLw3JD4dG5BLQTJCX5e28uz/view?usp=share_link"
          target="_blank"
          rel="noreferrer"
          className="resume-download-pill"
        >
          <Download size={16} strokeWidth={2} />
          <span>Download CV</span>
        </a>
      </div>

      {/* DOCUMENT WRAPPER */}
      <div className="resume-document">
        {/* HEADER */}
        <header className="resume-doc-header">
          <h1 className="resume-doc-name">SAM JERISH D</h1>
          <h2 className="resume-doc-title">FULL-STACK DEVELOPER</h2>
          <div className="resume-doc-contact">
            <a href="mailto:samjerishd@gmail.com">samjerishd@gmail.com</a>
            <span className="dot-divider">•</span>
            <a
              href="https://www.linkedin.com/in/samjerishd/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/samjerishd/
            </a>
          </div>
        </header>

        <hr className="resume-divider" />

        {/* ABOUT */}
        <section className="resume-doc-section">
          <h3 className="section-heading">ABOUT ME</h3>
          <p className="resume-doc-text">
            Computer Science student and developer with hands-on experience building web applications, databases, and automation tools. I work mainly with <strong>React</strong>, <strong>TypeScript</strong>, and <strong>Python</strong>, focusing on clean UI architecture, reliable data flow, and software that directly solves practical problems.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="resume-doc-section">
          <h3 className="section-heading">WORK EXPERIENCE</h3>

          <div className="resume-doc-item">
            <div className="item-header">
              <div className="item-header-brand">
                <div>
                  <h4 className="item-title">FULL STACK DEVELOPER | INDEPENDENT</h4>
                  <div className="item-meta-subtitle">Independent Projects</div>
                </div>
              </div>
              <span className="item-date">2024 – PRESENT</span>
            </div>
            <p className="resume-doc-text mb-2">
              Independent Full-Stack Developer, building responsive and
              user-friendly web applications based on project requirements.
              Focused on combining development, UI/UX, and modern technologies
              to create practical solutions.
            </p>
            <ul className="resume-doc-list">
              <li>
                Developed and managed web applications using frontend, backend,
                databases, and APIs.
              </li>
              <li>
                Independently handled project requirements, development, and
                delivery to create creative, scalable, and real-world solutions.
              </li>
            </ul>
          </div>

          <div className="resume-doc-item mt-4">
            <div className="item-header">
              <div className="item-header-brand">
                <div className="item-logo-frame is-light-bg">
                  <img
                    src={dtsLogo}
                    alt="Dynamic Tooling Systems Logo"
                    className="item-logo-img"
                  />
                </div>
                <div>
                  <h4 className="item-title">
                    WEB DEVELOPER | DYNAMIC TOOLING SYSTEMS - INDIA
                  </h4>
                  <div className="item-meta-subtitle">
                    Freelance · Hosur, Tamil Nadu, India
                  </div>
                </div>
              </div>
              <span className="item-date">MAY 2026 – PRESENT</span>
            </div>
            <p className="resume-doc-text mb-2">
              Developed and delivered responsive, user-friendly websites
              tailored to company requirements, transforming business needs into
              practical and functional web solutions.
            </p>
            <ul className="resume-doc-list">
              <li>
                Engineered and delivered responsive, user-friendly web solutions
                tailored to industrial requirements.
              </li>
              <li>
                Transformed business and operational needs into practical,
                high-performance digital solutions.
              </li>
            </ul>
          </div>

          <div className="resume-doc-item mt-4">
            <div className="item-header">
              <div className="item-header-brand">
                <div className="item-logo-frame is-light-bg">
                  <img
                    src={swiftantLogo}
                    alt="SwiftAnt Logo"
                    className="item-logo-img"
                  />
                </div>
                <div>
                  <h4 className="item-title">
                    PYTHON DEVELOPMENT INTERN | @SWIFTANT
                  </h4>
                  <div className="item-meta-subtitle">Internship</div>
                </div>
              </div>
              <span className="item-date">JUNE 2026</span>
            </div>
            <p className="resume-doc-text mb-2">
              Worked on Python-based application development, applying object
              oriented programming principles to build structured and
              maintainable solutions. Gained practical experience in debugging,
              problem-solving, and writing efficient code.
            </p>
            <ul className="resume-doc-list">
              <li>
                Developed Python applications using Object-Oriented Programming
                (OOP) principles.
              </li>
              <li>
                Strengthened debugging, problem-solving, and software
                development skills through hands-on projects.
              </li>
            </ul>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="resume-doc-section">
          <h3 className="section-heading">EDUCATION</h3>
          <div className="resume-doc-item">
            <div className="item-header">
              <h4 className="item-title">
                KARUNYA INSTITUTE OF TECHNOLOGY AND SCIENCES (DEEMED UNIVERSITY)
              </h4>
              <span className="item-date">2024 - 2028</span>
            </div>
            <p className="resume-doc-text">
              B.Tech in Computer Science and Engineering (Artificial
              Intelligence & Machine Learning)
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section className="resume-doc-section">
          <h3 className="section-heading">TECHNICAL SKILLS</h3>
          <div className="resume-skills-logo-grid">
            {techSkills.map((skill) => (
              <div key={skill.name} className="resume-skill-logo-item">
                {skill.renderIcon ? (
                  skill.renderIcon()
                ) : (
                  <img
                    src={skill.url}
                    alt={skill.name}
                    title={skill.name}
                    className="resume-skill-logo"
                    loading="eager"
                    decoding="async"
                  />
                )}
                <span className="resume-skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="resume-doc-section">
          <h3 className="section-heading">EXPERTISE</h3>
          <div className="resume-expertise-grid">
            {CORE_EXPERTISE.map((area) => {
              const Icon = area.icon;
              return (
                <div key={area.name} className="resume-expertise-card">
                  <div className="resume-expertise-icon-wrap" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </div>
                  <div className="resume-expertise-copy">
                    <h4 className="resume-expertise-title">{area.name}</h4>
                    <span className="resume-expertise-tag">{area.tag}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Interactive TechText Signature */}
      <div className="resume-techtext-section">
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

      <Footer />
    </div>
  );
};
