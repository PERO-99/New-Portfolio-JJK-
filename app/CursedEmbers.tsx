"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  size: number;
  vx: number;
  vy: number;
  ox: number;
  oy: number;
  phase: number;
  rot: number;
  spin: number;
  flip: number;
  flipSpeed: number;
  alpha: number;
  tone: 0 | 1 | 2;
  isPetal: boolean;
}

const PALETTES: Record<string, [string, string, string]> = {
  home: ["#80dfff", "#a855f7", "#f5f7fc"],
  origin: ["#c9b2f0", "#ffc1d9", "#80dfff"],
  skills: ["#80dfff", "#c9b2f0", "#ffc1d9"],
  work: ["#ff5b77", "#c9b2f0", "#80dfff"],
  records: ["#d71935", "#c9b2f0", "#f5f7fc"],
  allies: ["#c9b2f0", "#ffc1d9", "#80dfff"],
  contact: ["#c084fc", "#d71935", "#80dfff"],
};

const PETAL_ZONES = new Set(["origin", "skills", "work", "records", "allies"]);

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Pre-render a notched sakura/wisteria petal sprite onto an offscreen canvas. */
function makePetalStamp(
  tip: string,
  mid: string,
  base: string,
  vein: string,
): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  if (!g) return c;

  g.translate(32, 32);
  g.scale(0.5, 0.5);

  const shape = new Path2D(
    "M0 56 C-30 40 -40 6 -30 -22 C-22 -44 -10 -54 -4 -56 L0 -44 L4 -56 C10 -54 22 -44 30 -22 C40 6 30 40 0 56 Z",
  );
  const grad = g.createLinearGradient(0, 56, 0, -56);
  grad.addColorStop(0, base);
  grad.addColorStop(0.32, mid);
  grad.addColorStop(0.75, tip);
  grad.addColorStop(1, "#fff6fb");

  g.fillStyle = grad;
  g.fill(shape);

  // Subtle center notch & vein mirroring Innerve's botanical petal silhouette
  g.strokeStyle = vein;
  g.lineWidth = 2.2;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(0, 48);
  g.quadraticCurveTo(4, 2, 0, -38);
  g.stroke();

  return c;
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

    const coolStamps = [
      makePetalStamp("#f5edff", "#c9b2f0", "#7c5cf6", "rgba(124, 92, 246, 0.35)"),
      makePetalStamp("#ffe6f0", "#ffc1d9", "#b52b65", "rgba(181, 43, 101, 0.32)"),
      makePetalStamp("#eefbff", "#98e6ff", "#2563eb", "rgba(37, 99, 235, 0.3)"),
    ];
    const crimsonStamps = [
      makePetalStamp("#ffe4ea", "#ff6b86", "#99122c", "rgba(114, 11, 32, 0.42)"),
      makePetalStamp("#f3e8ff", "#c084fc", "#5b21b6", "rgba(68, 21, 152, 0.38)"),
      makePetalStamp("#eefbff", "#80dfff", "#1d4ed8", "rgba(23, 107, 255, 0.34)"),
    ];

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, w <= 800 ? 1.25 : 1.5);
    const mobile = w <= 800;

    const resize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      // Ignore mobile browser chrome URL-bar height micro-resizes to keep scroll smooth
      if (nw === w && Math.abs(nh - h) < 90) return;
      w = nw;
      h = nh;
      dpr = Math.min(window.devicePixelRatio || 1, w <= 800 ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const count = mobile ? 52 : 120;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.95 + (i % 5) * 0.42,
      size: (mobile ? 11 : 14) + (i % 5) * (mobile ? 2.1 : 3.0),
      vx: ((i % 7) - 3) * 0.14,
      vy: 0.42 + (i % 6) * 0.18,
      ox: 0,
      oy: 0,
      phase: i * 0.91,
      rot: ((i * 37) % 360) * (Math.PI / 180),
      spin: ((i % 2 === 0 ? 1 : -1) * (0.012 + (i % 4) * 0.005)),
      flip: i * 0.7,
      flipSpeed: 0.025 + (i % 5) * 0.009,
      alpha: 0.42 + (i % 5) * 0.11,
      tone: (i % 3) as 0 | 1 | 2,
      isPetal: i % 10 < 7,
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
        if (pausedRef.current) ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      const dt = last ? Math.min((now - last) / 16.667, 2.5) : 1;
      last = now;
      scrollVel *= Math.pow(0.88, dt);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const curZone = zoneRef.current;
      const petalMode = PETAL_ZONES.has(curZone);
      const colors = PALETTES[curZone] ?? PALETTES.home;
      const stamps =
        curZone === "work" || curZone === "records" ? crimsonStamps : coolStamps;
      const t = now * 0.0012;
      const radius = 175;
      const decay = Math.pow(0.9, dt);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const fallDir = petalMode ? 1 : -0.65;
        const swayAmp = petalMode && p.isPetal ? 0.58 : 0.24;
        p.x += (p.vx + Math.sin(t + p.phase) * swayAmp) * dt;
        p.y += (p.vy * fallDir - scrollVel * (0.42 + p.r * 0.24)) * dt;
        p.rot += p.spin * dt;
        p.flip += p.flipSpeed * dt;

        if (p.y < -26) {
          p.y = h + 24;
          p.x = Math.random() * w;
          p.ox = 0;
          p.oy = 0;
        } else if (p.y > h + 26) {
          p.y = -24;
          p.x = Math.random() * w;
          p.ox = 0;
          p.oy = 0;
        }
        if (p.x < -26) p.x = w + 24;
        else if (p.x > w + 26) p.x = -24;

        // Cursor radial repulsion on fine-pointer desktop
        if (px > -1000) {
          const dx = p.x + p.ox - px;
          const dy = p.y + p.oy - py;
          const distSq = dx * dx + dy * dy;
          if (distSq < radius * radius) {
            const dist = Math.max(Math.sqrt(distSq), 0.001);
            const push = (1 - smoothstep(0, radius, dist)) * 3.8 * dt;
            p.ox += (dx / dist) * push;
            p.oy += (dy / dist) * push;
          }
        }
        p.ox *= decay;
        p.oy *= decay;

        const rx = p.x + p.ox;
        const ry = p.y + p.oy;

        if (petalMode && p.isPetal) {
          const cosFlip = Math.cos(p.flip);
          const scaleX = Math.max(0.22, Math.abs(cosFlip));
          const shade = cosFlip >= 0 ? 1 : 0.74;
          ctx.save();
          ctx.globalAlpha = p.alpha * 0.92 * shade;
          ctx.translate(rx, ry);
          ctx.rotate(p.rot);
          ctx.scale(scaleX, 1);
          const s = p.size;
          ctx.drawImage(stamps[p.tone], -s * 0.5, -s * 0.5, s, s);
          ctx.restore();
        } else {
          const flicker = 0.72 + 0.28 * Math.sin(t * 2.1 + p.phase);
          ctx.globalAlpha = p.alpha * 0.65 * flicker;
          ctx.fillStyle = colors[p.tone];
          ctx.beginPath();
          ctx.arc(rx, ry, p.r, 0, Math.PI * 2);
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
