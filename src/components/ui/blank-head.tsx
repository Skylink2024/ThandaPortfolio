"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * StackSide-style blank head: face-shaped bust with NO facial features,
 * filled with a soft-shaded halftone dot grid (like the reference).
 */
export function BlankHead({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let disposed = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();

    const paint = (t = 0) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Fit a taller oval bust (StackSide proportions) into the box
      const bh = Math.min(h * 0.92, w * 1.35);
      const bw = bh * 0.72;
      const ox = w * 0.55 - bw / 2;
      const oy = h - bh * 0.99;

      const sway = reduce ? 0 : Math.sin(t * 0.7) * 0.01;
      ctx.save();
      ctx.translate(w * 0.55, h * 0.4);
      ctx.rotate(sway);
      ctx.translate(-w * 0.55, -h * 0.4);

      const px = (u: number) => ox + u * bw;
      const py = (v: number) => oy + v * bh;

      // Oval face + thick neck + broad chest — featureless, StackSide-like.
      const silhouette = () => {
        ctx.beginPath();
        ctx.moveTo(px(0.5), py(0.0));
        // Right crown → temple
        ctx.bezierCurveTo(px(0.68), py(0.0), px(0.8), py(0.09), px(0.82), py(0.24));
        // Right cheek / jaw (blank face oval)
        ctx.bezierCurveTo(px(0.84), py(0.36), px(0.8), py(0.46), px(0.72), py(0.52));
        // Into a THICK neck (not pinched)
        ctx.bezierCurveTo(px(0.66), py(0.56), px(0.62), py(0.58), px(0.6), py(0.62));
        ctx.bezierCurveTo(px(0.59), py(0.66), px(0.6), py(0.7), px(0.64), py(0.74));
        // Broad right shoulder + chest
        ctx.bezierCurveTo(px(0.78), py(0.78), px(0.94), py(0.86), px(1.02), py(1.0));
        ctx.lineTo(px(-0.02), py(1.0));
        // Broad left shoulder + chest
        ctx.bezierCurveTo(px(0.06), py(0.86), px(0.22), py(0.78), px(0.36), py(0.74));
        ctx.bezierCurveTo(px(0.4), py(0.7), px(0.41), py(0.66), px(0.4), py(0.62));
        ctx.bezierCurveTo(px(0.38), py(0.58), px(0.34), py(0.56), px(0.28), py(0.52));
        // Left cheek → temple → crown
        ctx.bezierCurveTo(px(0.2), py(0.46), px(0.16), py(0.36), px(0.18), py(0.24));
        ctx.bezierCurveTo(px(0.2), py(0.09), px(0.32), py(0.0), px(0.5), py(0.0));
        ctx.closePath();
      };

      // Soft lighting for volume only (no facial landmarks)
      const light = (u: number, v: number) => {
        const dx = u - 0.36;
        const dy = v - 0.26;
        const key = Math.exp(-(dx * dx * 3.2 + dy * dy * 2.6));
        const rim = Math.exp(-((u - 0.76) ** 2 * 7 + (v - 0.36) ** 2 * 3.5));
        const jawShade = Math.exp(-((v - 0.52) ** 2) / 0.012) * (1 - Math.abs(u - 0.5) * 1.2);
        const under = Math.max(0, (v - 0.58) * 1.5);
        const neck = Math.exp(-((v - 0.68) ** 2) / 0.008) * Math.exp(-((u - 0.5) ** 2) / 0.035);
        return Math.min(1, 0.18 + key * 0.82 + rim * 0.18 + jawShade * 0.08 - under * 0.32 - neck * 0.16);
      };

      // Clip to silhouette, then stamp a regular dot grid
      silhouette();
      ctx.clip();

      // Bottom fade — keep chest readable longer (StackSide keeps shoulders visible)
      const fade = ctx.createLinearGradient(0, py(0.82), 0, py(1.02));
      fade.addColorStop(0, "rgba(255,255,255,0)");
      fade.addColorStop(1, "rgba(5,5,5,1)");

      const step = Math.max(3.0, Math.min(4.8, bw / 88));
      const maxR = step * 0.48;

      for (let y = oy; y < oy + bh; y += step) {
        const row = Math.round((y - oy) / step);
        const xOff = (row % 2) * (step * 0.5); // hex-ish stagger like reference
        for (let x = ox + xOff; x < ox + bw; x += step) {
          const u = (x - ox) / bw;
          const v = (y - oy) / bh;
          // skip outside roughly (clip still applies)
          if (u < 0.02 || u > 0.98 || v < 0.01 || v > 0.99) continue;
          const L = light(u, v);
          const r = maxR * (0.28 + L * 0.72);
          if (r < 0.35) continue;
          // vertical colour: bright top → softer lower (white on ink)
          const top = 1 - Math.min(1, Math.max(0, v));
          const c = Math.round(210 + top * 40);
          const a = 0.55 + L * 0.45;
          ctx.beginPath();
          ctx.fillStyle = `rgba(${c},${c},${Math.max(200, c - 6)},${a})`;
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Soft bottom dissolve over the dots
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade;
      ctx.fillRect(ox - 4, py(0.72), bw + 8, bh * 0.3);
      ctx.globalCompositeOperation = "source-over";

      ctx.restore();
    };

    const ro = new ResizeObserver(() => paint(reduce ? 0 : (performance.now() - start) / 1000));
    ro.observe(host);
    paint(0);

    const loop = (now: number) => {
      if (disposed) return;
      paint((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [uid]);

  return (
    <div
      ref={hostRef}
      className={cn("pointer-events-none relative h-full w-full", className)}
      aria-hidden="true"
      data-blank-head
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
