import React, { useState, useCallback, useEffect, useRef } from "react";
import "./LoadingIntro.css";

interface LoadingIntroProps {
  onReveal?: () => void;
  onComplete: () => void;
}

type Phase = "welcome" | "enter" | "ribbons" | "exit";

export const LoadingIntro: React.FC<LoadingIntroProps> = ({
  onReveal,
  onComplete,
}) => {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [isExiting, setIsExiting] = useState(false);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleEnter = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    setPhase("enter");

    // Wait one paint frame so ribbons mount cleanly offscreen before sliding in (zero flicker)
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setPhase("ribbons");
      });
    });

    // Once ribbons sweep across and mask the screen, part them slowly and smoothly to reveal the website
    const exitTimer = window.setTimeout(() => {
      onReveal?.();
      setPhase("exit");
    }, 1250);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 4200);

    timersRef.current.push(exitTimer, completeTimer);
  }, [isExiting, onReveal, onComplete]);

  // Repeat text for marquee ribbons transition
  const marqueeText = "SAM JERISH D. ".repeat(8);

  return (
    <div
      className={`intro-container phase-${phase} is-initial-load`}
      data-lenis-prevent
    >
      {/* Welcome Preloader Stage (Featuring transparent cutout of Sam Jerish at laptop) */}
      <div className={`welcome-stage ${isExiting ? "is-exiting" : ""}`}>
        {/* Full-Screen Carved Obsidian Engraving: SAM JERISH D */}
        <div className="welcome-engraved-bg" aria-hidden="true">
          <div className="welcome-engraved-name">
            <span className="engrave-sam" data-text="SAM">
              <span className="engrave-face">SAM</span>
            </span>
            <span className="engrave-jerish-group">
              <span className="engrave-jerish" data-text="JERISH">
                <span className="engrave-face">JERISH</span>
              </span>{" "}
              <span className="engrave-d" data-text="D">
                <span className="engrave-face">D</span>
              </span>
            </span>
          </div>
        </div>

        <div className="welcome-glow-ambient" aria-hidden="true" />
        <div className="welcome-card-content">
          {/* Animated Illustration with completely transparent background */}
          <div className="welcome-avatar-wrapper">
            <img
              src={`${import.meta.env.BASE_URL}sam_laptop.png`}
              alt="Sam Jerish D working on laptop"
              className="welcome-avatar-img"
              draggable={false}
            />
            <div className="welcome-avatar-aura" aria-hidden="true" />
          </div>

          {/* Name & Role in Website Font Theme */}
          <h1 className="welcome-name">SAM JERISH D</h1>
          <p className="welcome-role">Developer to solve real world problems</p>

          {/* Welcome Call-To-Action Pill Button */}
          <button
            type="button"
            className="welcome-enter-btn"
            onClick={handleEnter}
            aria-label="Welcome to my portfolio - Enter site"
          >
            <span>Welcome to my portfolio</span>
          </button>
        </div>
      </div>

      {/* Marquee Ribbons Transition - mounted only when entering to guarantee zero flicker on loading page */}
      {phase !== "welcome" && (
        <div className="ribbons-container">
          <div className="ribbon ribbon-top">
            <div className="marquee-content marquee-content-left">
              <span>{marqueeText}</span>
              <span>{marqueeText}</span>
            </div>
          </div>
          <div className="ribbon ribbon-bottom">
            <div className="marquee-content marquee-content-right">
              <span>{marqueeText}</span>
              <span>{marqueeText}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
