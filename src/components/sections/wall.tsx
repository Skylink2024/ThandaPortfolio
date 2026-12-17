"use client";

import Image from "next/image";
import { useRef } from "react";
import { PillButton } from "@/components/ui/pill-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { WALL, wa } from "@/lib/content";
import { gsap } from "@/lib/gsap";

const speeds = [-14, 10, -22];

/** 7 · Red card slides over the pinned white stage. Tilted 3D wall of project tiles, columns at different parallax speeds. */
export function Wall() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>("[data-wall-col]").forEach((col, i) => {
        gsap.fromTo(col, { yPercent: -speeds[i] * 0.6 }, { yPercent: speeds[i], ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from("[data-wall-copy] > *", { opacity: 0, y: 30, duration: 1.3, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: "[data-wall-copy]", start: "top 80%" } });
    },
    [reduced],
  );

  return (
    <section
      ref={root}
      data-theme="red"
      className="stack-card z-40 overflow-hidden bg-red text-white max-md:pb-0"
      style={{ marginTop: "calc(-100svh)" }}
    >
      <div className="relative min-h-[100svh] md:h-[118svh]">
        {/* wall */}
        <div className="pointer-events-none absolute inset-y-0 right-[-6%] w-[78%] max-md:relative max-md:right-auto max-md:order-2 max-md:h-[64svh] max-md:w-full md:[perspective:1600px]" aria-hidden>
          <div className="absolute inset-[-18%_-4%_-18%_0] flex gap-[clamp(10px,1.1vw,16px)] [transform:rotateX(14deg)_rotateY(-20deg)_rotateZ(9deg)] max-md:[transform:rotateZ(8deg)_scale(1.1)]">
            {WALL.columns.map((col, i) => (
              <div key={i} data-wall-col className="flex flex-1 flex-col gap-[clamp(10px,1.1vw,16px)]" style={{ marginTop: `${[6, -4, 10][i]}%` }}>
                {[...col, ...col.slice(0, 2)].map((src, j) => (
                  <div key={j} className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-white/10 shadow-[0_20px_50px_-20px_rgba(0,0,0,.45)]">
                    <Image src={src} alt="" fill sizes="(min-width:768px) 24vw, 45vw" quality={75} className="object-cover" />
                  </div>
                ))}
              </div>
            ))}
          </div>
          {/* red wash from the left so the copy sits on clean red */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-red)_0%,rgba(227,16,27,.92)_18%,rgba(227,16,27,.35)_45%,rgba(227,16,27,0)_70%)] max-md:bg-[linear-gradient(180deg,var(--color-red)_0%,rgba(227,16,27,.1)_30%,rgba(227,16,27,0)_100%)]" />
        </div>

        <div data-wall-copy className="relative z-10 flex flex-col items-start px-[var(--pad-x)] pt-[clamp(120px,24vh,250px)] max-md:pt-10 max-md:pb-24 md:max-w-[52%]">
          <Eyebrow className="opacity-80 [&_.dot-red]:bg-white">{WALL.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-[clamp(44px,5.1vw,80px)] font-[460] leading-[0.98] tracking-[-0.05em]">
            {WALL.title[0]}
            <br />
            {WALL.title[1]}
            .
          </h2>
          <p className="mt-6 max-w-[360px] text-[14px] leading-[1.55] text-white/85">{WALL.text}</p>
          <PillButton href={wa("Hi Brike, can I see more of your work?")} external variant="white" className="mt-7">
            {WALL.cta}
          </PillButton>
        </div>
      </div>
    </section>
  );
}
