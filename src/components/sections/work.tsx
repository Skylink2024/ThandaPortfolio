"use client";

import Image from "next/image";
import { useRef } from "react";
import { PillButton } from "@/components/ui/pill-button";
import { Dotted } from "@/components/ui/eyebrow";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { WORK, wa } from "@/lib/content";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/* staggered editorial grid: wide + narrow (dropped), then narrow + wide (dropped) */
const layout = [
  { card: "md:col-span-6 md:col-start-1", ratio: "aspect-[1.42]", drop: "" },
  { card: "md:col-span-4 md:col-start-8", ratio: "aspect-[0.98]", drop: "md:mt-[26vw]" },
  { card: "md:col-span-4 md:col-start-1", ratio: "aspect-[0.8]", drop: "md:-mt-[6vw]" },
  { card: "md:col-span-7 md:col-start-6", ratio: "aspect-[1.55]", drop: "md:mt-[10vw]" },
];

/** 3 · White "Selected work." card that rises over the black with rounded corners; images parallax in their frames. */
export function Work() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-w-title] [data-line]", { yPercent: 110, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: "[data-w-title]", start: "top 88%" } });
      gsap.utils.toArray<HTMLElement>("[data-w-card]").forEach((card) => {
        const img = card.querySelector("[data-w-img]");
        gsap.fromTo(img, { yPercent: -9 }, { yPercent: 9, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(card.querySelector("[data-w-frame]"), { clipPath: "inset(12% 6% 0% 6% round 14px)", duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 90%" } });
        gsap.from(card.querySelectorAll("[data-w-meta]"), { opacity: 0, y: 12, duration: 1, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 70%" } });
      });
    },
    [reduced],
  );

  return (
    <section ref={root} id="work" data-theme="light" className="stack-card z-10 bg-paper px-[var(--pad-x)] pb-[clamp(80px,9vw,140px)] pt-[clamp(70px,8vw,120px)] text-black">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h2 data-w-title className="text-[clamp(40px,4.4vw,68px)] font-normal leading-[1] tracking-[-0.045em]">
          <span className="line-mask">
            <span data-line>
              <Dotted>{WORK.title}</Dotted>
            </span>
          </span>
        </h2>
        <p className="max-w-[260px] text-[12px] leading-[1.5] text-black/50 md:text-right">{WORK.aside}</p>
      </div>

      <div className="mt-[clamp(40px,6vw,90px)] grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-[2vw] md:gap-y-0">
        {WORK.items.map((p, i) => (
          <article key={p.title} data-w-card className={cn("group", layout[i].card, layout[i].drop)}>
            <a href={wa(`Hi Brike, I saw the ${p.title} on your site.`)} target="_blank" rel="noopener noreferrer" data-cursor="view" className="block">
              <div data-w-frame className={cn("relative overflow-hidden rounded-[14px] bg-[#dcdad5]", layout[i].ratio)} style={{ clipPath: "inset(0% 0% 0% 0% round 14px)" }}>
                <div data-w-img className="absolute inset-x-0 -top-[10%] h-[120%]">
                  <Image
                    src={p.image}
                    alt={`${p.title}: sample concept render (placeholder project)`}
                    fill
                    sizes="(min-width: 768px) 55vw, 92vw"
                    quality={85}
                    className="object-cover grayscale-[35%] transition-[transform,filter] duration-[1.2s] ease-out-expo group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 data-w-meta className="text-[clamp(16px,1.35vw,20px)] font-normal tracking-[-0.02em]">
                    {p.title}
                  </h3>
                  <p data-w-meta className="mt-1 text-[11px] text-black/45">
                    {p.kind} · Sample project
                  </p>
                </div>
                <span data-w-meta className="pt-1.5 text-[9px] uppercase tracking-[0.25em] text-black/40">
                  {p.sector}
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>

      <div className="mt-[clamp(60px,7vw,110px)] flex justify-center">
        <PillButton href={wa("Hi Brike, I'd like to start a project.")} external variant="dark">
          {WORK.cta}
        </PillButton>
      </div>
    </section>
  );
}
