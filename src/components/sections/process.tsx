"use client";

import { useRef } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TechIcon } from "@/components/ui/tech-icon";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { PROCESS, STACK } from "@/lib/content";
import { gsap } from "@/lib/gsap";

/** 5 · Process timeline (red line fills left to right with scroll) + "How we build it" stack grid. */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useGsap(
    root,
    () => {
      const steps = gsap.utils.toArray<HTMLElement>("[data-p-step]");
      if (reduced) {
        gsap.set("[data-p-fill]", { scaleX: 1 });
        gsap.set("[data-p-fill-v]", { scaleY: 1 });
        steps.forEach((s) => s.classList.add("is-on"));
        return;
      }
      gsap.fromTo(
        "[data-p-fill]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-p-track]",
            start: "top 78%",
            end: "top 22%",
            scrub: 0.6,
            onUpdate: (st) => steps.forEach((s, i) => s.classList.toggle("is-on", st.progress >= i / steps.length + 0.02 || (i === 0 && st.progress > 0))),
          },
        },
      );
      gsap.fromTo("[data-p-fill-v]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-p-track]", start: "top 75%", end: "bottom 55%", scrub: 0.6 } });
      gsap.from("[data-s-row]", { opacity: 0, y: 18, duration: 1.1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "[data-s-grid]", start: "top 85%" } });
    },
    [reduced],
  );

  return (
    <section ref={root} id="process" data-theme="dark" className="relative z-20 bg-ink px-[var(--pad-x)] pb-[clamp(110px,12vw,180px)] pt-[clamp(80px,9vw,140px)] text-white">
      <Eyebrow>{PROCESS.eyebrow}</Eyebrow>

      <div data-p-track className="relative mt-[clamp(30px,4vw,56px)]">
        {/* track + fill (desktop horizontal, mobile vertical) */}
        <div className="absolute left-[5px] top-[5px] hidden h-px w-[calc(75%+10px)] bg-white/12 md:block" aria-hidden>
          <div data-p-fill className="h-full w-full origin-left bg-red shadow-[0_0_14px_rgba(227,16,27,.8)]" />
        </div>
        <div className="absolute bottom-6 left-[5px] top-[5px] w-px bg-white/12 md:hidden" aria-hidden>
          <div data-p-fill-v className="h-full w-full origin-top bg-red" />
        </div>
        <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
          {PROCESS.steps.map((s) => (
            <li key={s.n} data-p-step className="group/step relative pl-8 md:pl-0">
              <span className="absolute left-0 top-0 size-[11px] rounded-full border border-white/25 bg-ink transition-colors duration-500 group-[.is-on]/step:border-red group-[.is-on]/step:bg-red" aria-hidden />
              <div className="text-white/35 transition-colors duration-700 group-[.is-on]/step:text-white md:pt-[34px]">
                <p className="text-[9px] tracking-[0.2em] opacity-60">{s.n}</p>
                <h3 className="mt-1.5 text-[clamp(28px,2.6vw,40px)] font-[440] tracking-[-0.04em]">{s.title}</h3>
                <p className="mt-3 max-w-[290px] text-[12.5px] leading-[1.55] opacity-70">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <Eyebrow className="mt-[clamp(80px,9vw,140px)]">{STACK.eyebrow}</Eyebrow>
      <div data-s-grid className="mt-[clamp(30px,4vw,60px)] space-y-6 md:space-y-7">
        {STACK.groups.map((g) => (
          <div key={g.label} data-s-row className="grid gap-3 md:grid-cols-[minmax(0,22%)_1fr] md:items-center md:gap-6">
            <p className="text-[11px] text-white/40">{g.label}</p>
            <ul className="flex flex-wrap gap-2">
              {g.items.map(([k, label]) => (
                <li
                  key={k}
                  className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3.5 py-2 text-[12px] text-white/80 transition-colors duration-300 hover:border-white/25 hover:text-white"
                >
                  <TechIcon name={k} className="size-3.5 opacity-80" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
