import React, { useCallback, useEffect, useState } from "react";
import { SlingButton } from "./SlingButton";
import "./BackToTopSling.css";

interface BackToTopSlingProps {
  className?: string;
}

export const BackToTopSling: React.FC<BackToTopSlingProps> = ({
  className = "",
}) => {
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

  const handleMoveToTop = useCallback(() => {
    window.setTimeout(() => {
      const lenis = (
        window as unknown as {
          __lenis?: {
            scrollTo: (
              t: number,
              o?: { duration?: number; immediate?: boolean },
            ) => void;
          };
        }
      ).__lenis;

      if (lenis) {
        lenis.scrollTo(0, { duration: 1.15 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 110);
  }, []);

  return (
    <div
      className={`back-to-top-sling-wrap${className ? ` ${className}` : ""}`}
      data-cursor-text="TOP"
    >
      <SlingButton
        onSend={handleMoveToTop}
        ariaLabel="Sling to go to the top"
        padColor={isLightMode ? "#18181b" : "#f5f5f5"}
        iconColor={isLightMode ? "#ffffff" : "#18181b"}
        accentColor={isLightMode ? "#18181b" : "#f5f5f5"}
        wellColor={isLightMode ? "#e4e4e7" : "#27272a"}
        bandColor={isLightMode ? "#a1a1aa" : "#52525b"}
        size={56}
        strokeWidth={3}
        armAt={44}
        maxPull={120}
        launchSpeed={2600}
        recoil={0.2}
        flight={120}
        particles={14}
        spread={60}
        axis="any"
        tapSends
      />
      <p className="back-to-top-sling-caption">Sling to go to the top</p>
    </div>
  );
};
