"use client";
import { useEffect, useRef } from "react";

interface Ember {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  ox: number;
  oy: number;
  phase: number;
  alpha: number;
  tone: 0 | 1 | 2;
}

const PALETTES: Record<string, [string, string, string]> = {
  home: ["#80dfff", "#a855f7", "#f5f7fc"],
  origin: ["#80dfff", "#7c6cf4", "#cbd5e1"],
  skills: ["#80dfff", "#619dff", "#f5f7fc"],
  work: ["#d71935", "#ff6078", "#f5f7fc"],
  records: ["#d71935", "#b52b49", "#f5f7fc"],
  allies: ["#80dfff", "#8054f4", "#f5f7fc"],
  contact: ["#c084fc", "#8054f4", "#80dfff"],
};

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function CursedEmbers({
  zone,
  paused,
}: {
  zone: string;
  paused: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const zoneRef = useRef(zone);
  const pausedRef = useRef(paused);

  useEffect(() => {
    zoneRef.current = zone;
  }, [zone]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const isMobile = () => window.innerWidth <= 800;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };
    resize();

    const count = isMobile() ? 55 : 150;
    const embers: Ember[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + (i % 5) * 0.48,
      vx: ((i % 7) - 3) * 0.08,
      vy: -(0.24 + (i % 6) * 0.12),
      ox: 0,
      oy: 0,
      phase: i * 0.91,
      alpha: 0.25 + (i % 5) * 0.14,
      tone: (i % 3) as 0 | 1 | 2,
    }));

    let px = -9999;
    let py = -9999;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      px = e.clientX;
      py = e.clientY;
    };
    const onPointerLeave = () => {
      px = -9999;
      py = -9999;
    };

    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollVel = Math.max(-7, Math.min(7, dy * 0.045));
    };

    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      raf = window.requestAnimationFrame(frame);
      if (document.hidden || pausedRef.current) {
        if (pausedRef.current) ctx.clearRect(0, 0, w, h);
        return;
      }
      const dt = last ? Math.min((now - last) / 16.667, 2.5) : 1;
      last = now;
      scrollVel *= Math.pow(0.88, dt);

      ctx.clearRect(0, 0, w, h);
      const colors = PALETTES[zoneRef.current] ?? PALETTES.home;
      const t = now * 0.0012;
      const radius = 175;
      const decay = Math.pow(0.9, dt);

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += (e.vx + Math.sin(t + e.phase) * 0.25) * dt;
        e.y += (e.vy - scrollVel * (0.45 + e.r * 0.28)) * dt;

        if (e.y < -14) {
          e.y = h + 14;
          e.x = Math.random() * w;
          e.ox = 0;
          e.oy = 0;
        } else if (e.y > h + 14) {
          e.y = -14;
          e.x = Math.random() * w;
        }
        if (e.x < -14) e.x = w + 14;
        else if (e.x > w + 14) e.x = -14;

        // Cursor radial repulsion mirroring Innerve's #fx smoothstep force
        if (px > -1000) {
          const dx = e.x + e.ox - px;
          const dy = e.y + e.oy - py;
          const distSq = dx * dx + dy * dy;
          if (distSq < radius * radius) {
            const dist = Math.max(Math.sqrt(distSq), 0.001);
            const push = (1 - smoothstep(0, radius, dist)) * 3.8 * dt;
            e.ox += (dx / dist) * push;
            e.oy += (dy / dist) * push;
          }
        }
        e.ox *= decay;
        e.oy *= decay;

        const rx = e.x + e.ox;
        const ry = e.y + e.oy;
        const flicker = 0.72 + 0.28 * Math.sin(t * 2.1 + e.phase);
        ctx.globalAlpha = e.alpha * flicker;
        ctx.fillStyle = colors[e.tone];
        ctx.beginPath();
        ctx.arc(rx, ry, e.r, 0, Math.PI * 2);
        ctx.fill();

        if (e.r > 2.15) {
          ctx.globalAlpha = e.alpha * flicker * 0.22;
          ctx.beginPath();
          ctx.arc(rx, ry, e.r * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    raf = window.requestAnimationFrame(frame);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="embers-canvas" aria-hidden="true" />;
}
