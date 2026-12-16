'use client';

import dynamic from 'next/dynamic';

const ShaderAnimation = dynamic(
  () => import('@/components/ui/shader-animation').then((mod) => mod.ShaderAnimation),
  { ssr: false },
);

/**
 * Calm ion light for the opening — already present, breathing.
 * No crystal flash / dust burst on reload.
 */
export function Ion() {
  return (
    <div className="ion ion-calm" aria-hidden="true">
      <div className="ion-grid" />
      <div className="ion-haze" />
      <div className="ion-shader">
        <ShaderAnimation className="h-full w-full" tint="#6f80ff" tintMix={0.92} intensity={0.48} speed={0.4} maxDpr={1.25} />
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
      </div>
    </div>
  );
}
