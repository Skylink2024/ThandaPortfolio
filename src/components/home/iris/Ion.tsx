'use client';

import dynamic from 'next/dynamic';

const ShaderAnimation = dynamic(
  () => import('@/components/ui/shader-animation').then((mod) => mod.ShaderAnimation),
  { ssr: false },
);

const DUST = [
  { x: '18%', y: '46%', d: '7s', delay: '2.2s' },
  { x: '26%', y: '54%', d: '9s', delay: '3.1s' },
  { x: '34%', y: '58%', d: '6.5s', delay: '2.6s' },
  { x: '42%', y: '61%', d: '8s', delay: '4s' },
  { x: '47%', y: '63%', d: '7.5s', delay: '2.9s' },
  { x: '53%', y: '62%', d: '6s', delay: '3.6s' },
  { x: '58%', y: '60%', d: '8.5s', delay: '2.4s' },
  { x: '66%', y: '57%', d: '7s', delay: '4.4s' },
  { x: '74%', y: '52%', d: '9.5s', delay: '3.3s' },
  { x: '82%', y: '44%', d: '6.8s', delay: '2.8s' },
  { x: '38%', y: '66%', d: '10s', delay: '5s' },
  { x: '62%', y: '66%', d: '9s', delay: '5.4s' },
] as const;

/** The ion arc for the opening: fluid light inside, then the sweep, flash and dust. */
export function Ion() {
  return (
    <div className="ion" aria-hidden="true">
      <div className="ion-grid" />
      <div className="ion-haze" />
      <div className="ion-shader">
        <ShaderAnimation className="h-full w-full" tint="#6f80ff" tintMix={0.9} intensity={0.7} speed={0.6} />
      </div>
      <div className="ion-sky">
        <div className="ion-arc ion-bloom">
          <i />
        </div>
        <div className="ion-arc ion-glow">
          <i />
        </div>
        <div className="ion-arc ion-core">
          <i />
        </div>
        <div className="ion-arc ion-spark">
          <i />
        </div>
        <div className="ion-flash" />
      </div>
      {DUST.map((dot) => (
        <span
          key={`${dot.x}-${dot.y}`}
          className="ion-dust"
          style={{ '--x': dot.x, '--y': dot.y, '--d': dot.d, '--delay': dot.delay } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
