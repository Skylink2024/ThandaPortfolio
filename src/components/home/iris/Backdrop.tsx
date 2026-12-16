'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * A continuous galaxy behind the page. Near stars rush past; far clouds drift slowly.
 * Scrolling feels like traveling through deep space the whole way down.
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
            scrub: 1.4,
            invalidateOnRefresh: true,
          },
        });

        layers.forEach((layer) => {
          const depth = Number(layer.dataset.depth);
          scroll.to(
            layer,
            {
              yPercent: -depth * 55,
              scale: 1 + depth * 0.12,
              ease: 'none',
            },
            0,
          );
        });

        // Soft drift of the milky lane so it never feels frozen.
        gsap.to('.bd-lane', {
          xPercent: 8,
          rotate: 4,
          duration: 28,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });

        const movers = layers.map((layer) => {
          const depth = Number(layer.dataset.depth);
          return {
            x: gsap.quickTo(layer, 'x', { duration: 1.6, ease: 'power3.out' }),
            y: gsap.quickTo(layer, 'y', { duration: 1.6, ease: 'power3.out' }),
            depth,
          };
        });

        const onMove = (event: PointerEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5;
          const ny = event.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * m.depth * -70);
            m.y(ny * m.depth * -45);
          });
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener('load', refresh);
        return () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('load', refresh);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="bd" aria-hidden="true">
      <div className="bd-void" />

      {/* Far field — slow */}
      <div className="bd-stars bd-stars-far" data-depth="0.18" />
      <div className="bd-nebula bd-nebula-a" data-depth="0.22" />
      <div className="bd-nebula bd-nebula-b" data-depth="0.28" />

      {/* Mid field */}
      <div className="bd-lane" data-depth="0.4" />
      <div className="bd-nebula bd-nebula-c" data-depth="0.48" />
      <div className="bd-ring bd-ring-a" data-depth="0.52" />
      <div className="bd-stars bd-stars-mid" data-depth="0.62" />
      <div className="bd-orb bd-orb-a" data-depth="0.55" />
      <div className="bd-orb bd-orb-b" data-depth="0.7" />

      {/* Near field — rushes past */}
      <div className="bd-ring bd-ring-b" data-depth="0.85" />
      <div className="bd-orb bd-orb-c" data-depth="0.9" />
      <div className="bd-stars bd-stars-near" data-depth="1.15" />
      <div className="bd-dust" data-depth="1.35" />

      <div className="bd-vignette" />
      <div className="bd-grain" />
    </div>
  );
}
