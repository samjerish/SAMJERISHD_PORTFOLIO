import React, { useEffect, useMemo, useState } from "react";
import { ScrollExpand } from "../ui/ScrollExpand";
import { DomeGallery, type DomeGalleryImageInput } from "../ui/DomeGallery";
import "./BeyondTheLensSection.css";

export const BeyondTheLensSection: React.FC = () => {
  const basePath = import.meta.env.BASE_URL;
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );
  const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== "undefined"
      ? document.body.classList.contains("light-mode")
      : false,
  );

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

  // All 31 photography moments from Beyond the Frame in full color
  const domeImages: DomeGalleryImageInput[] = useMemo(
    () => [
      { src: `${basePath}media-opt/media-1.jpg`, fullSrc: `${basePath}media/media-1.jpg`, alt: "Beyond the Frame 1" },
      { src: `${basePath}media-opt/media-2.jpg`, fullSrc: `${basePath}media/media-2.jpg`, alt: "Beyond the Frame 2" },
      { src: `${basePath}media-opt/media-3.jpg`, fullSrc: `${basePath}media/media-3.jpg`, alt: "Beyond the Frame 3" },
      { src: `${basePath}media-opt/media-4.jpg`, fullSrc: `${basePath}media/media-4.png`, alt: "Beyond the Frame 4" },
      { src: `${basePath}media-opt/media-5.jpg`, fullSrc: `${basePath}media/media-5.jpg`, alt: "Beyond the Frame 5" },
      { src: `${basePath}media-opt/6.jpg`, fullSrc: `${basePath}6.JPG`, alt: "Beyond the Frame 6" },
      { src: `${basePath}media-opt/7.jpg`, fullSrc: `${basePath}7.JPG`, alt: "Beyond the Frame 7" },
      { src: `${basePath}media-opt/8.jpg`, fullSrc: `${basePath}8.JPG`, alt: "Beyond the Frame 8" },
      { src: `${basePath}media-opt/9.jpg`, fullSrc: `${basePath}9.JPG`, alt: "Beyond the Frame 9" },
      { src: `${basePath}media-opt/10.jpg`, fullSrc: `${basePath}10.jpg`, alt: "Beyond the Frame 10" },
      { src: `${basePath}media-opt/11.jpg`, fullSrc: `${basePath}11.JPG`, alt: "Beyond the Frame 11" },
      { src: `${basePath}media-opt/12.jpg`, fullSrc: `${basePath}12.JPG`, alt: "Beyond the Frame 12" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.05.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.58.05.png`, alt: "Beyond the Frame 13" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.18.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.58.18.png`, alt: "Beyond the Frame 14" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.25.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.58.25.png`, alt: "Beyond the Frame 15" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.30.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.58.30.png`, alt: "Beyond the Frame 16" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.42.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.58.42.png`, alt: "Beyond the Frame 17" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.51.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.58.51.png`, alt: "Beyond the Frame 18" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.56.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.58.56.png`, alt: "Beyond the Frame 19" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.03.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.59.03.png`, alt: "Beyond the Frame 20" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.12.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.59.12.png`, alt: "Beyond the Frame 21" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.20.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.59.20.png`, alt: "Beyond the Frame 22" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.29.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.59.29.png`, alt: "Beyond the Frame 23" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.43.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.59.43.png`, alt: "Beyond the Frame 24" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.49.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 19.59.49.png`, alt: "Beyond the Frame 25" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.04.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 20.00.04.png`, alt: "Beyond the Frame 26" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.15.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 20.00.15.png`, alt: "Beyond the Frame 27" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.23.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 20.00.23.png`, alt: "Beyond the Frame 28" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.40.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 20.00.40.png`, alt: "Beyond the Frame 29" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.46.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 20.00.46.png`, alt: "Beyond the Frame 30" },
      { src: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.51.jpg`, fullSrc: `${basePath}Screenshot 2026-08-29 at 20.00.51.png`, alt: "Beyond the Frame 31" },
    ],
    [basePath],
  );

  return (
    <section
      id="beyond-the-lens"
      className="beyond-frame-section"
      aria-label="Beyond the Frame Photography Showcase"
    >
      <ScrollExpand
        src={`${basePath}media/media-5.jpg`}
        alt="Golden sunset - Beyond the Frame cover"
        title="Beyond the Frame"
        scrollHint={isMobile ? "" : "Scroll to expand"}
        startWidth={isMobile ? 100 : 46}
        startHeight={isMobile ? 100 : 62}
        startRadius={isMobile ? 0 : 24}
        endRadius={0}
        mediaZoom={1}
        scrollDistance={isMobile ? 0.4 : 0.95}
        holdDistance={isMobile ? 0 : 0.25}
        smoothing={0.08}
        overlayScrim={0.74}
        useWindowScroll
        enabled={!isMobile}
      >
        <div className="beyond-frame-stage-content">
          <h2 className="beyond-frame-heading">Beyond the Frame</h2>

          <div className="beyond-frame-story-card">
            <p className="beyond-frame-story-text">
              What began as a hobby slowly became a passion for{" "}
              <span className="beyond-frame-highlight">
                photography and video editing
              </span>
              . With every photo I captured and every video I edited, I
              discovered a new way to express{" "}
              <span className="beyond-frame-highlight">creativity</span>.
            </p>
          </div>
        </div>
      </ScrollExpand>

      {/* Interactive 3D Dome Gallery displaying all 31 photos in full color */}
      <div className="beyond-frame-dome-wrap">
        <div className="beyond-frame-dome-hint" aria-hidden="true">
          <span>
            {isMobile
              ? "DRAG DOME TO SPIN · TAP PHOTO TO VIEW"
              : "DRAG TO EXPLORE · CLICK TO VIEW"}
          </span>
        </div>
        <div className="beyond-frame-dome-stage">
          <DomeGallery
            images={domeImages}
            fit={isMobile ? 0.86 : 0.88}
            fitBasis="width"
            minRadius={isMobile ? 380 : 760}
            padFactor={0.22}
            overlayBlurColor={isLightMode ? "#f5f5f7" : "#050507"}
            maxVerticalRotationDeg={6}
            dragSensitivity={20}
            enlargeTransitionMs={320}
            segments={isMobile ? 24 : 35}
            dragDampening={2}
            openedImageWidth={isMobile ? "82vw" : "460px"}
            openedImageHeight={isMobile ? "82vw" : "460px"}
            imageBorderRadius="22px"
            openedImageBorderRadius="24px"
            grayscale={false}
          />
        </div>
      </div>
    </section>
  );
};
