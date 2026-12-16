'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

const PATH = 'M 22 0 C 34 16, 48 26, 44 40 S 26 56, 52 68 S 82 82, 58 100';

/**
 * One continuous luminous path that fills in as you scroll —
 * bigger and solid, not a thin floating strip.
 */
export function FollowLight() {
  const root = useRef<HTMLDivElement>(null);
  const maskRef = useRef<SVGRectElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);

  useGSAP(() => {
    const el = root.current;
    const mask = maskRef.current;
    const path = pathRef.current;
    const tip = tipRef.current;
    if (!el || !mask || !path || !tip) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const length = path.getTotalLength();
      gsap.set(el, { opacity: 1 });

      const draw = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        mask.setAttribute('height', String(Math.max(2, p * 100)));

        const point = path.getPointAtLength(length * p);
        tip.setAttribute('cx', String(point.x));
        tip.setAttribute('cy', String(point.y));
        tip.style.opacity = p < 0.03 ? '0' : '1';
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
    <div ref={root} className="follow-line" aria-hidden="true">
      <svg className="follow-line-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="follow-line-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(150,165,255,0.2)" />
            <stop offset="40%" stopColor="rgba(200,210,255,0.9)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.95)" />
          </linearGradient>
          <filter id="follow-line-glow" x="-60%" y="-8%" width="220%" height="116%">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="follow-line-clip">
            <rect ref={maskRef} x="0" y="0" width="100" height="2" />
          </clipPath>
        </defs>

        {/* Dim full track — always continuous */}
        <path
          d={PATH}
          fill="none"
          stroke="rgba(120,140,255,0.2)"
          strokeWidth="2.8"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Bright reveal — one continuous line growing with scroll */}
        <g clipPath="url(#follow-line-clip)">
          <path
            d={PATH}
            fill="none"
            stroke="rgba(100,120,255,0.4)"
            strokeWidth="16"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            ref={pathRef}
            d={PATH}
            fill="none"
            stroke="url(#follow-line-grad)"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#follow-line-glow)"
            vectorEffect="non-scaling-stroke"
          />
        </g>

        <circle
          ref={tipRef}
          r="1.1"
          fill="#fff"
          opacity="0"
          filter="url(#follow-line-glow)"
        />
      </svg>
    </div>
  );
}
