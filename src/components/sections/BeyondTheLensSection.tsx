import React, { useEffect, useMemo, useState } from "react";
import { ScrollExpand } from "../ui/ScrollExpand";
import { FlexCarousel, type FlexCarouselItem } from "../ui/FlexCarousel";
import "./BeyondTheLensSection.css";

const RAW_PHOTOS = [
  "media-opt/media-1.jpg",
  "media-opt/media-2.jpg",
  "media-opt/media-3.jpg",
  "media-opt/media-4.jpg",
  "media-opt/media-5.jpg",
  "media-opt/6.jpg",
  "media-opt/7.jpg",
  "media-opt/8.jpg",
  "media-opt/9.jpg",
  "media-opt/10.jpg",
  "media-opt/11.jpg",
  "media-opt/12.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.58.05.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.58.18.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.58.25.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.58.30.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.58.42.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.58.51.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.58.56.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.59.03.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.59.12.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.59.20.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.59.29.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.59.43.jpg",
  "media-opt/Screenshot 2026-08-29 at 19.59.49.jpg",
  "media-opt/Screenshot 2026-08-29 at 20.00.04.jpg",
  "media-opt/Screenshot 2026-08-29 at 20.00.15.jpg",
  "media-opt/Screenshot 2026-08-29 at 20.00.23.jpg",
  "media-opt/Screenshot 2026-08-29 at 20.00.40.jpg",
  "media-opt/Screenshot 2026-08-29 at 20.00.46.jpg",
  "media-opt/Screenshot 2026-08-29 at 20.00.51.jpg",
  "media-opt/btf-1.jpg",
  "media-opt/btf-2.jpg",
  "media-opt/btf-3.jpg",
  "media-opt/btf-4.jpg",
  "media-opt/btf-5.jpg",
];

export const BeyondTheLensSection: React.FC = () => {
  const basePath = import.meta.env.BASE_URL;
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // All 31 photography moments from Beyond the Frame in full color
  const carouselItems: FlexCarouselItem[] = useMemo(
    () =>
      RAW_PHOTOS.map((file, index) => ({
        src: `${basePath}${file}`,
        alt: `Beyond the Frame ${index + 1}`,
        title: `Frame ${String(index + 1).padStart(2, "0")}`,
        subtitle: "Beyond the Frame",
      })),
    [basePath],
  );

  return (
    <section
      id="beyond-the-lens"
      className="beyond-frame-section"
      aria-label="Beyond the Frame Photography Showcase"
    >
      <ScrollExpand
        src={`${basePath}media-opt/media-4.jpg`}
        alt="Green leaves and butterfly - Beyond the Frame cover"
        title="Beyond the Frame"
        scrollHint="Scroll to expand"
        startWidth={isMobile ? 84 : 46}
        startHeight={isMobile ? 48 : 62}
        startRadius={isMobile ? 20 : 24}
        endRadius={0}
        mediaZoom={1.32}
        scrollDistance={isMobile ? 0.78 : 0.95}
        holdDistance={isMobile ? 0.18 : 0.25}
        smoothing={0.08}
        overlayScrim={0.74}
        useWindowScroll
        enabled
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

      {/* Interactive FlexCarousel displaying all 31 photos */}
      <div className="beyond-frame-dome-wrap">
        <div className="beyond-frame-dome-hint" aria-hidden="true">
          <span>
            {isMobile
              ? "SWIPE TO EXPLORE · TAP PHOTO TO FOCUS"
              : "DRAG OR SWIPE · CLICK PHOTO TO FOCUS"}
          </span>
        </div>
        <div className="beyond-frame-carousel-stage">
          <FlexCarousel
            items={carouselItems}
            preset="liquid"
            intro="rise"
            cardHeight={isMobile ? 0.48 : 0.52}
            gap={isMobile ? 10 : 12}
            radius={16}
            squeeze={0.2}
            focusOnClick
            captions
            captureWheel={false}
          />
        </div>
      </div>
    </section>
  );
};
