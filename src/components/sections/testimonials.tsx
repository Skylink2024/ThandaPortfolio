"use client";

import { useRef } from "react";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { TESTIMONIALS, wa } from "@/lib/content";
import { gsap } from "@/lib/gsap";

/** Invite real reviews — no invented client quotes. */
export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-t-title] [data-line]", { yPercent: 110, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: "[data-t-title]", start: "top 85%" } });
      gsap.from("[data-t-fade]", { opacity: 0, y: 24, duration: 1.2, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "[data-t-title]", start: "top 70%" } });
    },
    [reduced],
  );

  return (
    <section ref={root} data-theme="dark" className="stack-card z-50 bg-ink px-[var(--pad-x)] pb-[clamp(80px,9vw,130px)] pt-[clamp(70px,8vw,120px)] text-white">
      <Eyebrow>{TESTIMONIALS.eyebrow}</Eyebrow>
      <h2 data-t-title className="mt-5 text-[clamp(38px,4.6vw,70px)] font-[440] leading-[1] tracking-[-0.045em]">
        <span className="line-mask">
          <span data-line>
            <Dotted>{TESTIMONIALS.title}</Dotted>
          </span>
        </span>
      </h2>

      <div data-t-fade className="mt-[clamp(40px,6vw,80px)] grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[minmax(0,0.9fr)_1.1fr] md:items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-red">{TESTIMONIALS.invite.heading}</p>
          <p className="mt-4 max-w-[36ch] text-[clamp(22px,2.4vw,34px)] font-[440] leading-[1.15] tracking-[-0.03em] text-white/90">
            Your honest words help the next brand choose with confidence.
          </p>
        </div>
        <div className="flex flex-col items-start gap-5 md:items-end md:text-right">
          <p className="max-w-[40ch] text-[15px] leading-[1.55] text-white/65 md:ml-auto">{TESTIMONIALS.invite.text}</p>
          <PillButton href={wa(TESTIMONIALS.invite.waText)} external variant="red-dot">
            {TESTIMONIALS.invite.cta}
          </PillButton>
        </div>
      </div>
    </section>
  );
}
