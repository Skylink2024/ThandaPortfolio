"use client";

import { useRef } from "react";
import { Busts } from "@/components/ui/busts";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { WHY } from "@/lib/content";
import { gsap } from "@/lib/gsap";

/**
 * 6 · White "Why brands choose us." Sticky stage (CSS sticky inside a tall track) with the two Three.js busts.
 * Points reveal one by one as you scroll; busts turn on Y. The red section then slides over the still-pinned stage.
 */
export function Why() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const reduced = useReducedMotionPref();

  useGsap(
    root,
    () => {
      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (st) => (progress.current = st.progress),
          },
        },
      );
      if (reduced) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 30%", end: "60% bottom", scrub: 0.8 } });
      tl.from("[data-y-head]", { opacity: 0, y: 30, duration: 0.6 }).from("[data-y-point]", { opacity: 0, y: 26, duration: 0.5, stagger: 0.45 }, 0.3);
      gsap.from("[data-y-label]", { opacity: 0, y: 16, duration: 1.2, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 40%" } });
    },
    [reduced],
  );

  return (
    <section ref={root} id="why" data-theme="light" className="stack-card z-30 h-[300vh] bg-paper text-black md:h-[340vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden rounded-t-[var(--radius-card)]">
        <Busts progressRef={progress} reduced={reduced} className="absolute inset-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-paper via-paper/70 to-transparent" aria-hidden />

        <div data-y-label className="absolute left-[var(--pad-x)] top-[78px] md:top-[96px]">
          <p className="text-[9px] uppercase tracking-[0.25em] text-red">[ {WHY.left.tag} ]</p>
          <p className="mt-1 text-[clamp(15px,1.45vw,21px)] tracking-[-0.02em]">{WHY.left.label}</p>
        </div>
        <div data-y-label className="absolute right-[var(--pad-x)] top-[78px] text-right md:top-[150px]">
          <p className="text-[9px] uppercase tracking-[0.25em] text-red">[ {WHY.right.tag} ]</p>
          <p className="mt-1 text-[clamp(15px,1.45vw,21px)] tracking-[-0.02em]">{WHY.right.label}</p>
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-[340px] flex-col items-center px-4 pt-[clamp(170px,24vh,230px)] text-center max-md:pt-[140px]">
          <div data-y-head className="flex flex-col items-center">
            <Eyebrow className="opacity-50">{WHY.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[clamp(30px,2.7vw,42px)] font-normal leading-[1.08] tracking-[-0.04em]">
              {WHY.title[0]}
              <br />
              <Dotted>{WHY.title[1]}</Dotted>
            </h2>
          </div>
          <ul className="mt-6 w-full max-w-[260px] border-t border-black/10">
            {WHY.points.map((p) => (
              <li key={p.n} data-y-point className="border-b border-black/10 py-2.5 md:py-3.5">
                <p className="text-[8.5px] tracking-[0.2em] text-black/35">{p.n}</p>
                <p className="mt-1 text-[14px] tracking-[-0.01em]">{p.title}</p>
                <p className="mt-0.5 text-[11px] text-black/45">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
