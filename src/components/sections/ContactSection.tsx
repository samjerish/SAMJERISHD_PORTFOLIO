import React, { useState, useEffect } from "react";
import "./ContactSection.css";
import { Mail } from "lucide-react";
import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import githubBannerImg from "../../assets/github_banner.png";
import { Hyperspeed } from "../ui/Hyperspeed";
import { HalftoneReveal } from "../ui/HalftoneReveal";
import { BackToTopSling } from "../ui/BackToTopSling";

interface ContactSectionProps {
  onNavigate?: (
    page: "home" | "media" | "about" | "projects" | "contact" | "resume",
  ) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );
  const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== "undefined"
      ? document.body.classList.contains("light-mode")
      : false,
  );
  const words = ["build", "create", "make"];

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
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => {
      clearInterval(wordInterval);
    };
  }, [words.length]);

  return (
    <section
      id="contact"
      className="dark-contact-section"
    >
      <div className="contact-hyperspeed-layer" aria-hidden="true">
        {!isMobile && (
          <Hyperspeed
            curve="winding"
            curvature={1}
            speed={1}
            boost={3}
            fov={90}
            boostFov={130}
            lanes={3}
            roadWidth={10}
            medianWidth={2}
            density={40}
            trailLength={1}
            lightSize={1}
            poles={20}
            dust={100}
            glow={0.6}
            reflections={0.5}
            roadOpacity={0.1}
            steer={0.35}
            tailColors={["#d856bf", "#6750a2", "#c247ac"]}
            headColors={["#03b3c3", "#0e5ea5", "#324555"]}
            poleColors={["#03b3c3"]}
            theme={isLightMode ? "light" : "dark"}
            interactive
          />
        )}
      </div>

      <div className="dark-contact-content">
        <div className="contact-main-grid">
          {/* Left Column: Header & Actions */}
          <div className="contact-hero-header">
            <span className="contact-section-kicker">GET IN TOUCH</span>
            <h1>
              Let's{" "}
              <span key={wordIndex} className="handwriting-pink word-animate">
                {words[wordIndex]}
              </span>
              <br />
              <span className="contact-heading-together">
                something great together.
              </span>
            </h1>

            {/* Contact Action Bar: Email + LinkedIn + Instagram + GitHub */}
            <div className="contact-actions-wrap">
              <a
                href="mailto:samjerishd@gmail.com"
                className="contact-hero-email-btn"
                data-cursor-text="EMAIL"
              >
                <Mail size={16} strokeWidth={2} />
                <span>samjerishd@gmail.com</span>
                <span className="contact-arrow-icon">↗</span>
              </a>

              <div className="contact-social-links">
                <a
                  href="https://linkedin.com/in/samjerishd"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-btn"
                  data-cursor-text="LINKEDIN"
                >
                  <FiLinkedin size={15} />
                  <span>LinkedIn</span>
                  <span className="contact-arrow-icon">↗</span>
                </a>

                <a
                  href="https://instagram.com/samjerishd"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-btn"
                  data-cursor-text="INSTA"
                >
                  <FiInstagram size={15} />
                  <span>Instagram</span>
                  <span className="contact-arrow-icon">↗</span>
                </a>

                <a
                  href="https://github.com/samjerish"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-btn"
                  data-cursor-text="GITHUB"
                >
                  <FiGithub size={15} />
                  <span>GitHub</span>
                  <span className="contact-arrow-icon">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Corner Photo (Background removed, no borders, bottom fade) */}
          <div className="contact-photo-container">
            <a
              href="https://github.com/samjerish"
              target="_blank"
              rel="noreferrer"
              className="contact-photo-wrapper"
              data-cursor-text="GITHUB"
              aria-label="Sam Jerish D"
            >
              {isMobile ? (
                <img
                  src={githubBannerImg}
                  alt="Sam Jerish D"
                  className="contact-corner-photo"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              ) : (
                <HalftoneReveal
                  src={githubBannerImg}
                  fit="contain"
                  mode="mono"
                  shape="dot"
                  cellSize={6}
                  angle={45}
                  inkColor={isLightMode ? "#120f17" : "#f4f1ea"}
                  paperColor={isLightMode ? "#f5f5f7" : "#000000"}
                  revealRadius={160}
                  className="contact-corner-halftone"
                />
              )}
            </a>
          </div>
        </div>
      </div>

      {/* Move to Top Sling Control */}
      <BackToTopSling className="contact-back-to-top" />

      {/* Bottom Watermark in one line */}
      <div className="contact-bottom-watermark">
        <span>© 2026 Sam Jerish D</span>
        <span className="watermark-dot">•</span>
        <span>All rights reserved</span>
      </div>
    </section>
  );
};
