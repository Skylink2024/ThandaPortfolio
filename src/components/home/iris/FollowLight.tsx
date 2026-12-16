'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { FlowRibbon } from './FlowRibbon';

/**
 * Flowing cyan silk ribbons (the laptop-screen look).
 * Hidden on the hero; travels with scroll after that.
 */
export function FollowLight() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const draw = () => {
        const hero = document.querySelector('.hero-ion') as HTMLElement | null;
        const heroEnd = hero ? hero.offsetHeight * 0.92 : window.innerHeight * 0.92;
        const y = window.scrollY;

        if (y < heroEnd) {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          return;
        }

        el.style.visibility = 'visible';
        // Soft studio light only — never compete with glass copy.
        const fade = Math.min(0.22, (y - heroEnd) / (window.innerHeight * 0.5));
        el.style.opacity = String(fade);
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = y / max;
        el.style.transform = `translate3d(0, ${(-3 + p * 6).toFixed(2)}vh, 0)`;
      };

      draw();
      window.addEventListener('scroll', draw, { passive: true });
      window.addEventListener('resize', draw, { passive: true });
      return () => {
        window.removeEventListener('scroll', draw);
        window.removeEventListener('resize', draw);
      };
    });

    return () => mm.revert();
  });

  return (
    <div ref={root} className="follow-fluid" aria-hidden="true">
      <FlowRibbon className="follow-flow-canvas" intensity={0.4} />
    </div>
  );
}
