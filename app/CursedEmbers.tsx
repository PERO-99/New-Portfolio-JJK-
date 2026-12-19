"use client";
import { useEffect, useRef } from "react";

interface Ember {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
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
      const dpr = isMobile() ? 1 : Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = isMobile() ? 48 : 96;
    const embers: Ember[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + (i % 5) * 0.48,
      vx: ((i % 7) - 3) * 0.08,
      vy: -(0.22 + (i % 6) * 0.11),
      phase: i * 0.91,
      alpha: 0.22 + (i % 5) * 0.13,
      tone: (i % 3) as 0 | 1 | 2,
    }));

    let raf = 0;
    let last = 0;
    const stepMs = 1000 / 30;

    const frame = (now: number) => {
      raf = window.requestAnimationFrame(frame);
      if (document.hidden || pausedRef.current) {
        if (pausedRef.current) ctx.clearRect(0, 0, w, h);
        return;
      }
      if (now - last < stepMs - 1) return;
      const dt = last ? Math.min((now - last) / 16.667, 3) : 1;
      last = now;

      ctx.clearRect(0, 0, w, h);
      const colors = PALETTES[zoneRef.current] ?? PALETTES.home;
      const t = now * 0.0012;

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += (e.vx + Math.sin(t + e.phase) * 0.26) * dt;
        e.y += e.vy * dt;

        if (e.y < -12) {
          e.y = h + 12;
          e.x = Math.random() * w;
        } else if (e.x < -12) {
          e.x = w + 12;
        } else if (e.x > w + 12) {
          e.x = -12;
        }

        const flicker = 0.72 + 0.28 * Math.sin(t * 2.1 + e.phase);
        ctx.globalAlpha = e.alpha * flicker;
        ctx.fillStyle = colors[e.tone];
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();

        if (e.r > 2.1) {
          ctx.globalAlpha = e.alpha * flicker * 0.22;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    raf = window.requestAnimationFrame(frame);
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="embers-canvas" aria-hidden="true" />;
}
