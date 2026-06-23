"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Orb {
  x: number;
  y: number;
  r: number;
  dx: number;
  dy: number;
  hue: "accent" | "soft";
}

export function CircuitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let orbs: Orb[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;

      orbs = Array.from({ length: 5 }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 120 + Math.random() * 180,
        dx: (Math.random() - 0.5) * 0.15,
        dy: (Math.random() - 0.5) * 0.15,
        hue: i % 2 === 0 ? "accent" : "soft",
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const orb of orbs) {
        if (!reduceMotion) {
          orb.x += orb.dx;
          orb.y += orb.dy;
          if (orb.x < -orb.r || orb.x > canvas.width + orb.r) orb.dx *= -1;
          if (orb.y < -orb.r || orb.y > canvas.height + orb.r) orb.dy *= -1;
        }

        const gradient = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.r,
        );
        const color =
          orb.hue === "accent"
            ? "rgba(188, 75, 43, 0.10)"
            : "rgba(31, 107, 99, 0.09)";
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, "rgba(246, 241, 231, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}
