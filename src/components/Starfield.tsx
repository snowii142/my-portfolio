'use client';

import { useEffect, useRef } from 'react';

type Star = {
  x: number; // 0..1 across the field
  y: number; // 0..1 down one tile of the field
  r: number; // radius, CSS px
  layer: number; // 0 far … 2 near
  phase: number; // twinkle offset
  tint: boolean; // a few take the accent hue
};

type Meteor = {
  x: number;
  y: number;
  vx: number; // px per ms
  vy: number;
  born: number;
  life: number; // ms
  length: number; // tail, px
};

// Far layers drift slowly against the scroll, near ones faster.
const DEPTH = [0.04, 0.1, 0.2];

/**
 * Small stars on a canvas. Scrolling moves three depth layers at different
 * speeds and fast scrolling stretches stars into short streaks; now and then
 * a shooting star crosses. `contained` fills the positioned parent instead of
 * the viewport (the hero's own, denser layer). Pauses when the tab is hidden;
 * still and meteor-free for reduced-motion visitors.
 */
export function Starfield({
  density = 210,
  contained = false,
  meteors = true,
  meteorMin = 6,
  meteorMax = 14,
  className = '',
}: {
  /** Stars per million pixels of field. */
  density?: number;
  contained?: boolean;
  meteors?: boolean;
  /** Seconds between shooting stars. */
  meteorMin?: number;
  meteorMax?: number;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const accent =
      getComputedStyle(document.documentElement).getPropertyValue('--accent-soft').trim() ||
      '#a99cff';

    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let shooting: Meteor[] = [];
    let raf = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    const gap = () => (meteorMin + Math.random() * (meteorMax - meteorMin)) * 1000;
    let nextMeteor = performance.now() + gap() * 0.4;

    const seed = () => {
      const count = Math.round(((w * h) / 1_000_000) * density);
      stars = Array.from({ length: count }, () => {
        const layer = Math.random() < 0.55 ? 0 : Math.random() < 0.7 ? 1 : 2;
        return {
          x: Math.random(),
          y: Math.random(),
          r: [0.5, 0.8, 1.15][layer] * (0.7 + Math.random() * 0.6),
          layer,
          phase: Math.random() * Math.PI * 2,
          tint: Math.random() < 0.12,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = contained ? el.parentElement?.getBoundingClientRect() : null;
      w = box ? box.width : window.innerWidth;
      h = box ? box.height : window.innerHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduce) requestAnimationFrame(draw);
    };

    const spawn = (now: number) => {
      // Enter from the upper part of the field, travel down at a shallow angle.
      const leftward = Math.random() < 0.5;
      const angle = (18 + Math.random() * 22) * (Math.PI / 180);
      const speed = 0.9 + Math.random() * 0.6;
      shooting.push({
        x: w * (leftward ? 0.35 + Math.random() * 0.6 : 0.05 + Math.random() * 0.6),
        y: h * Math.random() * 0.45,
        vx: Math.cos(angle) * speed * (leftward ? -1 : 1),
        vy: Math.sin(angle) * speed,
        born: now,
        life: 800 + Math.random() * 500,
        length: 110 + Math.random() * 90,
      });
    };

    const drawMeteors = (now: number) => {
      shooting = shooting.filter((m) => now - m.born < m.life);
      for (const m of shooting) {
        const t = (now - m.born) / m.life;
        const fade = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
        const hx = m.x + m.vx * (now - m.born);
        const hy = m.y + m.vy * (now - m.born);
        const norm = Math.hypot(m.vx, m.vy);
        const tx = hx - (m.vx / norm) * m.length;
        const ty = hy - (m.vy / norm) * m.length;
        const tail = ctx.createLinearGradient(hx, hy, tx, ty);
        tail.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`);
        tail.addColorStop(0.25, `rgba(200,190,255,${0.45 * fade})`);
        tail.addColorStop(1, 'rgba(200,190,255,0)');
        ctx.strokeStyle = tail;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.globalAlpha = fade;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(hx, hy, 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    function draw(time: number) {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      // Smoothed scroll speed in px/frame drives the streaks.
      velocity += (dy - velocity) * 0.2;
      const streak = reduce ? 0 : Math.max(-60, Math.min(60, velocity));

      ctx!.clearRect(0, 0, w, h);
      for (const s of stars) {
        const depth = reduce ? 0 : DEPTH[s.layer];
        let py = (s.y * h - y * depth) % h;
        if (py < 0) py += h;
        const px = s.x * w;
        const twinkle = reduce ? 0.85 : 0.6 + 0.4 * Math.sin(time * 0.0012 + s.phase);
        ctx!.globalAlpha = [0.35, 0.55, 0.85][s.layer] * twinkle;
        const len = streak * depth * 2.2;
        if (Math.abs(len) > 1.2) {
          ctx!.strokeStyle = s.tint ? accent : '#ffffff';
          ctx!.lineWidth = s.r * 1.4;
          ctx!.lineCap = 'round';
          ctx!.beginPath();
          ctx!.moveTo(px, py);
          ctx!.lineTo(px, py + len);
          ctx!.stroke();
        } else {
          ctx!.fillStyle = s.tint ? accent : '#ffffff';
          ctx!.beginPath();
          ctx!.arc(px, py, s.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      ctx!.globalAlpha = 1;

      if (!reduce && meteors) {
        if (time >= nextMeteor) {
          spawn(time);
          nextMeteor = time + gap();
        }
        drawMeteors(time);
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) {
        nextMeteor = performance.now() + gap() * 0.5;
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    raf = requestAnimationFrame(draw);
    const ro = contained && el.parentElement ? new ResizeObserver(resize) : null;
    if (ro && el.parentElement) ro.observe(el.parentElement);
    else window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [contained, density, meteors, meteorMin, meteorMax]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${
        contained ? 'absolute inset-0' : 'fixed inset-0 -z-10'
      } ${className}`}
    />
  );
}
