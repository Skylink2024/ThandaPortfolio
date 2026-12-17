'use client';

import { useEffect, useId, useRef, type PointerEvent, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface LiquidGlassProps {
  children: ReactNode;
  className?: string;
  /** `light` is daylight glass. `dark` is a lens on a deeper ground. */
  tone?: 'light' | 'dark';
  /** Gentle float. Off when the visitor prefers reduced motion. */
  float?: boolean;
  /** A firmer daylight fill, so type stays readable on a photograph. */
  firm?: boolean;
}

const MAP = 96;

function drawLens(canvas: HTMLCanvasElement, x: number, y: number, amount: number) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const image = context.createImageData(MAP, MAP);
  const data = image.data;
  const cx = x * (MAP - 1);
  const cy = y * (MAP - 1);
  const radius = MAP * 0.46;

  for (let row = 0; row < MAP; row += 1) {
    for (let col = 0; col < MAP; col += 1) {
      const dx = (col - cx) / radius;
      const dy = (row - cy) / radius;
      const dist = Math.hypot(dx, dy);
      let ox = 0;
      let oy = 0;
      if (dist < 1 && amount > 0) {
        const falloff = (1 - dist) ** 2;
        ox = dx * falloff * amount;
        oy = dy * falloff * amount;
      }
      const index = (row * MAP + col) * 4;
      data[index] = Math.max(0, Math.min(255, 128 + ox * 110));
      data[index + 1] = Math.max(0, Math.min(255, 128 + oy * 110));
      data[index + 2] = 128;
      data[index + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);
}

/**
 * A glass lens. Blur lives on a layer behind the type.
 * While the pointer is on it, an SVG displacement map bends that layer
 * around the cursor, and the specular highlight follows.
 */
export function LiquidGlass({
  children,
  className,
  tone = 'light',
  float = false,
  firm = false,
}: LiquidGlassProps) {
  const reduced = useReducedMotion();
  const rawId = useId().replace(/:/g, '');
  const filterId = `lg-lens-${rawId}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<SVGFEImageElement>(null);
  const displaceRef = useRef<SVGFEDisplacementMapElement>(null);
  const pointer = useRef({ x: 0.35, y: 0.3, tx: 0.35, ty: 0.3, amount: 0, target: 0 });
  const frame = useRef(0);
  const tickRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = MAP;
    canvas.height = MAP;

    let running = true;

    function tick() {
      if (!running) return;
      const state = pointer.current;
      state.x += (state.tx - state.x) * 0.18;
      state.y += (state.ty - state.y) * 0.18;
      state.amount += (state.target - state.amount) * 0.14;

      const root = rootRef.current;
      if (root) {
        root.style.setProperty('--lx', `${state.x * 100}%`);
        root.style.setProperty('--ly', `${state.y * 100}%`);
      }

      if (!reduced && canvas && imageRef.current && displaceRef.current) {
        drawLens(canvas, state.x, state.y, state.amount);
        const url = canvas.toDataURL();
        imageRef.current.setAttribute('href', url);
        displaceRef.current.setAttribute('scale', String(Math.round(state.amount * 72)));
      }

      const moving =
        Math.abs(state.tx - state.x) > 0.004 ||
        Math.abs(state.ty - state.y) > 0.004 ||
        Math.abs(state.target - state.amount) > 0.02 ||
        state.amount > 0.02;

      if (moving && !reduced) frame.current = window.requestAnimationFrame(tick);
      else frame.current = 0;
    }

    tickRef.current = tick;

    return () => {
      running = false;
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [reduced]);

  function wake() {
    if (reduced || frame.current) return;
    frame.current = window.requestAnimationFrame(() => tickRef.current());
  }

  function track(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current.tx = (event.clientX - bounds.left) / bounds.width;
    pointer.current.ty = (event.clientY - bounds.top) / bounds.height;
    pointer.current.target = 1;
    wake();
  }

  return (
    <div
      ref={rootRef}
      onPointerMove={track}
      onPointerEnter={track}
      onPointerLeave={() => {
        pointer.current.target = 0;
        wake();
      }}
      className={cn(
        'lg lg-optical',
        tone === 'dark' ? 'lg-dark' : 'lg-light',
        firm && 'lg-firm',
        float && !reduced && 'lg-float',
        className,
      )}
    >
      {!reduced ? (
        <>
        <canvas ref={canvasRef} className="lg-filter" width={MAP} height={MAP} aria-hidden="true" />
        <svg className="lg-filter" aria-hidden="true">
          <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="soft" />
            <feImage ref={imageRef} width="100%" height="100%" result="map" preserveAspectRatio="none" />
            <feDisplacementMap
              ref={displaceRef}
              in="soft"
              in2="map"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
        </>
      ) : null}
      <div
        className={cn('lg-lens', tone === 'dark' ? 'lg-lens-dark' : 'lg-lens-light')}
        style={
          reduced
            ? undefined
            : {
                backdropFilter: `url(#${filterId})`,
                WebkitBackdropFilter: `url(#${filterId})`,
              }
        }
        aria-hidden="true"
      />
      <span className="lg-sheen" aria-hidden="true" />
      {children}
    </div>
  );
}
