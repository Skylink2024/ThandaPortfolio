"use client";

/**
 * Live redraw of the sampled StackSide bust — same math as `halftone-bust/redraw.py`:
 * soft rounded-square dots sized by ink, coloured by core samples.
 */

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Dot = {
  x: number;
  y: number;
  ink: number;
  core: number;
  r: number;
  g: number;
  b: number;
};

type BustData = {
  cw: number;
  ch: number;
  dots: Dot[];
};

const cache = new Map<string, Promise<BustData>>();

function loadBust(url = "/figures/halftone-bust.bin"): Promise<BustData> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HalftoneBust: failed to load ${url}`);
        return res.arrayBuffer();
      })
      .then((buf) => {
        const view = new DataView(buf);
        const magic = String.fromCharCode(view.getUint8(0), view.getUint8(1), view.getUint8(2), view.getUint8(3));
        if (magic !== "HTBT") throw new Error("HalftoneBust: bad magic");
        const cw = view.getUint32(4, true);
        const ch = view.getUint32(8, true);
        const count = view.getUint32(12, true);
        // skip px, py at 16..24
        const dots: Dot[] = [];
        let o = 24;
        for (let i = 0; i < count; i++) {
          const x = view.getFloat32(o, true);
          const y = view.getFloat32(o + 4, true);
          const ink = view.getFloat32(o + 8, true);
          const core = view.getFloat32(o + 12, true);
          const r = view.getUint8(o + 16);
          const g = view.getUint8(o + 17);
          const b = view.getUint8(o + 18);
          // o+19 pad
          o += 20;
          dots.push({ x, y, ink, core, r, g, b });
        }
        return { cw, ch, dots };
      });
    cache.set(url, p);
  }
  return p;
}

/** Side length (native px) of the rounded square — mirrors redraw.py `dot_coverage`. */
function dotCoverage(ink: number) {
  const t = Math.min(1, Math.max(0, ink / 190));
  return 2.4 + 2.15 * Math.pow(t, 0.6);
}

function roundedSquarePath(ctx: CanvasRenderingContext2D, cx: number, cy: number, side: number, corner: number) {
  const half = side / 2;
  const x0 = cx - half;
  const y0 = cy - half;
  const r = Math.min(corner, half);
  ctx.beginPath();
  ctx.moveTo(x0 + r, y0);
  ctx.arcTo(x0 + side, y0, x0 + side, y0 + side, r);
  ctx.arcTo(x0 + side, y0 + side, x0, y0 + side, r);
  ctx.arcTo(x0, y0 + side, x0, y0, r);
  ctx.arcTo(x0, y0, x0 + side, y0, r);
  ctx.closePath();
}

export function HalftoneBust({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let data: BustData | null = null;
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();

    const paint = (time = 0) => {
      if (!data) return;
      const { cw, ch, dots } = data;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(1, host.clientWidth);
      const H = Math.max(1, host.clientHeight);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Fit the native crop (cw×ch) into the host, bottom-right anchored like redraw framing
      const scale = Math.min(W / cw, H / ch) * 1.08;
      const drawW = cw * scale;
      const drawH = ch * scale;
      const ox = W - drawW * 0.92;
      const oy = H - drawH * 0.98;

      const sway = reduce ? 0 : Math.sin(time * 0.65) * 0.01;
      ctx.save();
      ctx.translate(ox + drawW * 0.55, oy + drawH * 0.4);
      ctx.rotate(sway);
      ctx.translate(-(ox + drawW * 0.55), -(oy + drawH * 0.4));

      // Soft bottom fade via destination-out after dots
      for (const d of dots) {
        const side = dotCoverage(d.ink) * scale;
        const corner = 0.42 * side;
        const cx = ox + d.x * scale;
        const cy = oy + d.y * scale;
        // faint dots lighter — mirrors `a * clip(0.5 + 0.5 * core / 300)`
        const alpha = Math.min(1, Math.max(0.55, 0.5 + (0.5 * d.core) / 300));
        // Sampled colours were meant for a light page (#EEF0F4). Lift them for ink.
        const lift = (c: number) => Math.min(255, Math.round(c * 1.45 + 28));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgb(${lift(d.r)},${lift(d.g)},${lift(d.b)})`;
        roundedSquarePath(ctx, cx, cy, side, corner);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Dissolve into the ink background at the chest (like a soft crop)
      const fade = ctx.createLinearGradient(0, oy + drawH * 0.78, 0, oy + drawH);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(1, "rgba(0,0,0,1)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade;
      ctx.fillRect(ox - 8, oy + drawH * 0.78, drawW + 16, drawH * 0.24);
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    };

    loadBust()
      .then((bust) => {
        if (disposed) return;
        data = bust;
        host.dataset.ready = "true";
        paint(0);
      })
      .catch((err) => console.error(err));

    const ro = new ResizeObserver(() => paint(reduce ? 0 : (performance.now() - t0) / 1000));
    ro.observe(host);

    const loop = (now: number) => {
      if (disposed) return;
      paint((now - t0) / 1000);
      raf = requestAnimationFrame(loop);
    };
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={cn("pointer-events-none relative h-full w-full", className)}
      aria-hidden="true"
      data-halftone-bust
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
