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

const MAP = 128;

/** A circular rim bend, stretched onto round controls. */
function circleMap() {
  const canvas = document.createElement('canvas');
  canvas.width = MAP;
  canvas.height = MAP;
  const context = canvas.getContext('2d');
  if (!context) return '';
  const image = context.createImageData(MAP, MAP);
  const radius = MAP / 2;
  for (let y = 0; y < MAP; y += 1) {
    for (let x = 0; x < MAP; x += 1) {
      const dx = (x + 0.5 - radius) / radius;
      const dy = (y + 0.5 - radius) / radius;
      const dist = Math.hypot(dx, dy);
      let ox = 0;
      let oy = 0;
      if (dist < 1) {
        const edge = Math.max(0, (dist - 0.55) / 0.45) ** 2.2;
        const pull = 0.22 + 0.82 * edge;
        ox = -dx * pull;
        oy = -dy * pull;
      }
      const index = (y * MAP + x) * 4;
      image.data[index] = Math.round(128 + ox * 127);
      image.data[index + 1] = Math.round(128 + oy * 127);
      image.data[index + 2] = 128;
      image.data[index + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
}

/** A rounded slab, stretched onto buttons, chips and cards. */
function slabMap() {
  const canvas = document.createElement('canvas');
  canvas.width = MAP;
  canvas.height = MAP;
  const context = canvas.getContext('2d');
  if (!context) return '';
  const image = context.createImageData(MAP, MAP);
  const half = MAP / 2;
  const rad = 28;
  const sd = (px: number, py: number) => {
    const qx = Math.abs(px) - half + rad;
    const qy = Math.abs(py) - half + rad;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
  };
  for (let y = 0; y < MAP; y += 1) {
    for (let x = 0; x < MAP; x += 1) {
      const px = x + 0.5 - half;
      const py = y + 0.5 - half;
      const dist = sd(px, py);
      let ox = 0;
      let oy = 0;
      if (dist < 0.5) {
        const nx = sd(px + 1, py) - sd(px - 1, py);
        const ny = sd(px, py + 1) - sd(px, py - 1);
        const len = Math.hypot(nx, ny) || 1;
        const inside = Math.min(1, Math.max(0, -dist) / half);
        const rim = (1 - inside) ** 1.35;
        const pull = rim * 0.92 + inside * 0.16;
        ox = (nx / len) * pull;
        oy = (ny / len) * pull;
      }
      const index = (y * MAP + x) * 4;
      image.data[index] = Math.round(128 + Math.max(-1, Math.min(1, ox)) * 127);
      image.data[index + 1] = Math.round(128 + Math.max(-1, Math.min(1, oy)) * 127);
      image.data[index + 2] = 128;
      image.data[index + 3] = dist < 0.5 ? 255 : 0;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
}

type Box = { x: number; y: number; w: number; h: number; r: number };

function readBox(el: HTMLElement): Box {
  const bounds = el.getBoundingClientRect();
  const radius = Number.parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  return {
    x: bounds.left,
    y: bounds.top,
    w: bounds.width,
    h: bounds.height,
    r: Math.min(radius, bounds.width / 2, bounds.height / 2),
  };
}

/**
 * The nearest small control inside a glass panel: a link, a button, a chip, or a compact panel.
 * Large cards stay glass on their own. A second sheet over them bends the type.
 */
function pickTarget(start: Element | null): HTMLElement | null {
  if (!(start instanceof Element) || !start.closest('.home-sky .glass')) return null;
  let node: Element | null = start;
  while (node) {
    if (!node.closest('.home-sky')) return null;
    if (node instanceof HTMLElement) {
      if (node.matches('a, button')) {
        const control = node.getBoundingClientRect();
        if (control.width <= 480 && control.height <= 96) return node;
        return null;
      }
      const box = node.getBoundingClientRect();
      const radius = Number.parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0;
      const chip =
        !node.classList.contains('glass') &&
        box.width >= 36 &&
        box.height >= 24 &&
        box.height <= 80 &&
        box.width <= 360 &&
        radius >= 14;
      if (chip) return node;
      if (node.classList.contains('glass')) {
        if (box.width > 280 || box.height > 96) return null;
        return node;
      }
    }
    node = node.parentElement;
  }
  return null;
}

/**
 * Refractive glass that takes the size and shape of the control under the pointer.
 * It stays on that control. It does not travel across the rest of the page.
 */
export function LiquidCursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const nodeRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<SVGFilterElement>(null);
  const imageRef = useRef<SVGFEImageElement>(null);
  const displaceRef = useRef<SVGFEDisplacementMapElement>(null);
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    const node = nodeRef.current;
    const filter = filterRef.current;
    const image = imageRef.current;
    const displace = displaceRef.current;
    if (!node || !filter || !image || !displace) return;

    const maps = { circle: circleMap(), slab: slabMap() };
    const state = {
      x: 0,
      y: 0,
      w: 0,
      h: 0,
      r: 0,
      vx: 0,
      vy: 0,
      vw: 0,
      vh: 0,
      vr: 0,
      tx: 0,
      ty: 0,
      tw: 0,
      th: 0,
      tr: 0,
      seen: false,
    };
    let frame = 0;
    let running = false;
    let current: HTMLElement | null = null;
    let shape = '';

    const paint = () => {
      const width = Math.max(state.w, 0);
      const height = Math.max(state.h, 0);
      node.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
      node.style.width = `${width}px`;
      node.style.height = `${height}px`;
      node.style.borderRadius = `${state.r}px`;
      if (width < 2 || height < 2) return;
      const next = state.r >= Math.min(width, height) / 2 - 1 ? 'circle' : 'slab';
      if (next !== shape) {
        shape = next;
        image.setAttribute('href', maps[next]);
      }
      filter.setAttribute('width', width.toFixed(1));
      filter.setAttribute('height', height.toFixed(1));
      image.setAttribute('width', width.toFixed(1));
      image.setAttribute('height', height.toFixed(1));
      const shortest = Math.min(width, height);
      displace.setAttribute('scale', String(Math.round(Math.min(36, Math.max(16, shortest * 0.42)))));
    };

    const tick = () => {
      const step = (value: number, target: number, velocity: number) => {
        const nextVelocity = (velocity + (target - value) * 0.22) * 0.62;
        return [value + nextVelocity, nextVelocity] as const;
      };
      [state.x, state.vx] = step(state.x, state.tx, state.vx);
      [state.y, state.vy] = step(state.y, state.ty, state.vy);
      [state.w, state.vw] = step(state.w, state.tw, state.vw);
      [state.h, state.vh] = step(state.h, state.th, state.vh);
      [state.r, state.vr] = step(state.r, state.tr, state.vr);
      paint();
      const settled =
        Math.abs(state.tx - state.x) < 0.4 &&
        Math.abs(state.ty - state.y) < 0.4 &&
        Math.abs(state.tw - state.w) < 0.4 &&
        Math.abs(state.th - state.h) < 0.4 &&
        Math.abs(state.tr - state.r) < 0.4;
      if (settled) {
        state.x = state.tx;
        state.y = state.ty;
        state.w = state.tw;
        state.h = state.th;
        state.r = state.tr;
        paint();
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

    const follow = (el: HTMLElement, snap: boolean) => {
      const box = readBox(el);
      const far =
        state.seen &&
        Math.hypot(box.x + box.w / 2 - (state.x + state.w / 2), box.y + box.h / 2 - (state.y + state.h / 2)) > 280;
      state.tx = box.x;
      state.ty = box.y;
      state.tw = box.w;
      state.th = box.h;
      state.tr = box.r;
      if (!state.seen || snap || far) {
        state.seen = true;
        state.x = box.x;
        state.y = box.y;
        state.w = box.w;
        state.h = box.h;
        state.r = box.r;
        state.vx = 0;
        state.vy = 0;
        state.vw = 0;
        state.vh = 0;
        state.vr = 0;
        paint();
      } else {
        kick();
      }
      node.style.opacity = '1';
    };

    const hide = () => {
      current = null;
      state.seen = false;
      node.style.opacity = '0';
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const next = pickTarget(event.target instanceof Element ? event.target : null);
      if (!next) {
        if (current) hide();
        return;
      }
      const changed = next !== current;
      current = next;
      follow(next, changed && !state.seen);
    };

    const onScroll = () => {
      if (!current) return;
      follow(current, true);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll, true);
      document.documentElement.removeEventListener('pointerleave', hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" focusable="false" className="pointer-events-none absolute">
        <filter
          ref={filterRef}
          id="lg-lens-cursor"
          x="0"
          y="0"
          width="32"
          height="32"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage ref={imageRef} x="0" y="0" width="32" height="32" preserveAspectRatio="none" result="map" />
          <feDisplacementMap
            ref={displaceRef}
            in="SourceGraphic"
            in2="map"
            scale={16}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div
        ref={nodeRef}
        aria-hidden="true"
        className="lens-cursor pointer-events-none fixed top-0 left-0 z-[90] opacity-0"
      />
    </>
  );
}
