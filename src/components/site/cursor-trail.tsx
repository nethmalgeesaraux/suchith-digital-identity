"use client";

import { useEffect, useRef } from "react";

/*
 * Soft glowing smoke trail that follows the mouse pointer.
 * A small canvas, pointer-events disabled, so the normal cursor and all
 * clicks keep working. Skipped on touch devices and when the user prefers
 * reduced motion. Particles are pre-rendered sprites, and the animation
 * loop only runs while particles are alive.
 */

const MAX_PARTICLES = 60;
const SPAWN_DISTANCE = 8; // px of pointer travel between emissions
const GLOWS = ["103, 232, 249", "196, 181, 253"]; // cyan, light purple

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  glow: number;
};

function makeSprite(rgb: string): HTMLCanvasElement {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, `rgba(${rgb}, 0.85)`);
    grad.addColorStop(0.4, `rgba(${rgb}, 0.35)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
  }
  return canvas;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = GLOWS.map(makeSprite);
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let last = 0;
    let lastX: number | null = null;
    let lastY: number | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;

      ctx.clearRect(0, 0, w, h);

      particles = particles.filter((p) => {
        p.life -= dt;
        if (p.life <= 0) return false;

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.size += 16 * dt; // puff expands as it fades, like smoke

        const k = p.life / p.maxLife; // 1 → 0
        ctx.globalAlpha = k * k * 0.7;
        ctx.drawImage(sprites[p.glow], p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        return true;
      });
      ctx.globalAlpha = 1;

      if (particles.length > 0) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        last = 0;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || reduceMotion.matches) return;

      if (lastX !== null && lastY !== null) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (dx * dx + dy * dy < SPAWN_DISTANCE * SPAWN_DISTANCE) return;
      }
      lastX = e.clientX;
      lastY = e.clientY;

      const life = rand(0.7, 1.2);
      particles.push({
        x: e.clientX + rand(-3, 3),
        y: e.clientY + rand(-3, 3),
        vx: rand(-14, 14),
        vy: rand(-26, -8),
        size: rand(18, 30),
        life,
        maxLife: life,
        glow: Math.random() < 0.5 ? 0 : 1,
      });

      if (particles.length > MAX_PARTICLES) {
        particles.splice(0, particles.length - MAX_PARTICLES);
      }

      if (!frame) frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
}
