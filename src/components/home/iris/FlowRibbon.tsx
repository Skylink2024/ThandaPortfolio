'use client';

import { useEffect, useRef } from 'react';

type Ribbon = {
  amp: number;
  freq: number;
  phase: number;
  y: number;
  width: number;
  alpha: number;
  speed: number;
};

type Spark = {
  t: number;
  ribbon: number;
  size: number;
  drift: number;
};

/**
 * Hero-matched silk light: wide purple strands + spark dust.
 * Same violet family as the BRIKE ion opening.
 */
export function FlowRibbon({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let visible = true;
    let time = 0;
    let scrollPhase = 0;

    // `freq` = number of full waves across the viewport (keep ~0.8–1.6 for silk).
    const ribbons: Ribbon[] = [
      { amp: 70, freq: 1.05, phase: 0.15, y: 0.32, width: 1.8, alpha: 0.35, speed: 0.22 },
      { amp: 95, freq: 0.9, phase: 1.05, y: 0.4, width: 2.8, alpha: 0.55, speed: 0.28 },
      { amp: 60, freq: 1.25, phase: 2.2, y: 0.46, width: 1.4, alpha: 0.45, speed: 0.34 },
      { amp: 110, freq: 0.85, phase: 0.8, y: 0.52, width: 3.6, alpha: 0.7, speed: 0.25 },
      { amp: 78, freq: 1.1, phase: 3.0, y: 0.58, width: 2.0, alpha: 0.5, speed: 0.3 },
      { amp: 55, freq: 1.35, phase: 1.7, y: 0.64, width: 1.3, alpha: 0.35, speed: 0.36 },
      { amp: 88, freq: 0.95, phase: 4.0, y: 0.7, width: 2.4, alpha: 0.42, speed: 0.26 },
    ];

    const sparks: Spark[] = Array.from({ length: 36 }, (_, i) => ({
      t: (i * 0.09) % 1,
      ribbon: i % ribbons.length,
      size: 0.7 + (i % 4) * 0.3,
      drift: (i % 6) * 0.11,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const waveY = (r: Ribbon, x: number, w: number, h: number, t: number) => {
      const base = h * r.y;
      const nx = w > 0 ? x / w : 0; // 0 → 1 across the screen
      const scroll = scrollPhase;
      // One gentle silk undulation across the width (plus a softer harmonic).
      return (
        base +
        Math.sin(nx * Math.PI * 2 * r.freq + r.phase + t * r.speed + scroll) * r.amp +
        Math.sin(nx * Math.PI * 2 * r.freq * 0.5 + r.phase * 1.4 - t * 0.15) * (r.amp * 0.32)
      );
    };

    const draw = (ts: number) => {
      if (!visible && !reduced) {
        raf = 0;
        return;
      }
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        if (!reduced) raf = requestAnimationFrame(draw);
        return;
      }

      time = ts * 0.001;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      // Hero ion purple: #6f80ff / #5a6dff / #3b4bff
      const wash = ctx.createRadialGradient(w * 0.5, h * 0.52, 0, w * 0.5, h * 0.52, h * 0.48);
      wash.addColorStop(0, `rgba(90, 109, 255, ${0.14 * intensity})`);
      wash.addColorStop(0.6, `rgba(59, 75, 255, ${0.06 * intensity})`);
      wash.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);

      for (const r of ribbons) {
        const alpha = r.alpha * intensity;

        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const y = waveY(r, x, w, h, time);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(90, 109, 255, ${alpha * 0.32})`;
        ctx.lineWidth = r.width * 7;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = 'rgba(111, 128, 255, 0.75)';
        ctx.shadowBlur = 32;
        ctx.stroke();

        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const y = waveY(r, x, w, h, time);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(205, 216, 255, ${alpha})`;
        ctx.lineWidth = r.width;
        ctx.shadowColor = 'rgba(140, 155, 255, 0.95)';
        ctx.shadowBlur = 14;
        ctx.stroke();
      }

      ctx.shadowBlur = 0;
      for (const s of sparks) {
        const r = ribbons[s.ribbon]!;
        const x = ((s.t + time * 0.02 * r.speed + scrollPhase * 0.05 + s.drift) % 1) * w;
        const y = waveY(r, x, w, h, time) + Math.sin(time * 1.4 + s.drift) * 5;
        const g = ctx.createRadialGradient(x, y, 0, x, y, s.size * 5);
        g.addColorStop(0, `rgba(244, 246, 255, ${0.9 * intensity})`);
        g.addColorStop(0.45, `rgba(111, 128, 255, ${0.4 * intensity})`);
        g.addColorStop(1, 'rgba(59, 75, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, s.size * 5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollPhase = (window.scrollY / max) * Math.PI * 2.5;
    };

    resize();
    onScroll();
    if (reduced) draw(0);
    else raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !reduced && !raf) raf = requestAnimationFrame(draw);
      },
      { threshold: 0 },
    );
    io.observe(canvas);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [intensity]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
