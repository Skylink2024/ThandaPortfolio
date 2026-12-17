"use client";

import { Fragment, useRef } from "react";
import { PillButton } from "@/components/ui/pill-button";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { CAPABILITIES, wa } from "@/lib/content";
import { gsap } from "@/lib/gsap";

/** 4 · Black card "From idea to launch." + the massive bullet-separated list that lights up word by word on scroll. */
export function Capabilities() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-c-title] [data-line]", { yPercent: 110, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: "[data-c-title]", start: "top 88%" } });
      gsap.from("[data-c-aside] > *", { opacity: 0, y: 14, duration: 1.1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "[data-c-aside]", start: "top 88%" } });
      gsap.fromTo(
        "[data-c-word]",
        { color: "rgba(255,255,255,0.16)" },
        { color: "rgba(255,255,255,1)", stagger: 0.1, ease: "none", scrollTrigger: { trigger: "[data-c-list]", start: "top 82%", end: "bottom 45%", scrub: true } },
      );
    },
    [reduced],
  );

  return (
    <section ref={root} data-theme="dark" className="stack-card z-20 bg-ink px-[var(--pad-x)] pt-[clamp(70px,8vw,120px)] text-white">
      <Eyebrow>{CAPABILITIES.eyebrow}</Eyebrow>
      <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 data-c-title className="text-[clamp(38px,4.4vw,68px)] font-[440] leading-[1] tracking-[-0.045em]">
          <span className="line-mask">
            <span data-line>
              <Dotted>{CAPABILITIES.title}</Dotted>
            </span>
          </span>
        </h2>
        <div data-c-aside className="flex max-w-[300px] flex-col items-start gap-4 md:mb-1">
          <p className="text-[13px] leading-[1.5] text-white/75">{CAPABILITIES.aside}</p>
          <PillButton href={wa("Hi Brike, I'd like to book a strategy call.")} external size="sm" variant="light">
            {CAPABILITIES.cta}
          </PillButton>
        </div>
      </div>

      <Eyebrow className="mt-[clamp(60px,7vw,100px)]">{CAPABILITIES.listEyebrow}</Eyebrow>
      <p data-c-list className="mt-6 max-w-[1180px] text-[clamp(30px,3.55vw,54px)] font-normal leading-[1.14] tracking-[-0.035em]">
        {CAPABILITIES.list.map((item, i) => (
          <Fragment key={item}>
            <span data-c-word className="text-white">
              {item}
            </span>
            {i < CAPABILITIES.list.length - 1 && (
              <span className="mx-[0.28em] inline-block translate-y-[-0.12em] text-[0.55em] text-red" aria-hidden>
                •
              </span>
            )}{" "}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
