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
  kind: "talisman" | "shard" | "mote";
}

const PALETTES: Record<string, [string, string, string]> = {
  home: ["#80dfff", "#a855f7", "#f5f7fc"],
  origin: ["#80dfff", "#a855f7", "#f5f7fc"],
  skills: ["#80dfff", "#619dff", "#c084fc"],
  work: ["#d71935", "#c084fc", "#80dfff"],
  records: ["#d71935", "#b52b49", "#f5f7fc"],
  allies: ["#80dfff", "#a855f7", "#f5f7fc"],
  contact: ["#c084fc", "#d71935", "#80dfff"],
};

const SHOWER_ZONES = new Set(["origin", "skills", "work", "records", "allies"]);

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Pre-render a stylized JJK cursed talisman (ofuda) slip onto an offscreen sprite. */
function makeTalismanStamp(
  paperTop: string,
  paperBot: string,
  ink: string,
  glow: string,
): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  if (!g) return c;

  g.translate(32, 32);

  // Subtle aura behind talisman slip
  const aura = g.createRadialGradient(0, 0, 2, 0, 0, 26);
  aura.addColorStop(0, glow);
  aura.addColorStop(1, "transparent");
  g.fillStyle = aura;
  g.beginPath();
  g.arc(0, 0, 26, 0, Math.PI * 2);
  g.fill();

  // Jagged rectangular ofuda paper silhouette
  const grad = g.createLinearGradient(0, -24, 0, 24);
  grad.addColorStop(0, paperTop);
  grad.addColorStop(1, paperBot);
  g.fillStyle = grad;
  g.beginPath();
  g.moveTo(-9, -23);
  g.lineTo(-2, -21);
  g.lineTo(3, -24);
  g.lineTo(9, -22);
  g.lineTo(8, 22);
  g.lineTo(2, 20);
  g.lineTo(-4, 24);
  g.lineTo(-9, 21);
  g.closePath();
  g.fill();

  // Inner seal border + central cursed glyph strokes
  g.strokeStyle = ink;
  g.lineWidth = 1.6;
  g.strokeRect(-6, -18, 12, 36);

  g.lineWidth = 1.8;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(0, -13);
  g.lineTo(0, 13);
  g.moveTo(-3.5, -7);
  g.lineTo(3.5, -5.5);
  g.moveTo(-3, 0);
  g.lineTo(3.5, -1);
  g.moveTo(-3.5, 7);
  g.lineTo(3, 8.5);
  g.stroke();

  return c;
}

/** Pre-render a Limitless spatial glass crystal shard onto an offscreen sprite. */
function makeShardStamp(
  edge: string,
  core: string,
  dark: string,
): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  if (!g) return c;

  g.translate(32, 32);

  // Asymmetric crystalline diamond shard
  const grad = g.createLinearGradient(-12, -22, 12, 22);
  grad.addColorStop(0, "#f5f7fc");
  grad.addColorStop(0.35, edge);
  grad.addColorStop(0.75, core);
  grad.addColorStop(1, dark);

  g.fillStyle = grad;
  g.beginPath();
  g.moveTo(0, -24);
  g.lineTo(12, -3);
  g.lineTo(3, 24);
  g.lineTo(-11, 4);
  g.closePath();
  g.fill();

  // Specular facet ridge
  g.strokeStyle = "rgba(245, 247, 252, 0.72)";
  g.lineWidth = 1.3;
  g.beginPath();
  g.moveTo(0, -23);
  g.lineTo(-1, 2);
  g.lineTo(3, 23);
  g.moveTo(-10, 4);
  g.lineTo(11, -3);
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

    const voidStamps = [
      makeShardStamp("#80dfff", "#398bff", "#10132b"),
      makeShardStamp("#d8b4fe", "#8054f4", "#1b0b3b"),
      makeTalismanStamp("#e8ecf8", "#9ea7c2", "#6d28d9", "rgba(128, 84, 244, 0.36)"),
    ];
    const domainStamps = [
      makeTalismanStamp("#f7edf0", "#c2b1bc", "#d71935", "rgba(215, 25, 53, 0.4)"),
      makeShardStamp("#ff7a92", "#b52b49", "#2a0712"),
      makeShardStamp("#d8b4fe", "#8054f4", "#190a36"),
    ];

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, w <= 800 ? 1.25 : 1.5);
    const mobile = w <= 800;

    const resize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      if (nw === w && Math.abs(nh - h) < 90) return;
      w = nw;
      h = nh;
      dpr = Math.min(window.devicePixelRatio || 1, w <= 800 ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const count = mobile ? 46 : 112;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.95 + (i % 5) * 0.42,
      size: (mobile ? 12 : 15) + (i % 5) * (mobile ? 2.2 : 3.1),
      vx: ((i % 7) - 3) * 0.14,
      vy: 0.4 + (i % 6) * 0.17,
      ox: 0,
      oy: 0,
      phase: i * 0.91,
      rot: ((i * 37) % 360) * (Math.PI / 180),
      spin: (i % 2 === 0 ? 1 : -1) * (0.011 + (i % 4) * 0.005),
      flip: i * 0.7,
      flipSpeed: 0.024 + (i % 5) * 0.009,
      alpha: 0.44 + (i % 5) * 0.11,
      tone: (i % 3) as 0 | 1 | 2,
      kind: i % 10 < 4 ? "talisman" : i % 10 < 7 ? "shard" : "mote",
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
      const showerMode = SHOWER_ZONES.has(curZone);
      const colors = PALETTES[curZone] ?? PALETTES.home;
      const stamps =
        curZone === "work" || curZone === "records" ? domainStamps : voidStamps;
      const t = now * 0.0012;
      const radius = 175;
      const decay = Math.pow(0.9, dt);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const fallDir = showerMode ? 1 : -0.65;
        const isSprite = showerMode && p.kind !== "mote";
        const swayAmp = isSprite ? 0.56 : 0.24;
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

        if (isSprite) {
          const cosFlip = Math.cos(p.flip);
          const scaleX = Math.max(0.22, Math.abs(cosFlip));
          const shade = cosFlip >= 0 ? 1 : 0.74;
          ctx.save();
          ctx.globalAlpha = p.alpha * 0.9 * shade;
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
