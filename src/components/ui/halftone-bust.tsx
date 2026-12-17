"use client";

/**
 * Services hero figure — oversized 3D point-cloud bust (head / neck / chest)
 * parked in the lower corner; anything below the chest dissolves and tucks
 * under the section that follows.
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
        brightness={1.55}
        pointSize={2.6}
        noiseAmount={0.25}
        rotation={0}
        spin={Math.PI * 2 / 14}
        interactive={false}
        /*
         * Fit to the tall overflowing shell: keep scale modest so head+neck+chest
         * occupy the visible hero band; lower torso hangs under the next section.
         */
        zoom={1.12}
        offset={[0.16, -0.02]}
        fadeY={-0.34}
        fadeLen={0.48}
        className="absolute inset-0"
      />
      <style>{`
        [data-halftone-bust]{
          -webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 62%,rgba(0,0,0,.5) 82%,transparent 100%);
          mask-image:linear-gradient(to bottom,#000 0%,#000 62%,rgba(0,0,0,.5) 82%,transparent 100%);
        }
      `}</style>
    </div>
  );
}
