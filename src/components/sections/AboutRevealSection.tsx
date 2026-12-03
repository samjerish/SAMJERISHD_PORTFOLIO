import React, { useEffect, useRef, useState } from "react";
import aboutPortrait from "../../assets/about_portrait.jpg";
import { ScrollReveal } from "../ui/ScrollReveal";
import { GenieScrollSection } from "../ui/GenieScrollSection";
import { RefineFrame, type RefineFrameStatus } from "../ui/RefineFrame";
import "./AboutRevealSection.css";

const LOOP_STAGES: { status: RefineFrameStatus; duration: number }[] = [
  { status: "queued", duration: 900 },
  { status: "generating", duration: 1500 },
  { status: "refining", duration: 1500 },
  { status: "complete", duration: 2800 },
];

export const AboutRevealSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [stageIndex, setStageIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== "undefined"
      ? document.body.classList.contains("light-mode")
      : false,
  );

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
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return undefined;
    const current = LOOP_STAGES[stageIndex];
    const timer = window.setTimeout(() => {
      setStageIndex((prev) => (prev + 1) % LOOP_STAGES.length);
    }, current.duration);
    return () => window.clearTimeout(timer);
  }, [stageIndex, isInView]);

  const currentStatus = LOOP_STAGES[stageIndex].status;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-reveal-section"
      aria-label="About Sam Jerish D"
    >
      <GenieScrollSection>
        <div className="about-reveal-inner">
          {/* Left Portrait Frame with Looping RefineFrame Effect */}
          <div className="about-photo-col">
            <div className="about-photo-frame">
              <div className="about-photo-inner">
                <RefineFrame
                  status={currentStatus}
                  aspectRatio="3 / 2"
                  width={520}
                  radius={17}
                  background={isLightMode ? "#f1f1f4" : "#090a0d"}
                  color={isLightMode ? "#111111" : "#f5f5f5"}
                  stageDuration={420}
                  sweep
                  showStatus
                  hideAfter={1500}
                >
                  <img
                    src={aboutPortrait}
                    alt="Sam Jerish D wearing headphones"
                    className="about-photo-img"
                    draggable={false}
                  />
                </RefineFrame>
              </div>
              <div className="about-photo-rim" aria-hidden="true" />
            </div>
          </div>

          {/* Right Side: Beyond Code, Through Creativity Copy */}
          <div className="about-copy-col">
            <div className="about-reveal-title-row">
              <ScrollReveal
                highlightColor={null}
                mode="enter"
                splitBy="words"
                effect="fade"
                stagger={0.03}
                duration={0.45}
                baseOpacity={0.35}
                baseRotation={0}
                baseOffset={0}
                enableBlur={false}
                containerClassName="about-reveal-heading"
                textClassName="about-reveal-title"
              >
                Beyond Code,
              </ScrollReveal>
              <ScrollReveal
                highlightColor={null}
                mode="enter"
                splitBy="words"
                effect="fade"
                stagger={0.03}
                duration={0.45}
                baseOpacity={0.35}
                baseRotation={0}
                baseOffset={0}
                enableBlur={false}
                containerClassName="about-reveal-heading"
                textClassName="about-reveal-title about-reveal-title-grey"
              >
                Through Creativity.
              </ScrollReveal>
            </div>

            <ScrollReveal
              highlightColor={null}
              mode="enter"
              splitBy="words"
              effect="fade"
              stagger={0.012}
              duration={0.45}
              baseOpacity={0.3}
              baseRotation={0}
              baseOffset={0}
              enableBlur={false}
              containerClassName="about-reveal-para"
              textClassName="about-reveal-copy"
            >
              I'm a Developer, Photographer, and Video Editor passionate about combining creativity and technology to solve real-world problems. I build modern, interactive websites and explore the possibilities of Artificial Intelligence to turn ideas into meaningful solutions.
            </ScrollReveal>

            <ScrollReveal
              highlightColor={null}
              mode="enter"
              splitBy="words"
              effect="fade"
              stagger={0.012}
              duration={0.45}
              baseOpacity={0.3}
              baseRotation={0}
              baseOffset={0}
              enableBlur={false}
              containerClassName="about-reveal-para"
              textClassName="about-reveal-copy"
            >
              From writing code and experimenting with AI to capturing moments through my camera and crafting stories through video, I enjoy exploring different ways to create, innovate, and bring ideas to life.
            </ScrollReveal>

            <ScrollReveal
              highlightColor={null}
              mode="enter"
              splitBy="words"
              effect="fade"
              stagger={0.015}
              duration={0.45}
              baseOpacity={0.3}
              baseRotation={0}
              baseOffset={0}
              enableBlur={false}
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
