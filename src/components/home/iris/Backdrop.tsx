'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Quiet depth behind the page — same dark as the hero.
 * Layers drift at different speeds so scrolling feels like moving through space.
 */
export function Backdrop() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth]');
        const scroll = gsap.timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: 0,
            end: 'max',
            scrub: 1.5,
            invalidateOnRefresh: true,
          },
        });

        layers.forEach((layer) => {
          const depth = Number(layer.dataset.depth);
          scroll.to(layer, { yPercent: -depth * 48, ease: 'none' }, 0);
        });

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener('load', refresh);
        return () => window.removeEventListener('load', refresh);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="bd" aria-hidden="true">
      <div className="bd-void" />
      <div className="bd-stars bd-stars-far" data-depth="0.2" />
      <div className="bd-glow bd-glow-a" data-depth="0.3" />
      <div className="bd-glow bd-glow-b" data-depth="0.55" />
      <div className="bd-stars bd-stars-mid" data-depth="0.65" />
      <div className="bd-glow bd-glow-c" data-depth="0.85" />
      <div className="bd-stars bd-stars-near" data-depth="1.1" />
      <div className="bd-vignette" />
      <div className="bd-grain" />
    </div>
  );
}
