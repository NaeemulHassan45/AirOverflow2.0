"use client";

import { useEffect, useRef } from "react";

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ctx2d = ctx;
    const canvasEl = canvas;
    let W = 0;
    let H = 0;
    let animationId = 0;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
    }

    let particles: Particle[] = [];

    function resize() {
      W = canvasEl.width = window.innerWidth;
      H = canvasEl.height = window.innerHeight;
    }

    function init() {
      particles = [];
      const count = Math.min(Math.floor((W * H) / 13000), 100);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          size: Math.random() * 1.4 + 0.4,
          color: Math.random() > 0.65 ? "#5B4FE8" : "#00C8FF",
          alpha: Math.random() * 0.55 + 0.15,
        });
      }
    }

    function draw() {
      ctx2d.clearRect(0, 0, W, H);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        ctx2d.beginPath();
        ctx2d.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx2d.fillStyle = p.color;
        ctx2d.globalAlpha = p.alpha;
        ctx2d.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx2d.beginPath();
            ctx2d.moveTo(particles[i].x, particles[i].y);
            ctx2d.lineTo(particles[j].x, particles[j].y);
            ctx2d.strokeStyle = "#5B4FE8";
            ctx2d.globalAlpha = (1 - d / 110) * 0.12;
            ctx2d.lineWidth = 0.5;
            ctx2d.stroke();
          }
        }
      }

      ctx2d.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    }

    function handleResize() {
      resize();
      init();
    }

    handleResize();
    draw();

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
}
