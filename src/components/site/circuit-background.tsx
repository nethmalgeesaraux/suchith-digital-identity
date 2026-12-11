"use client";

import { useEffect, useRef } from "react";

/*
 * Live circuit-board backdrop: glowing traces with nodes, light pulses
 * travelling along them, and faint binary columns drifting down.
 * Fixed behind the page content. Static single frame when the user
 * prefers reduced motion.
 */

type Pt = { x: number; y: number };
type Trace = {
  pts: Pt[];
  cum: number[];
  total: number;
  speed: number;
  phase: number;
};
type Column = { x: number; offset: number; speed: number; chars: string[] };

const GRID = 56;
const CELL = 14;
const TAIL = 150;
const LINE = "rgba(56, 189, 248, 0.14)";
const NODE_RING = "rgba(125, 211, 252, 0.45)";
const NODE_FILL = "#06182e";
const PULSE = "#38bdf8";
const HEAD = "#e0f2fe";
const DIGIT = "rgba(125, 211, 252, 0.16)";

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function buildTraces(w: number, h: number): Trace[] {
  const cols = Math.ceil(w / GRID) + 1;
  const rows = Math.ceil(h / GRID) + 1;
  const count = Math.round(clamp((w * h) / 36000, 16, 70));
  const traces: Trace[] = [];

  for (let n = 0; n < count; n++) {
    let gx = Math.floor(Math.random() * cols);
    let gy = Math.floor(Math.random() * rows);
    const raw: Pt[] = [{ x: gx * GRID, y: gy * GRID }];
    let horizontal = Math.random() < 0.5;
    const steps = 3 + Math.floor(Math.random() * 6);

    for (let s = 0; s < steps; s++) {
      const len = 1 + Math.floor(Math.random() * 4);
      const dir = Math.random() < 0.5 ? -1 : 1;
      if (horizontal) gx = clamp(gx + dir * len, 0, cols - 1);
      else gy = clamp(gy + dir * len, 0, rows - 1);
      raw.push({ x: gx * GRID, y: gy * GRID });
      horizontal = !horizontal;
    }

    // Drop zero-length segments created by clamping at the edges
    const pts = raw.filter((p, i) => i === 0 || p.x !== raw[i - 1].x || p.y !== raw[i - 1].y);
    if (pts.length < 2) continue;

    const cum = [0];
    for (let i = 1; i < pts.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    }

    traces.push({
      pts,
      cum,
      total: cum[cum.length - 1],
      speed: rand(70, 170),
      phase: Math.random() * 1000,
    });
  }
  return traces;
}

function buildColumns(w: number, h: number): Column[] {
  const count = Math.max(6, Math.floor(w / 96));
  const rowsNeeded = Math.ceil(h / CELL) + 4;
  return Array.from({ length: count }, (_, i) => ({
    x: 12 + i * (w / count) + rand(0, 18),
    offset: Math.random() * rowsNeeded * CELL,
    speed: rand(6, 18),
    chars: Array.from({ length: rowsNeeded }, () => (Math.random() < 0.5 ? "0" : "1")),
  }));
}

function pointAt(tr: Trace, d: number): Pt {
  const { pts, cum } = tr;
  for (let i = 1; i < pts.length; i++) {
    if (d <= cum[i]) {
      const seg = cum[i] - cum[i - 1] || 1;
      const t = (d - cum[i - 1]) / seg;
      return {
        x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t,
        y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t,
      };
    }
  }
  return pts[pts.length - 1];
}

function strokeRange(ctx: CanvasRenderingContext2D, tr: Trace, a: number, b: number) {
  const start = pointAt(tr, a);
  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  for (let i = 1; i < tr.pts.length; i++) {
    if (tr.cum[i] > a && tr.cum[i] < b) ctx.lineTo(tr.pts[i].x, tr.pts[i].y);
  }
  const end = pointAt(tr, b);
  ctx.lineTo(end.x, end.y);
  ctx.stroke();
}

export function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0;
    let h = 0;
    let traces: Trace[] = [];
    let columns: Column[] = [];
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      traces = buildTraces(w, h);
      columns = buildColumns(w, h);
    };

    const draw = (now: number) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);

      // Binary columns
      ctx.font = `${CELL - 3}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.fillStyle = DIGIT;
      for (const col of columns) {
        const cycle = col.chars.length * CELL;
        for (let i = 0; i < col.chars.length; i++) {
          const y = ((i * CELL + col.offset + t * col.speed) % cycle + cycle) % cycle - CELL;
          if (y > -CELL && y < h + CELL) ctx.fillText(col.chars[i], col.x, y);
        }
        if (Math.random() < 0.02) {
          const k = Math.floor(Math.random() * col.chars.length);
          col.chars[k] = col.chars[k] === "0" ? "1" : "0";
        }
      }

      // Traces
      ctx.lineWidth = 1;
      ctx.strokeStyle = LINE;
      for (const tr of traces) strokeRange(ctx, tr, 0, tr.total);

      // Nodes at the ends and bends of each trace
      ctx.lineWidth = 1;
      for (const tr of traces) {
        for (const p of tr.pts) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = NODE_FILL;
          ctx.fill();
          ctx.strokeStyle = NODE_RING;
          ctx.stroke();
        }
      }

      // Light pulses travelling along the traces
      ctx.lineCap = "round";
      ctx.shadowColor = PULSE;
      ctx.shadowBlur = 12;
      for (const tr of traces) {
        const cycle = tr.total + TAIL + 240;
        const head = (((t * tr.speed + tr.phase) % cycle) + cycle) % cycle;
        if (head > tr.total) continue;

        const a = Math.max(0, head - TAIL);
        const b = Math.min(head, tr.total);
        ctx.lineWidth = 2;
        ctx.strokeStyle = PULSE;
        strokeRange(ctx, tr, a, b);

        const hp = pointAt(tr, b);
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = HEAD;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.lineCap = "butt";
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion.matches) {
        draw(0);
      } else {
        frame = requestAnimationFrame(loop);
      }
    };

    const onResize = () => {
      resize();
      start();
    };

    resize();
    start();
    window.addEventListener("resize", onResize);
    reduceMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      reduceMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
