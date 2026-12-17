"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { TESTIMONIALS } from "@/lib/content";
import { gsap } from "@/lib/gsap";

/** 8 · Black card "Don't take our word for it." Big quote, counter + prev/next, rating badge (all PLACEHOLDER content). */
export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const quote = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  const [i, setI] = useState(0);
  const items = TESTIMONIALS.items;
  const t = items[i];

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-t-title] [data-line]", { yPercent: 110, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: "[data-t-title]", start: "top 85%" } });
      gsap.from("[data-t-fade]", { opacity: 0, y: 24, duration: 1.2, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "[data-t-title]", start: "top 70%" } });
    },
    [reduced],
  );

  const go = (d: number) => {
    const next = (i + d + items.length) % items.length;
    if (reduced || !quote.current) return setI(next);
    gsap.to(quote.current, {
      opacity: 0,
      y: -14,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        setI(next);
        gsap.fromTo(quote.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" });
      },
    });
  };

  return (
    <section ref={root} data-theme="dark" className="stack-card z-50 bg-ink px-[var(--pad-x)] pb-[clamp(80px,9vw,130px)] pt-[clamp(70px,8vw,120px)] text-white">
      <Eyebrow>{TESTIMONIALS.eyebrow}</Eyebrow>
      <div className="mt-5 flex items-start justify-between gap-6">
        <h2 data-t-title className="text-[clamp(38px,4.6vw,70px)] font-[440] leading-[1] tracking-[-0.045em]">
          <span className="line-mask">
            <span data-line>
              <Dotted>{TESTIMONIALS.title}</Dotted>
            </span>
          </span>
        </h2>
        <div data-t-fade className="hidden shrink-0 rounded-[6px] border-2 border-white/80 bg-white px-3 py-2 text-center text-black sm:block" title="PLACEHOLDER badge: swap for your real Google/Clutch rating">
          <p className="text-[15px] font-semibold leading-none tracking-[-0.02em]">{TESTIMONIALS.badge.top}</p>
          <p className="mt-1 text-[8px] uppercase tracking-[0.15em] text-black/50">{TESTIMONIALS.badge.bottom}</p>
          <p className="mt-1 text-[10px] leading-none text-red">★★★★★</p>
          <p className="mt-1 text-[6.5px] uppercase tracking-[0.12em] text-black/40">{TESTIMONIALS.badge.note}</p>
        </div>
      </div>

      <div className="mt-[clamp(36px,5vw,70px)] grid gap-8 md:grid-cols-[minmax(0,22%)_1fr]">
        <div data-t-fade className="text-[12px]">
          <p className="font-medium">{t.name}</p>
          <p className="mt-1.5 flex items-center gap-2 text-white/45">
            <span className="text-red">★★★★★</span>
            {t.source}
          </p>
        </div>
        <div data-t-fade>
          <span className="block font-serif text-[64px] leading-[0.6] text-red" aria-hidden>
            &ldquo;
          </span>
          <div ref={quote} aria-live="polite">
            <blockquote className="mt-4 max-w-[980px] text-[clamp(22px,2.45vw,38px)] font-normal leading-[1.28] tracking-[-0.025em]">{t.quote}</blockquote>
          </div>
          <div className="mt-[clamp(36px,5vw,70px)] flex items-center justify-between gap-6 border-t border-white/10 pt-6">
            <span className="h-px w-6 bg-white/60" aria-hidden />
            <div className="flex items-center gap-5">
              <p className="text-[11px] tabular-nums tracking-[0.1em] text-white/50">
                <span className="text-white">{String(i + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-red hover:bg-red" data-cursor="hide">
                  <ChevronLeft className="size-4" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next review" className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-red hover:bg-red" data-cursor="hide">
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
