"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background — a cosmic furnace. A radiant core off to one side pulses and
 * throws energy; charged particles drift and curve along flowing field lines,
 * trailing ember/plasma light. The visual thesis of the whole site: energy in
 * motion, never at rest.
 */
export default function PlasmaField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = 0, h = 0, dpr = 1;
    let core = { x: 0, y: 0 };

    type P = { x: number; y: number; vx: number; vy: number; r: number; c: number; ph: number };
    let pts: P[] = [];
    let bg: { x: number; y: number; r: number; ph: number }[] = [];

    // ember, plasma, flux as rgb triples
    const COLORS = ["255,158,44", "45,226,214", "200,97,255"];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      core = { x: w * 0.78, y: h * 0.30 };

      const n = Math.min(90, Math.floor((w * h) / 13000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 0.7 + Math.random() * 2.0,
        c: Math.floor(Math.random() * 3),
        ph: Math.random() * Math.PI * 2,
      }));

      const bn = Math.min(180, Math.floor((w * h) / 6500));
      bg = Array.from({ length: bn }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.1 + 0.2, ph: Math.random() * Math.PI * 2,
      }));
    }

    let t = 0;
    function frame() {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);

      // faint starfield
      for (const s of bg) {
        const a = 0.12 + 0.22 * (0.5 + 0.5 * Math.sin(t * 1.4 + s.ph));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,225,180,${a})`;
        ctx.fill();
      }

      // flowing field lines sweeping across the field
      const lines = 5;
      for (let li = 0; li < lines; li++) {
        const baseY = (h * (li + 0.6)) / (lines + 0.4);
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 14) {
          const y = baseY
            + Math.sin(x * 0.006 + t * 1.4 + li) * 26
            + Math.sin(x * 0.013 - t * 0.9 + li * 2) * 12;
          x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        const ci = li % 3;
        ctx.strokeStyle = `rgba(${COLORS[ci]},${0.05 + 0.03 * Math.sin(t + li)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // the radiant core — layered furnace glow
      const pulse = 0.6 + 0.4 * Math.sin(t * 1.8);
      const g = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, 180);
      g.addColorStop(0, `rgba(255,206,130,${0.55 * pulse})`);
      g.addColorStop(0.25, `rgba(255,158,44,${0.22 * pulse})`);
      g.addColorStop(0.6, "rgba(249,115,22,0.07)");
      g.addColorStop(1, "rgba(249,115,22,0)");
      ctx.fillStyle = g;
      ctx.fillRect(core.x - 190, core.y - 190, 380, 380);

      // core itself
      ctx.beginPath();
      ctx.arc(core.x, core.y, 8 + pulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,238,200,0.95)";
      ctx.fill();

      // charged particles — drift, curve around the core, trail light
      for (const p of pts) {
        const dx = core.x - p.x, dy = core.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        // weak pull + perpendicular swirl → orbital curving
        const pull = 0.010 / Math.max(d, 60);
        p.vx += (dx / d) * pull + (-dy / d) * pull * 0.8;
        p.vy += (dy / d) * pull + (dx / d) * pull * 0.8;
        p.vx *= 0.99; p.vy *= 0.99;
        p.x += p.vx; p.y += p.vy;
        p.ph += 0.05;

        // wrap
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;

        const col = COLORS[p.c];
        // short motion trail
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 8, p.y - p.vy * 8);
        ctx.strokeStyle = `rgba(${col},0.18)`;
        ctx.lineWidth = p.r * 0.6;
        ctx.stroke();

        const tw = 0.55 + 0.45 * Math.sin(p.ph);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},${0.45 + 0.45 * tw})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="h-full w-full" />;
}
