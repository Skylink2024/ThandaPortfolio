'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/** Layers behind every page. Each moves at its own speed as you scroll, and leans toward the pointer. */
export function Backdrop() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth]');
        const scroll = gsap.timeline({
          scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 1.2 },
        });
        layers.forEach((layer) => {
          const depth = Number(layer.dataset.depth);
          scroll.to(layer, { yPercent: -depth * 36, rotate: depth * 14, ease: 'none' }, 0);
        });

        const movers = layers.map((layer) => {
          const depth = Number(layer.dataset.depth);
          return {
            x: gsap.quickTo(layer, 'x', { duration: 1.4, ease: 'power3.out' }),
            y: gsap.quickTo(layer, 'y', { duration: 1.4, ease: 'power3.out' }),
            depth,
          };
        });
        const onMove = (event: PointerEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5;
          const ny = event.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * m.depth * -60);
            m.y(ny * m.depth * -40);
          });
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="bd" aria-hidden="true">
      <div className="bd-grid" data-depth="0.15" />
      <div className="bd-orb bd-orb-a" data-depth="0.35" />
      <div className="bd-orb bd-orb-b" data-depth="0.6" />
      <div className="bd-orb bd-orb-c" data-depth="0.25" />
      <div className="bd-ring bd-ring-a" data-depth="0.45" />
      <div className="bd-ring bd-ring-b" data-depth="0.8" />
      <div className="bd-stars" data-depth="1" />
      <div className="bd-grain" />
    </div>
  );
}
