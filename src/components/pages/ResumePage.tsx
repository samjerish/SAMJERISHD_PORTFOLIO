import React, { useEffect } from "react";
import "./ResumePage.css";
import { ArrowLeft, Download } from "lucide-react";
import { Footer } from "../layout/Footer";
import { TechText } from "../ui/TechText";
import dtsLogo from "../../assets/companies/dts-logo.png";
import swiftantLogo from "../../assets/companies/swiftant-logo.png";

interface ResumePageProps {
  onNavigate?: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({ onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  const techSkills = [
    {
      name: "Python",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    },
    {
      name: "Java",
      url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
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
            {techSkills.map((skill, index) => (
              <div key={index} className="resume-skill-logo-item">
                <img
                  src={skill.url}
                  alt={skill.name}
                  title={skill.name}
                  className="resume-skill-logo"
                />
                <span className="resume-skill-name">{skill.name}</span>
              </div>
            ))}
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
