'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';

function subscribeMedia(query: string) {
  return (onChange: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  };
}

function useMedia(query: string, server = false) {
  return useSyncExternalStore(subscribeMedia(query), () => window.matchMedia(query).matches, () => server);
}

function isChromium() {
  const nav = navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } };
  return !!nav.userAgentData?.brands?.some((brand) => /Chromium|Google Chrome|Microsoft Edge/.test(brand.brand));
}

/** Chromium can refract through an SVG displacement map. Other browsers keep the frosted lens. */
export function RefractFlag() {
  useEffect(() => {
    if (!isChromium()) return;
    document.documentElement.classList.add('lg-refract');
    return () => document.documentElement.classList.remove('lg-refract');
  }, []);
  return null;
}

function lensMap(size: number, rim = 0.82, mag = 0.22) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) return '';
  const image = context.createImageData(size, size);
  const radius = size / 2;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = (x + 0.5 - radius) / radius;
      const dy = (y + 0.5 - radius) / radius;
      const dist = Math.hypot(dx, dy);
      let ox = 0;
      let oy = 0;
      if (dist < 1) {
        const edge = Math.max(0, (dist - 0.55) / 0.45) ** 2.2;
        const pull = mag + rim * edge;
        ox = -dx * pull;
        oy = -dy * pull;
      }
      const index = (y * size + x) * 4;
      image.data[index] = Math.round(128 + ox * 127);
      image.data[index + 1] = Math.round(128 + oy * 127);
      image.data[index + 2] = 128;
      image.data[index + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
}

function LensFilter({ id, size, scale }: { id: string; size: number; scale: number }) {
  const imageRef = useRef<SVGFEImageElement>(null);
  useEffect(() => {
    const url = lensMap(size);
    imageRef.current?.setAttribute('href', url);
  }, [size]);
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="pointer-events-none absolute">
      <filter id={id} x="0" y="0" width={size} height={size} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feImage ref={imageRef} x="0" y="0" width={size} height={size} preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

const CURSOR = 132;

/**
 * A drop of glass that follows the pointer on a spring.
 * It stretches with speed, grows over links, and presses in on click.
 * Scale only: rotating a backdrop-filtered element misplaces the map in Chromium.
 */
export function LiquidCursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const nodeRef = useRef<HTMLDivElement>(null);
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    const node = nodeRef.current;
    if (!node) return;
    const state = {
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      tx: -200,
      ty: -200,
      scale: 0.4,
      vs: 0,
      seen: false,
    };
    let frame = 0;
    let running = false;
    let down = false;
    let over = false;

    const tick = () => {
      state.vx = (state.vx + (state.tx - state.x) * 0.16) * 0.72;
      state.vy = (state.vy + (state.ty - state.y) * 0.16) * 0.72;
      state.x += state.vx;
      state.y += state.vy;
      const target = (over ? 1.45 : 1) * (down ? 0.82 : 1);
      state.vs = (state.vs + (target - state.scale) * 0.18) * 0.68;
      state.scale += state.vs;
      const speed = Math.hypot(state.vx, state.vy);
      const ax = Math.min(Math.abs(state.vx) / 70, 0.28);
      const ay = Math.min(Math.abs(state.vy) / 70, 0.28);
      const sx = state.scale * (1 + ax - ay * 0.5);
      const sy = state.scale * (1 + ay - ax * 0.5);
      node.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      const settled =
        speed < 0.02 &&
        Math.abs(state.tx - state.x) < 0.1 &&
        Math.abs(state.ty - state.y) < 0.1 &&
        Math.abs(target - state.scale) < 0.002;
      if (settled) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      state.tx = event.clientX - CURSOR / 2;
      state.ty = event.clientY - CURSOR / 2;
      if (!state.seen) {
        state.seen = true;
        state.x = state.tx;
        state.y = state.ty;
        node.style.opacity = '1';
      }
      const target = event.target instanceof Element ? event.target : null;
      over = !!target?.closest('a, button, [data-lens="grow"]');
      kick();
    };
    const onDown = () => {
      down = true;
      kick();
    };
    const onUp = () => {
      down = false;
      kick();
    };
    const onLeave = () => {
      node.style.opacity = '0';
      state.seen = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <LensFilter id="lg-lens-cursor" size={CURSOR} scale={70} />
      <div
        ref={nodeRef}
        aria-hidden="true"
        className="lens lens-cursor fixed top-0 left-0 z-[90] opacity-0 transition-opacity duration-300"
        style={{ width: CURSOR, height: CURSOR, transform: 'translate3d(-200px,-200px,0)' }}
      />
    </>
  );
}
