import React, { useEffect, useMemo, useState } from "react";
import { ScrollExpand } from "../ui/ScrollExpand";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "./BeyondTheLensSection.css";

interface PhotoItem {
  id: string;
  thumb: string;
  full: string;
  alt: string;
}

export const BeyondTheLensSection: React.FC = () => {
  const basePath = import.meta.env.BASE_URL;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // All 31 photography moments from Beyond the Frame
  const photos: PhotoItem[] = useMemo(
    () => [
      { id: "1", thumb: `${basePath}media-opt/media-1.jpg`, full: `${basePath}media/media-1.jpg`, alt: "Beyond the Frame 1" },
      { id: "2", thumb: `${basePath}media-opt/media-2.jpg`, full: `${basePath}media/media-2.jpg`, alt: "Beyond the Frame 2" },
      { id: "3", thumb: `${basePath}media-opt/media-3.jpg`, full: `${basePath}media/media-3.jpg`, alt: "Beyond the Frame 3" },
      { id: "4", thumb: `${basePath}media-opt/media-4.jpg`, full: `${basePath}media/media-4.png`, alt: "Beyond the Frame 4" },
      { id: "5", thumb: `${basePath}media-opt/media-5.jpg`, full: `${basePath}media/media-5.jpg`, alt: "Beyond the Frame 5" },
      { id: "6", thumb: `${basePath}media-opt/6.jpg`, full: `${basePath}6.JPG`, alt: "Beyond the Frame 6" },
      { id: "7", thumb: `${basePath}media-opt/7.jpg`, full: `${basePath}7.JPG`, alt: "Beyond the Frame 7" },
      { id: "8", thumb: `${basePath}media-opt/8.jpg`, full: `${basePath}8.JPG`, alt: "Beyond the Frame 8" },
      { id: "9", thumb: `${basePath}media-opt/9.jpg`, full: `${basePath}9.JPG`, alt: "Beyond the Frame 9" },
      { id: "10", thumb: `${basePath}media-opt/10.jpg`, full: `${basePath}10.jpg`, alt: "Beyond the Frame 10" },
      { id: "11", thumb: `${basePath}media-opt/11.jpg`, full: `${basePath}11.JPG`, alt: "Beyond the Frame 11" },
      { id: "12", thumb: `${basePath}media-opt/12.jpg`, full: `${basePath}12.JPG`, alt: "Beyond the Frame 12" },
      { id: "13", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.05.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.58.05.png`, alt: "Beyond the Frame 13" },
      { id: "14", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.18.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.58.18.png`, alt: "Beyond the Frame 14" },
      { id: "15", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.25.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.58.25.png`, alt: "Beyond the Frame 15" },
      { id: "16", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.30.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.58.30.png`, alt: "Beyond the Frame 16" },
      { id: "17", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.42.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.58.42.png`, alt: "Beyond the Frame 17" },
      { id: "18", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.51.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.58.51.png`, alt: "Beyond the Frame 18" },
      { id: "19", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.58.56.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.58.56.png`, alt: "Beyond the Frame 19" },
      { id: "20", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.03.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.59.03.png`, alt: "Beyond the Frame 20" },
      { id: "21", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.12.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.59.12.png`, alt: "Beyond the Frame 21" },
      { id: "22", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.20.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.59.20.png`, alt: "Beyond the Frame 22" },
      { id: "23", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.29.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.59.29.png`, alt: "Beyond the Frame 23" },
      { id: "24", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.43.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.59.43.png`, alt: "Beyond the Frame 24" },
      { id: "25", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 19.59.49.jpg`, full: `${basePath}Screenshot 2026-08-29 at 19.59.49.png`, alt: "Beyond the Frame 25" },
      { id: "26", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.04.jpg`, full: `${basePath}Screenshot 2026-08-29 at 20.00.04.png`, alt: "Beyond the Frame 26" },
      { id: "27", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.15.jpg`, full: `${basePath}Screenshot 2026-08-29 at 20.00.15.png`, alt: "Beyond the Frame 27" },
      { id: "28", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.23.jpg`, full: `${basePath}Screenshot 2026-08-29 at 20.00.23.png`, alt: "Beyond the Frame 28" },
      { id: "29", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.40.jpg`, full: `${basePath}Screenshot 2026-08-29 at 20.00.40.png`, alt: "Beyond the Frame 29" },
      { id: "30", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.46.jpg`, full: `${basePath}Screenshot 2026-08-29 at 20.00.46.png`, alt: "Beyond the Frame 30" },
      { id: "31", thumb: `${basePath}media-opt/Screenshot 2026-08-29 at 20.00.51.jpg`, full: `${basePath}Screenshot 2026-08-29 at 20.00.51.png`, alt: "Beyond the Frame 31" },
    ],
    [basePath],
  );

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length,
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, photos.length]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="beyond-the-lens"
      className="beyond-frame-section"
      aria-label="Beyond the Frame Photography Showcase"
    >
      <ScrollExpand
        src={`${basePath}Screenshot 2026-08-29 at 19.59.43.png`}
        alt="Beyond the Frame moon photography cover"
        title="Beyond the Frame"
        scrollHint="Scroll to expand"
        startWidth={isMobile ? 86 : 46}
        startHeight={isMobile ? 52 : 60}
        startRadius={isMobile ? 20 : 24}
        endRadius={0}
        mediaZoom={1.32}
        scrollDistance={isMobile ? 0.72 : 0.95}
        holdDistance={isMobile ? 0.18 : 0.25}
        smoothing={0.08}
        overlayScrim={0.74}
        useWindowScroll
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

      {/* Full Uncropped Masonry Grid showcasing all 31 photos in natural proportions */}
      <div className="beyond-frame-gallery-container">
        <div className="beyond-frame-masonry">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className="beyond-frame-photo-card"
              onClick={() => setSelectedIndex(index)}
              data-cursor-text="VIEW"
              aria-label={`View ${photo.alt} full size`}
            >
              <img
                src={photo.thumb}
                alt={photo.alt}
                className="beyond-frame-photo-img"
                loading="lazy"
                draggable={false}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Full-Resolution Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="beyond-frame-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className="beyond-frame-lightbox-close"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close photo"
            data-cursor-text="CLOSE"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            className="beyond-frame-lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            className="beyond-frame-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.full}
              alt={activePhoto.alt}
              className="beyond-frame-lightbox-img"
            />
            <div className="beyond-frame-lightbox-counter">
              {selectedIndex + 1} / {photos.length}
            </div>
          </div>

          <button
            type="button"
            className="beyond-frame-lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % photos.length);
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
};
