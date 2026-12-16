'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Layered streams of light behind the page.
 * As you scroll, the water moves with you — near ribbons rush, far ones drift.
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
            scrub: 1.35,
            invalidateOnRefresh: true,
          },
        });

        layers.forEach((layer) => {
          const depth = Number(layer.dataset.depth);
          const drift = Number(layer.dataset.drift ?? 0);
          scroll.to(
            layer,
            {
              yPercent: -depth * 52,
              xPercent: drift,
              ease: 'none',
            },
            0,
          );
        });

        // Soft continuous flow along each ribbon (independent of scroll).
        gsap.utils.toArray<SVGPathElement>('.bd-flow-path').forEach((path, i) => {
          const length = path.getTotalLength();
          path.style.strokeDasharray = `${length * 0.28} ${length}`;
          gsap.fromTo(
            path,
            { strokeDashoffset: 0 },
            {
              strokeDashoffset: -length,
              duration: 18 + i * 6,
              ease: 'none',
              repeat: -1,
            },
          );
        });

        gsap.to('.bd-caustic', {
          backgroundPosition: '120% 80%',
          duration: 22,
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

      <div className="bd-stars bd-stars-far" data-depth="0.15" />

      {/* Far water — soft and slow */}
      <div className="bd-stream bd-stream-far" data-depth="0.25" data-drift="-4">
        <StreamSvg variant="far" />
      </div>
      <div className="bd-glow bd-glow-a" data-depth="0.28" />

      <div className="bd-caustic" data-depth="0.4" data-drift="3" />

      {/* Mid stream */}
      <div className="bd-stream bd-stream-mid" data-depth="0.55" data-drift="6">
        <StreamSvg variant="mid" />
      </div>
      <div className="bd-glow bd-glow-b" data-depth="0.5" />
      <div className="bd-stars bd-stars-mid" data-depth="0.6" />

      {/* Near stream — travels with you */}
      <div className="bd-stream bd-stream-near" data-depth="0.95" data-drift="-8">
        <StreamSvg variant="near" />
      </div>
      <div className="bd-glow bd-glow-c" data-depth="0.85" />
      <div className="bd-stars bd-stars-near" data-depth="1.05" />

      <div className="bd-vignette" />
      <div className="bd-grain" />
    </div>
  );
}

function StreamSvg({ variant }: { variant: 'far' | 'mid' | 'near' }) {
  const paths =
    variant === 'far'
      ? [
          'M-80 120 C 180 40, 320 280, 640 160 S 980 40, 1280 200 S 1500 360, 1680 280',
          'M-40 320 C 220 420, 420 180, 700 300 S 1040 460, 1360 280 S 1580 160, 1720 240',
        ]
      : variant === 'mid'
        ? [
            'M-100 200 C 160 80, 380 340, 620 200 S 920 60, 1180 240 S 1480 400, 1700 220',
            'M-60 420 C 200 300, 440 520, 720 380 S 1080 240, 1340 420 S 1560 520, 1740 360',
            'M-20 80 C 260 200, 480 40, 760 160 S 1100 300, 1400 120 S 1600 40, 1760 160',
          ]
        : [
            'M-120 260 C 140 140, 360 380, 600 240 S 900 100, 1160 280 S 1460 420, 1720 200',
            'M-80 480 C 180 360, 400 560, 680 440 S 1020 300, 1300 480 S 1540 580, 1760 400',
          ];

  return (
    <svg className="bd-stream-svg" viewBox="0 0 1600 640" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`bd-grad-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(160,180,255,0)" />
          <stop offset="35%" stopColor="rgba(190,205,255,0.55)" />
          <stop offset="55%" stopColor="rgba(255,255,255,0.7)" />
          <stop offset="75%" stopColor="rgba(140,160,255,0.45)" />
          <stop offset="100%" stopColor="rgba(120,140,255,0)" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <path
          key={i}
          className="bd-flow-path"
          d={d}
          fill="none"
          stroke={`url(#bd-grad-${variant})`}
          strokeWidth={variant === 'far' ? 28 : variant === 'mid' ? 14 : 7}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
