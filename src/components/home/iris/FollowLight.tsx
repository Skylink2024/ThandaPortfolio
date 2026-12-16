'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/**
 * A thin seam of light and stars that travels with you.
 * Not a soft blob — more like moving through a galaxy along a bright edge.
 */
export function FollowLight() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const x = gsap.quickTo(el, 'x', { duration: 1.25, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration: 1.25, ease: 'power3.out' });
      const rot = gsap.quickTo(el, 'rotation', { duration: 1.6, ease: 'power3.out' });

      const place = (pointerX = 0, pointerY = 0) => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = window.scrollY / max;
        // Cross the field as you travel the page — a journey, not a stuck blob.
        x(window.innerWidth * (0.12 + p * 0.62) + pointerX * 40);
        y(window.innerHeight * (0.22 + Math.sin(p * Math.PI * 1.15) * 0.28) + pointerY * 30);
        rot(-18 + p * 36);
      };

      place();
      gsap.to(el, { opacity: 1, duration: 1.8, ease: 'power2.out' });

      // Stars along the seam drift slowly forward — sense of travel.
      gsap.to('.follow-star', {
        x: '+=18',
        y: '-=10',
        duration: 7,
        ease: 'sine.inOut',
        stagger: { each: 0.35, repeat: -1, yoyo: true },
      });

      const onScroll = () => place();
      const onMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        place(event.clientX / window.innerWidth - 0.5, event.clientY / window.innerHeight - 0.5);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('pointermove', onMove, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('pointermove', onMove);
      };
    });

    return () => mm.revert();
  });

  return (
    <div ref={root} className="follow-seam" aria-hidden="true">
      <svg className="follow-seam-svg" viewBox="0 0 640 360" fill="none">
        <defs>
          <linearGradient id="follow-seam-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(180,190,255,0)" />
            <stop offset="22%" stopColor="rgba(170,185,255,0.35)" />
            <stop offset="48%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="72%" stopColor="rgba(150,165,255,0.4)" />
            <stop offset="100%" stopColor="rgba(120,140,255,0)" />
          </linearGradient>
          <linearGradient id="follow-seam-soft" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(90,100,220,0)" />
            <stop offset="50%" stopColor="rgba(110,120,255,0.35)" />
            <stop offset="100%" stopColor="rgba(90,100,220,0)" />
          </linearGradient>
          <filter id="follow-seam-glow" x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Soft outer wake */}
        <path
          d="M20 210 C 140 120, 260 280, 380 170 S 540 80, 620 150"
          stroke="url(#follow-seam-soft)"
          strokeWidth="22"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Sharp seam */}
        <path
          className="follow-seam-line"
          d="M28 208 C 148 128, 268 272, 388 168 S 548 88, 612 148"
          stroke="url(#follow-seam-grad)"
          strokeWidth="1.6"
          strokeLinecap="round"
          filter="url(#follow-seam-glow)"
        />
        {/* Tiny secondary seam */}
        <path
          d="M80 230 C 200 160, 300 250, 420 190 S 540 130, 590 170"
          stroke="rgba(200,210,255,0.35)"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Star dust along the journey */}
      <span className="follow-star" style={{ left: '12%', top: '58%' }} />
      <span className="follow-star follow-star-sm" style={{ left: '22%', top: '48%' }} />
      <span className="follow-star" style={{ left: '34%', top: '62%' }} />
      <span className="follow-star follow-star-sm" style={{ left: '41%', top: '44%' }} />
      <span className="follow-star follow-star-lg" style={{ left: '52%', top: '50%' }} />
      <span className="follow-star follow-star-sm" style={{ left: '61%', top: '40%' }} />
      <span className="follow-star" style={{ left: '72%', top: '46%' }} />
      <span className="follow-star follow-star-sm" style={{ left: '81%', top: '38%' }} />
      <span className="follow-star" style={{ left: '88%', top: '44%' }} />
    </div>
  );
}
