"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Featureless face / head + shoulders — reads as a face,
 * with no eyes, nose, mouth, or ears. Solid fill (no dots).
 */
export function BlankHead({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const fill = `bh-fill-${uid}`;
  const fade = `bh-fade-${uid}`;
  const mask = `bh-mask-${uid}`;
  const shade = `bh-shade-${uid}`;
  const bust = `
    M 240 28
    C 318 28 378 88 378 178
    C 378 248 348 298 318 328
    C 300 342 286 352 278 362
    C 268 374 264 388 266 404
    L 268 428
    C 272 448 292 462 328 472
    C 392 490 448 520 468 580
    L 468 640
    L 12 640
    L 12 580
    C 32 520 88 490 152 472
    C 188 462 208 448 212 428
    L 214 404
    C 216 388 212 374 202 362
    C 194 352 180 342 162 328
    C 132 298 102 248 102 178
    C 102 88 162 28 240 28
    Z
  `;

  return (
    <div
      className={cn("pointer-events-none relative h-full w-full", className)}
      aria-hidden="true"
      data-blank-head
    >
      <svg
        viewBox="0 0 480 640"
        className="blank-head-svg absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id={fill} x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#f7f7f5" />
            <stop offset="45%" stopColor="#e8e8e4" />
            <stop offset="100%" stopColor="#c8c8c2" />
          </linearGradient>
          <linearGradient id={fade} x1="0" y1="0.72" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={mask}>
            <rect width="480" height="640" fill={`url(#${fade})`} />
          </mask>
          <radialGradient id={shade} cx="32%" cy="38%" r="62%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
          </radialGradient>
        </defs>

        <g mask={`url(#${mask})`}>
          <path fill={`url(#${fill})`} d={bust} />
          <path fill={`url(#${shade})`} opacity="0.85" d={bust} />
        </g>
      </svg>
      <style>{`
        .blank-head-svg{animation:blank-head-drift 9s ease-in-out infinite;transform-origin:55% 40%;filter:drop-shadow(0 24px 48px rgba(0,0,0,.35))}
        @keyframes blank-head-drift{0%,100%{transform:translate3d(0,0,0) rotate(-1.2deg)}50%{transform:translate3d(-1.5%,-1.2%,0) rotate(1.4deg)}}
        @media (prefers-reduced-motion:reduce){.blank-head-svg{animation:none}}
      `}</style>
    </div>
  );
}
