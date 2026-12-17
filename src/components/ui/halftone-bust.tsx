"use client";

/**
 * Oversized 3D point-cloud bust (head / neck / chest) for page heroes.
 * Soft-fades below the chest so the rest tucks under the section below.
 */

import { ParticleForm } from "@/components/ui/particle-form";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

export function HalftoneBust({
  className,
  colour = "#f4f4f2",
}: {
  className?: string;
  /** Point colour — white for Services, brand red for Plans. */
  colour?: string;
}) {
  const mobile = useMediaQuery("(max-width: 767px)");

  return (
    <div
      className={cn("pointer-events-none relative h-full w-full", className)}
      aria-hidden="true"
      data-halftone-bust
    >
      <ParticleForm
        shape="face"
        colour={colour}
        background="transparent"
        /* Mobile LOD drops density; bump density + size so the face still reads solid */
        density={mobile ? 1.55 : 1}
        brightness={mobile ? 1.9 : 1.55}
        pointSize={mobile ? 3.2 : 2.6}
        noiseAmount={0.25}
        rotation={0}
        spin={Math.PI * 2 / 14}
        interactive={false}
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
