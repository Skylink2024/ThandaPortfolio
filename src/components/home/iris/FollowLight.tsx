'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/** Sweeping aurora ribbon — user-space strokes so dash reveal stays continuous. */
const PATH = 'M 18 0 C 32 11, 48 21, 42 35 S 20 52, 44 62 S 78 74, 62 86 S 46 94, 52 100';

/**
 * A vivid aurora ribbon that blooms as you scroll —
 * cyan → ice → soft violet, one unbroken path.
 */
export function FollowLight() {
  const root = useRef<HTMLDivElement>(null);
  const wakeRef = useRef<SVGPathElement>(null);
  const bodyRef = useRef<SVGPathElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = root.current;
    const wake = wakeRef.current;
    const body = bodyRef.current;
    const core = coreRef.current;
    const tip = tipRef.current;
    if (!el || !wake || !body || !core || !tip) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const length = core.getTotalLength();
      const paths = [wake, body, core];
      paths.forEach((path) => {
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });
      gsap.set(el, { opacity: 1 });

      const draw = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        const offset = length * (1 - p);
        paths.forEach((path) => {
          path.style.strokeDashoffset = String(offset);
        });

        const svg = core.ownerSVGElement;
        if (!svg) return;
        const point = core.getPointAtLength(length * p);
        const ctm = core.getScreenCTM();
        if (!ctm) return;
        const screen = svg.createSVGPoint();
        screen.x = point.x;
        screen.y = point.y;
        const mapped = screen.matrixTransform(ctm);
        tip.style.transform = `translate3d(${mapped.x}px, ${mapped.y}px, 0)`;
        tip.style.opacity = p < 0.02 ? '0' : '1';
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
          <linearGradient id="follow-aurora" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="52" y2="100">
            <stop offset="0%" stopColor="#3ecfff" />
            <stop offset="28%" stopColor="#7b9dff" />
            <stop offset="52%" stopColor="#ffffff" />
            <stop offset="78%" stopColor="#d4a8ff" />
            <stop offset="100%" stopColor="#9b7dff" />
          </linearGradient>
          <linearGradient id="follow-wake" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="52" y2="100">
            <stop offset="0%" stopColor="rgba(62, 207, 255, 0.55)" />
            <stop offset="50%" stopColor="rgba(130, 150, 255, 0.4)" />
            <stop offset="100%" stopColor="rgba(180, 130, 255, 0.5)" />
          </linearGradient>
        </defs>

        <path d={PATH} fill="none" stroke="rgba(140, 180, 255, 0.14)" strokeWidth="1.4" strokeLinecap="round" />

        <path
          ref={wakeRef}
          className="follow-wake"
          d={PATH}
          fill="none"
          stroke="url(#follow-wake)"
          strokeWidth="4.8"
          strokeLinecap="round"
        />
        <path
          ref={bodyRef}
          d={PATH}
          fill="none"
          stroke="url(#follow-aurora)"
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity="0.95"
        />
        <path
          ref={coreRef}
          d={PATH}
          fill="none"
          stroke="rgba(255,255,255,0.95)"
          strokeWidth="0.35"
          strokeLinecap="round"
        />
      </svg>

      <span ref={tipRef} className="follow-line-tip" />
    </div>
  );
}
