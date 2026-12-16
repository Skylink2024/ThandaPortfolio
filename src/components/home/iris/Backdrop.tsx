'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Living night sky behind the page —
 * aurora washes, nebula light, stars drifting at different depths.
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

        gsap.to('.bd-aurora-a', {
          xPercent: 8,
          yPercent: -6,
          duration: 18,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
        gsap.to('.bd-aurora-b', {
          xPercent: -10,
          yPercent: 8,
          duration: 22,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
        gsap.to('.bd-nebula', {
          scale: 1.08,
          duration: 26,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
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
      <div className="bd-horizon" data-depth="0.15" />
      <div className="bd-stars bd-stars-far" data-depth="0.2" />
      <div className="bd-aurora bd-aurora-a" data-depth="0.28" />
      <div className="bd-glow bd-glow-a" data-depth="0.3" />
      <div className="bd-nebula" data-depth="0.4" />
      <div className="bd-aurora bd-aurora-b" data-depth="0.48" />
      <div className="bd-glow bd-glow-b" data-depth="0.55" />
      <div className="bd-stars bd-stars-mid" data-depth="0.65" />
      <div className="bd-glow bd-glow-c" data-depth="0.85" />
      <div className="bd-glow bd-glow-d" data-depth="0.95" />
      <div className="bd-stars bd-stars-near" data-depth="1.1" />
      <div className="bd-vignette" />
      <div className="bd-grain" />
    </div>
  );
}
