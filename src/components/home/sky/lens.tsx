'use client';

import { useEffect, useRef } from 'react';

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

export const SPOT = 112;

function lensMap(size: number) {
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
        const pull = 0.22 + 0.82 * edge;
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

/** One shared lens map. Each glass panel positions its own spot inside itself. */
export function SpotFilter() {
  const imageRef = useRef<SVGFEImageElement>(null);
  useEffect(() => {
    const url = lensMap(SPOT);
    imageRef.current?.setAttribute('href', url);
  }, []);
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="pointer-events-none absolute">
      <filter id="lg-lens-spot" x="0" y="0" width={SPOT} height={SPOT} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feImage ref={imageRef} x="0" y="0" width={SPOT} height={SPOT} preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale={64} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
