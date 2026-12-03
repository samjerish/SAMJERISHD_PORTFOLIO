import React, { useState, useCallback, useEffect, useRef } from "react";
import { SlideCommit } from "./SlideCommit";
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

  const handleSlideConfirm = useCallback(() => {
    if (isExiting) return;
    const delayTimer = window.setTimeout(() => {
      handleEnter();
    }, 260);
    timersRef.current.push(delayTimer);
  }, [isExiting, handleEnter]);

  // Repeat text for marquee ribbons transition
  const marqueeText = "SAM JERISH D. ".repeat(8);

  return (
    <div
      className={`intro-container phase-${phase} is-initial-load`}
      data-lenis-prevent
    >
      {/* Welcome Preloader Stage (Featuring transparent cutout of Sam Jerish at laptop) */}
      <div className={`welcome-stage ${isExiting ? "is-exiting" : ""}`}>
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

          {/* Welcome Slide-To-Open Call-To-Action */}
          <div className="welcome-enter-wrapper" data-cursor="true">
            <SlideCommit
              className="welcome-slide-commit"
              label="Slide to open"
              doneLabel="Welcome"
              width={280}
              height={56}
              radius={28}
              holdMs={0}
              trackColor="#1c1c21"
              handleColor="#ffffff"
              successColor="#ffffff"
              onConfirm={handleSlideConfirm}
            />
          </div>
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
