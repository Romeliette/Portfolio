"use client";

import { useEffect, useRef } from "react";

const CELL = 6; // grid size of the dust, px
const DOT = 3; // size of each square, px
const LIFE = 500; // ms a square takes to fade
const SPREAD = 175; // how far dust scatters around the cursor
const FOLLOW = 0.07; // 0–1, lower = the dust trails further behind the cursor
const FLUID_SCALE = 0.5; // glow layer is drawn at half resolution

/** Cursor effect colours per theme: "R,G,B" plus opacity (0–1). */
const PALETTE = {
  light: { dust: "120,120,120", dustAlpha: 0.3, glow: "200,150,150", glowAlpha: 0.01 },
  dark: { dust: "236,236,233", dustAlpha: 0.22, glow: "200,200,200", glowAlpha: 0.3 },
} as const;

/**
 * Fixed backdrop on the plain page background: a soft grey glow and a scatter of
 * grid-aligned pixels trailing the cursor. Colours and opacity live in PALETTE above.
 */
export default function BackgroundField() {
  const layerRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const card = layerRef.current;
    const dust = dustRef.current;
    const glow = glowRef.current;
    if (!card || !dust || !glow) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const dx = dust.getContext("2d");
    const gx = glow.getContext("2d");
    if (!dx || !gx) return;

    const cells = new Map<number, { x: number; y: number; l: number }>();
    const blobs: { x: number; y: number; vx: number; vy: number; r: number; l: number }[] = [];
    let dpr = 1;
    let raf = 0;
    let prev = 0;
    let target: { x: number; y: number } | null = null;
    let emitter: { x: number; y: number } | null = null;
    let lastMove = 0;
    let colors: (typeof PALETTE)[keyof typeof PALETTE] = PALETTE.light;

    const fit = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      dust.width = card.clientWidth * dpr;
      dust.height = card.clientHeight * dpr;
      glow.width = card.clientWidth * FLUID_SCALE;
      glow.height = card.clientHeight * FLUID_SCALE;
    };
    fit();
    window.addEventListener("resize", fit);

    const readTheme = () => {
      colors = document.documentElement.dataset.theme === "dark" ? PALETTE.dark : PALETTE.light;
    };

    // cheap bell curve in -1..1
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

    const frame = (t: number) => {
      const dt = Math.min(64, t - (prev || t));
      prev = t;

      if (target && emitter) {
        const nx = emitter.x + (target.x - emitter.x) * FOLLOW;
        const ny = emitter.y + (target.y - emitter.y) * FOLLOW;
        const dist = Math.hypot(nx - emitter.x, ny - emitter.y);

        // soft glow blobs shed along the trail
        if (dist > 2 && t - lastMove < 90) {
          blobs.push({
            x: nx,
            y: ny,
            vx: (nx - emitter.x) * 0.9,
            vy: (ny - emitter.y) * 0.9,
            r: 90 + Math.min(80, dist * 3.4),
            l: 1,
          });
        }
        emitter = { x: nx, y: ny };

        const n = Math.min(120, Math.round(dist * 5));
        for (let i = 0; i < n; i++) {
          const sp = SPREAD * (Math.random() < 0.55 ? 0.38 : 1); // dense core, sparse edge
          const cx = Math.round((nx + gauss() * sp) / CELL);
          const cy = Math.round((ny + gauss() * sp) / CELL);
          const key = cx * 4096 + cy;
          const c = cells.get(key);
          if (c) c.l = Math.min(1, c.l + 0.3);
          else cells.set(key, { x: cx, y: cy, l: 0.45 + Math.random() * 0.55 });
        }
      }

      // dust
      dx.clearRect(0, 0, dust.width, dust.height);
      dx.fillStyle = `rgb(${colors.dust})`;
      for (const [k, c] of cells) {
        c.l -= dt / LIFE;
        if (c.l <= 0) {
          cells.delete(k);
          continue;
        }
        // each square pulses slightly out of step with its neighbours
        dx.globalAlpha =
          c.l * colors.dustAlpha * (0.72 + 0.28 * Math.sin(t * 0.011 + c.x * 0.9 + c.y * 1.3));
        dx.fillRect(c.x * CELL * dpr, c.y * CELL * dpr, DOT * dpr, DOT * dpr);
      }

      // glow: blobs drift, swell and fade like stirred liquid
      gx.clearRect(0, 0, glow.width, glow.height);
      for (let i = blobs.length - 1; i >= 0; i--) {
        const b = blobs[i];
        const k = dt / 16.7;
        b.x += b.vx * k;
        b.y += b.vy * k;
        b.vx *= Math.pow(0.93, k);
        b.vy *= Math.pow(0.93, k);
        b.r += 2 * k;
        b.l -= dt / 1000;
        if (b.l <= 0) {
          blobs.splice(i, 1);
          continue;
        }
        const px = b.x * FLUID_SCALE;
        const py = b.y * FLUID_SCALE;
        const pr = b.r * (1 + 0.07 * Math.sin(t * 0.009 + b.x * 0.02)) * FLUID_SCALE;
        const a = b.l * b.l * colors.glowAlpha;
        const g = gx.createRadialGradient(px, py, 0, px, py, pr);
        g.addColorStop(0, `rgba(${colors.glow},${(a * 0.2).toFixed(3)})`);
        g.addColorStop(0.6, `rgba(${colors.glow},${(a * 0.095).toFixed(3)})`);
        g.addColorStop(1, `rgba(${colors.glow},0)`);
        gx.fillStyle = g;
        gx.beginPath();
        gx.arc(px, py, pr, 0, Math.PI * 2);
        gx.fill();
      }

      const moving =
        target && emitter && Math.hypot(target.x - emitter.x, target.y - emitter.y) > 0.5;
      raf = cells.size || blobs.length || moving ? requestAnimationFrame(frame) : ((prev = 0), 0);
    };

    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      target = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!emitter) emitter = { ...target };
      lastMove = performance.now();
      if (!raf) {
        readTheme();
        raf = requestAnimationFrame(frame);
      }
    };
    const onLeave = () => {
      target = emitter = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={layerRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={glowRef} className="absolute inset-0 h-full w-full blur-[18px]" />
      <canvas ref={dustRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
