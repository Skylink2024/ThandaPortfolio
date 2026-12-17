"use client";

/**
 * Services hero figure — real 3D point-cloud head (face.bin) in black & white,
 * continuous 360° Y spin. Uses the ParticleForm WebGL pipeline.
 */

import { ParticleForm } from "@/components/ui/particle-form";
import { cn } from "@/lib/utils";

export function HalftoneBust({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none relative h-full w-full", className)}
      aria-hidden="true"
      data-halftone-bust
    >
      <ParticleForm
        shape="face"
        colour="#f4f4f2"
        background="transparent"
        density={1}
        brightness={1.35}
        pointSize={2.35}
        noiseAmount={0.35}
        rotation={0}
        spin={Math.PI * 2 / 14}
        interactive={false}
        zoom={1.05}
        offset={[0.06, -0.04]}
        className="absolute inset-0"
      />
    </div>
  );
}
