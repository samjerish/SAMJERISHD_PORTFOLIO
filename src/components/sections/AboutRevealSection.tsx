import React, { useEffect, useRef } from "react";
import animatedProfile from "../../assets/animated_profile_opt.png";
import { ScrollReveal } from "../ui/ScrollReveal";
import "./AboutRevealSection.css";

export const AboutRevealSection: React.FC = () => {
  const innerRef = useRef<HTMLDivElement>(null);
  const copyColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const innerEl = innerRef.current;
    const copyEl = copyColRef.current;
    if (!innerEl || !copyEl) return;

    let lastApplied = 0;

    const syncPhotoToTextHeight = () => {
      if (window.innerWidth <= 700) {
        innerEl.style.removeProperty("--about-photo-size");
        lastApplied = 0;
        return;
      }

      const textHeight = Math.round(copyEl.getBoundingClientRect().height);
      const maxColWidth = Math.round(innerEl.getBoundingClientRect().width * 0.42);
      const clampedSize = Math.max(240, Math.min(textHeight, maxColWidth));

      if (Math.abs(clampedSize - lastApplied) > 4) {
        lastApplied = clampedSize;
        innerEl.style.setProperty("--about-photo-size", `${clampedSize}px`);
      }
    };

    syncPhotoToTextHeight();

    const ro = new ResizeObserver(syncPhotoToTextHeight);
    ro.observe(copyEl);
    window.addEventListener("resize", syncPhotoToTextHeight, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncPhotoToTextHeight);
    };
  }, []);

  return (
    <section
      id="about"
      className="about-reveal-section"
      aria-label="About Sam Jerish D"
    >
      <div ref={innerRef} className="about-reveal-inner">
        {/* Left Corner Portrait Anchor matched to About text block height */}
        <div className="about-photo-col">
          <div id="about-photo-anchor" className="about-photo-anchor">
            <img
              id="about-photo-img"
              src={animatedProfile}
              alt="Sam Jerish D"
              className="about-photo-img"
              decoding="async"
              draggable={false}
            />
          </div>
        </div>

        {/* Right Side: Larger Editorial ScrollReveal Copy */}
        <div ref={copyColRef} className="about-copy-col">
          <span className="about-reveal-kicker">ABOUT ME</span>
          <ScrollReveal
            highlightColor={null}
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.05}
            duration={0.8}
            smoothing={0}
            baseOpacity={0.1}
            baseRotation={3}
            baseOffset={0}
            enableBlur={true}
            blurStrength={4}
            wordAnimationEnd="bottom 82%"
            rotationEnd="bottom 82%"
            containerClassName="about-reveal-heading"
            textClassName="about-reveal-copy"
          >
            I'm Sam Jerish D, a Computer Science student specializing in Artificial Intelligence and Machine Learning. Passionate about technology, creativity, and solving real-world problems. I enjoy building web applications and exploring AI, ML, and emerging technologies. Beyond coding, I have a keen interest in photography and video editing. Always eager to learn, experiment, and turn innovative ideas into reality.
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
