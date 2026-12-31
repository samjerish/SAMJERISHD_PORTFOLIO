import React, { useState, useCallback, useEffect, useRef } from "react";
import { SlideCommit } from "./SlideCommit";
import { NewYearCelebration } from "./NewYearCelebration";
import "./LoadingIntro.css";

interface LoadingIntroProps {
  onReveal?: () => void;
  onComplete: () => void;
}

type Phase = "welcome" | "newyear" | "enter" | "ribbons" | "exit";

export const LoadingIntro: React.FC<LoadingIntroProps> = ({
  onReveal,
  onComplete,
}) => {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [isExiting, setIsExiting] = useState(false);
  const [isNewYearExiting, setIsNewYearExiting] = useState(false);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startRibbonsExit = useCallback(() => {
    setPhase("enter");

    // Wait one paint frame so ribbons mount cleanly offscreen before sliding in (zero flicker)
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setPhase("ribbons");
      });
    });

    // Once ribbons sweep across and mask the screen, part them slowly and smoothly to reveal the website
    const exitTimer = window.setTimeout(() => {
      setIsNewYearExiting(true);
      onReveal?.();
      setPhase("exit");
    }, 1250);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 4200);

    timersRef.current.push(exitTimer, completeTimer);
  }, [onReveal, onComplete]);

  const handleEnter = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    setPhase("newyear");
  }, [isExiting]);

  const handleSlideConfirm = useCallback(() => {
    if (isExiting) return Promise.resolve();
    return new Promise<void>((resolve) => {
      const confirmTimer = window.setTimeout(() => {
        resolve();
      }, 320);
      timersRef.current.push(confirmTimer);
    });
  }, [isExiting]);

  const handleSlideDone = useCallback(() => {
    if (isExiting) return;
    const delayTimer = window.setTimeout(() => {
      handleEnter();
    }, 360);
    timersRef.current.push(delayTimer);
  }, [isExiting, handleEnter]);

  const sliderWidth =
    typeof window !== "undefined" && window.innerWidth <= 360 ? 248 : 280;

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
              trackColor="#262626"
              handleColor="#f5f5f5"
              successColor="#22c55e"
              dangerColor="#e5484d"
              width={sliderWidth}
              height={56}
              radius={28}
              speed={50}
              returnBounce={0.38}
              landingDip={0.026}
              holdMs={0}
              onConfirm={handleSlideConfirm}
              onDone={handleSlideDone}
            />
          </div>
        </div>
      </div>

      {/* New Year 2027 Fireworks Celebration right after Slide to open; stays until ribbons mask & open */}
      {(phase === "newyear" || phase === "enter" || phase === "ribbons") && (
        <NewYearCelebration
          isExiting={isNewYearExiting}
          onSkip={() => {
            if (phase === "newyear") {
              timersRef.current.forEach((id) => clearTimeout(id));
              timersRef.current = [];
              startRibbonsExit();
            }
          }}
        />
      )}

      {/* Marquee Ribbons Transition - mounted only when entering to guarantee zero flicker on loading page */}
      {phase !== "welcome" && phase !== "newyear" && (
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
