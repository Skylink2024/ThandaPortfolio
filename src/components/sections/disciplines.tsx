"use client";

import { useRef } from "react";
import { ArrowCircle } from "@/components/ui/pill-button";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { DISCIPLINES } from "@/lib/content";
import { gsap } from "@/lib/gsap";

/** 2 · "Four disciplines. One studio." Rows slide up line by line as they enter. */
export function Disciplines() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-d-title] [data-line]", {
        yPercent: 110,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-d-title]", start: "top 85%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-d-row]").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 92%" } });
        tl.from(row.querySelector("[data-line]"), { yPercent: 110, duration: 1.3, ease: "expo.out" })
          .from(row.querySelectorAll("[data-fade]"), { opacity: 0, y: 14, duration: 1, ease: "power3.out", stagger: 0.04 }, 0.15)
          .from(row.querySelector("[data-rule]"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.out" }, 0);
      });
    },
    [reduced],
  );

  return (
    <section ref={root} id="services" data-theme="dark" className="relative bg-ink px-[var(--pad-x)] pb-[clamp(90px,12vw,170px)] pt-[clamp(70px,9vw,130px)] text-white">
      <Eyebrow>{DISCIPLINES.eyebrow}</Eyebrow>
      <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 data-d-title className="text-[clamp(38px,4.6vw,70px)] font-[440] leading-[1] tracking-[-0.045em]">
          <span className="line-mask md:inline-block">
            <span data-line>{DISCIPLINES.title[0]}&nbsp;</span>
          </span>
          <span className="line-mask md:inline-block">
            <span data-line>
              <Dotted>{DISCIPLINES.title[1]}</Dotted>
            </span>
          </span>
        </h2>
        <p className="max-w-[290px] text-[14px] leading-[1.5] text-white/75 md:mb-1">{DISCIPLINES.aside}</p>
      </div>

      <ul className="mt-[clamp(40px,6vw,90px)]">
        {DISCIPLINES.items.map((d) => (
          <li key={d.n} data-d-row className="group relative">
            <span data-rule className="absolute inset-x-0 top-0 h-px bg-white/[0.09]" aria-hidden />
            <a
              href="#contact"
              className="relative grid grid-cols-[28px_1fr_auto] items-center gap-x-4 gap-y-4 rounded-[14px] py-[clamp(22px,2.6vw,38px)] transition-colors duration-500 hover:bg-white/[0.035] md:grid-cols-[48px_minmax(0,34%)_1fr_auto] md:gap-x-6 md:px-3"
              data-cursor="hide"
            >
              <span data-fade className="self-start pt-3 text-[10px] tracking-[0.15em] text-white/35">
                {d.n}
              </span>
              <span>
                <span className="line-mask">
                  <span data-line className="flex items-center text-[clamp(28px,3.3vw,50px)] font-[440] leading-[1.05] tracking-[-0.04em]">
                    <span className="dot-red !w-0 opacity-0 transition-all duration-500 ease-out-expo group-hover:mr-3 group-hover:!w-[6px] group-hover:opacity-100" aria-hidden />
                    <span>{d.title}</span>
                  </span>
                </span>
                <span data-fade className="mt-2 block text-[9.5px] uppercase tracking-[0.2em] text-white/40">
                  {d.sub}
                </span>
              </span>
              <span className="col-span-3 col-start-1 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-white/65 md:col-span-1 md:col-start-auto">
                {d.tags.map((t) => (
                  <span key={t} data-fade>
                    {t}
                  </span>
                ))}
              </span>
              <span data-fade className="col-start-3 row-start-1 md:col-start-auto md:row-start-auto">
                <ArrowCircle />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
