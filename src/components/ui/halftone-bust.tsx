"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Sampled StackSide-style halftone bust (from `public/figures/halftone-bust.png`).
 * Soft-dot redraw of the reference — used on the Services hero.
 */
export function HalftoneBust({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none relative h-full w-full", className)}
      aria-hidden="true"
      data-halftone-bust
    >
      <Image
        src="/figures/halftone-bust.png"
        alt=""
        fill
        priority
        sizes="(max-width: 768px) 92vw, 52vw"
        className="halftone-bust-img object-contain object-right-bottom"
        quality={85}
      />
      <style>{`
        [data-halftone-bust]{mask-image:linear-gradient(to bottom,#000 0%,#000 78%,transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 78%,transparent 100%)}
        .halftone-bust-img{animation:halftone-bust-drift 10s ease-in-out infinite;transform-origin:60% 40%;filter:drop-shadow(0 18px 40px rgba(0,0,0,.45)) brightness(1.08) contrast(1.12)}
        @keyframes halftone-bust-drift{0%,100%{transform:translate3d(0,0,0) rotate(-0.8deg)}50%{transform:translate3d(-1%,-1%,0) rotate(1deg)}}
        @media (prefers-reduced-motion:reduce){.halftone-bust-img{animation:none}}
      `}</style>
    </div>
  );
}
