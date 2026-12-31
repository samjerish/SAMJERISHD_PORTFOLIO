import React, { useEffect, useRef } from "react";
import "./NewYearCelebration.css";

interface NewYearCelebrationProps {
  isExiting: boolean;
  onSkip?: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
  trail: Array<{ x: number; y: number }>;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  exploded: boolean;
}

const COLORS = [
  "#F5F5F5", // Crisp White
  "#E5C158", // Warm Champagne Gold
  "#D4AF37", // Classic Gold
  "#A3A3A3", // Silver
  "#FDE68A", // Soft Amber Spark
];

export const NewYearCelebration: React.FC<NewYearCelebrationProps> = ({
  isExiting,
  onSkip,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const createBurst = (x: number, y: number, color: string, count = 75) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = Math.random() * 6.5 + 1.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.012,
          color: Math.random() > 0.25 ? color : COLORS[Math.floor(Math.random() * COLORS.length)],
          size: Math.random() * 2.6 + 1.2,
          gravity: 0.065,
          trail: [],
        });
      }
    };

    const launchRocket = () => {
      const x = width * (0.15 + Math.random() * 0.7);
      const targetY = height * (0.15 + Math.random() * 0.4);
      rockets.push({
        x,
        y: height + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(Math.random() * 5 + 10.5),
        targetY,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        exploded: false,
      });
    };

    // Initial celebratory bursts
    createBurst(width * 0.28, height * 0.32, "#E5C158", 85);
    createBurst(width * 0.72, height * 0.28, "#F5F5F5", 85);
    setTimeout(() => createBurst(width * 0.5, height * 0.22, "#D4AF37", 95), 220);

    let frameCount = 0;

    const render = () => {
      frameCount++;
      ctx.fillStyle = "rgba(8, 8, 12, 0.22)";
      ctx.fillRect(0, 0, width, height);

      if (frameCount % 20 === 0) {
        launchRocket();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.14;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.vy >= 0 || r.y <= r.targetY) {
          createBurst(r.x, r.y, r.color, 70 + Math.floor(Math.random() * 30));
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.vx *= 0.985;
        p.vy *= 0.985;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let j = 1; j < p.trail.length; j++) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.45;
          ctx.lineWidth = p.size * 0.7;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className={`newyear-stage ${isExiting ? "is-exiting" : ""}`}
      role="status"
      aria-live="polite"
    >
      <canvas ref={canvasRef} className="newyear-fireworks-canvas" />
      <div className="newyear-content">
        <p className="newyear-eyebrow">SAM JERISH D</p>
        <h2 className="newyear-title">Happy New Year</h2>
        <div className="newyear-year">2027</div>
        <p className="newyear-subtitle">
          Wishing you a year of clarity, craft, and meaningful work.
        </p>
        <button
          type="button"
          className="newyear-continue-btn"
          onClick={() => onSkip?.()}
        >
          <span>Continue</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};
