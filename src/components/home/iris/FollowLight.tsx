'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/**
 * A soft light that stays with you in the viewport.
 * Content scrolls past; this glow rides along as you move down the page.
 */
export function FollowLight() {
  const light = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = light.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const x = gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' });

      // Sit in the viewport, then lean a little with scroll and pointer.
      gsap.set(el, { x: window.innerWidth * 0.72, y: window.innerHeight * 0.42, opacity: 0.85 });

      const onScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = window.scrollY / max;
        // Slow diagonal walk across the screen as you travel the page.
        x(window.innerWidth * (0.62 + p * 0.18));
        y(window.innerHeight * (0.38 + Math.sin(p * Math.PI) * 0.12));
      };

      const onMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = window.scrollY / max;
        x(window.innerWidth * (0.62 + p * 0.18) + nx * 70);
        y(window.innerHeight * (0.38 + Math.sin(p * Math.PI) * 0.12) + ny * 50);
      };

      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('pointermove', onMove, { passive: true });
      gsap.to(el, { opacity: 1, duration: 1.6, ease: 'power2.out' });

      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('pointermove', onMove);
      };
    });

    return () => mm.revert();
  });

  return (
    <div ref={light} className="follow-light" aria-hidden="true">
      <span className="follow-light-core" />
      <span className="follow-light-soft" />
    </div>
  );
}
