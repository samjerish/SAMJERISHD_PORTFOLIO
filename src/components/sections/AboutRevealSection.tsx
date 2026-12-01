import React, { useEffect, useState } from "react";
import aboutPortrait from "../../assets/about_portrait.jpg";
import { ScrollReveal } from "../ui/ScrollReveal";
import { GenieScrollSection } from "../ui/GenieScrollSection";
import "./AboutRevealSection.css";

export const AboutRevealSection: React.FC = () => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section
      id="about"
      className="about-reveal-section"
      aria-label="About Sam Jerish D"
    >
      <GenieScrollSection>
        <div className="about-reveal-inner">
          {/* Left Portrait Frame matching Portfolio Obsidian Glass Aesthetic */}
          <div className="about-photo-col">
            <div className="about-photo-frame">
              <div className="about-photo-inner">
                <img
                  src={aboutPortrait}
                  alt="Sam Jerish D wearing headphones"
                  className="about-photo-img"
                  loading="lazy"
                  draggable={false}
                />
              </div>
              <div className="about-photo-rim" aria-hidden="true" />
            </div>
          </div>

          {/* Right Side: Beyond Code, Through Creativity Copy */}
          <div className="about-copy-col">
            <div className="about-reveal-title-row">
              <ScrollReveal
                highlightColor={null}
                mode={isMobile ? "enter" : "scrub"}
                splitBy="words"
                effect="fade"
                stagger={isMobile ? 0.025 : 0.04}
                duration={0.6}
                smoothing={0}
                baseOpacity={isMobile ? 0.35 : 0.12}
                baseRotation={isMobile ? 0 : 2}
                baseOffset={0}
                enableBlur={!isMobile}
                blurStrength={3}
                wordAnimationEnd="bottom 86%"
                rotationEnd="bottom 86%"
                containerClassName="about-reveal-heading"
                textClassName="about-reveal-title"
              >
                Beyond Code,
              </ScrollReveal>
              <ScrollReveal
                highlightColor={null}
                mode={isMobile ? "enter" : "scrub"}
                splitBy="words"
                effect="fade"
                stagger={isMobile ? 0.025 : 0.04}
                duration={0.6}
                smoothing={0}
                baseOpacity={isMobile ? 0.35 : 0.12}
                baseRotation={isMobile ? 0 : 2}
                baseOffset={0}
                enableBlur={!isMobile}
                blurStrength={3}
                wordAnimationEnd="bottom 86%"
                rotationEnd="bottom 86%"
                containerClassName="about-reveal-heading"
                textClassName="about-reveal-title about-reveal-title-grey"
              >
                Through Creativity.
              </ScrollReveal>
            </div>

            <ScrollReveal
              highlightColor={null}
              mode={isMobile ? "enter" : "scrub"}
              splitBy="words"
              effect="fade"
              stagger={isMobile ? 0.015 : 0.03}
              duration={0.65}
              smoothing={0}
              baseOpacity={isMobile ? 0.35 : 0.12}
              baseRotation={isMobile ? 0 : 1}
              baseOffset={0}
              enableBlur={!isMobile}
              blurStrength={3}
              wordAnimationEnd="bottom 84%"
              rotationEnd="bottom 84%"
              containerClassName="about-reveal-para"
              textClassName="about-reveal-copy"
            >
              I'm a Developer, Photographer, and Video Editor passionate about combining creativity and technology to solve real-world problems. I build modern, interactive websites and explore the possibilities of Artificial Intelligence to turn ideas into meaningful solutions.
            </ScrollReveal>

            <ScrollReveal
              highlightColor={null}
              mode={isMobile ? "enter" : "scrub"}
              splitBy="words"
              effect="fade"
              stagger={isMobile ? 0.015 : 0.03}
              duration={0.65}
              smoothing={0}
              baseOpacity={isMobile ? 0.35 : 0.12}
              baseRotation={isMobile ? 0 : 1}
              baseOffset={0}
              enableBlur={!isMobile}
              blurStrength={3}
              wordAnimationEnd="bottom 82%"
              rotationEnd="bottom 82%"
              containerClassName="about-reveal-para"
              textClassName="about-reveal-copy"
            >
              From writing code and experimenting with AI to capturing moments through my camera and crafting stories through video, I enjoy exploring different ways to create, innovate, and bring ideas to life.
            </ScrollReveal>

            <ScrollReveal
              highlightColor={null}
              mode={isMobile ? "enter" : "scrub"}
              splitBy="words"
              effect="fade"
              stagger={isMobile ? 0.015 : 0.03}
              duration={0.65}
              smoothing={0}
              baseOpacity={isMobile ? 0.35 : 0.15}
              baseRotation={isMobile ? 0 : 1}
              baseOffset={0}
              enableBlur={!isMobile}
              blurStrength={3}
              wordAnimationEnd="bottom 80%"
              rotationEnd="bottom 80%"
              containerClassName="about-reveal-para"
              textClassName="about-reveal-closing"
            >
              I don't just build things. I create experiences, capture perspectives, and turn imagination into reality.
            </ScrollReveal>
          </div>
        </div>
      </GenieScrollSection>
    </section>
  );
};
