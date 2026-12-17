"use client";

import { useRef } from "react";
import { ParticleField } from "@/components/ui/particle-field";
import { PillButton } from "@/components/ui/pill-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useSite } from "@/components/providers";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { HERO, wa } from "@/lib/content";
import { gsap } from "@/lib/gsap";

/** 1 · Hero: black, centred "Design. Build. Grow." over the Three.js particle field. */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const fieldOpacity = useRef(1);
  const reduced = useReducedMotionPref();
  const { scrollTo } = useSite();

  useGsap(
    root,
    () => {
      if (reduced) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
      tl.from("[data-h-word]", { yPercent: 110, duration: 1.5, stagger: 0.09 })
        .from("[data-h-fade]", { opacity: 0, y: 18, duration: 1.2, stagger: 0.08 }, 0.55)
        .from("[data-h-low]", { opacity: 0, y: 12, duration: 1.2, stagger: 0.06 }, 1.1);
      // scroll out: content lifts and fades, field dims
      gsap.to("[data-h-content]", {
        yPercent: -18,
        opacity: 0.1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      const o = { v: 1 };
      gsap.to(o, {
        v: 0,
        ease: "none",
        onUpdate: () => (fieldOpacity.current = o.v),
        scrollTrigger: { trigger: root.current, start: "top top", end: "85% top", scrub: true },
      });
    },
    [reduced],
  );

  return (
    <section ref={root} id="top" data-theme="dark" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-white">
      <ParticleField reduced={reduced} opacityRef={fieldOpacity} className="absolute inset-0" />

      <div data-h-content className="relative z-10 flex h-full flex-col items-center px-[var(--pad-x)] pt-[clamp(130px,28vh,280px)] max-md:pt-[clamp(120px,19vh,170px)] text-center">
        <div data-h-fade>
          <Eyebrow>{HERO.eyebrow}</Eyebrow>
        </div>
        <h1 className="mt-[clamp(14px,2.2vh,22px)] text-[clamp(46px,8.6vw,138px)] font-[480] leading-[0.98] tracking-[-0.05em] max-md:text-[clamp(44px,15vw,72px)]">
          <span className="sr-only">Design. Build. Grow.</span>
          <span aria-hidden className="inline-flex flex-wrap justify-center gap-x-[0.24em] max-md:flex-col max-md:items-center">
            {HERO.words.map((w, i) => (
              <span key={w} className="line-mask">
                <span data-h-word>
                  {w}
                  {i === HERO.words.length - 1 && <span className="text-red">.</span>}
                </span>
              </span>
            ))}
          </span>
        </h1>
        <p
          data-h-fade
          className="mt-[clamp(16px,2.6vh,26px)] max-w-[470px] rounded-2xl bg-ink/55 px-3 py-2 text-[14px] font-light leading-[1.55] text-white/85 backdrop-blur-[2px] md:bg-transparent md:px-0 md:py-0 md:text-[15px] md:text-white/70 md:backdrop-blur-none"
        >
          {HERO.sub}
        </p>
        <div data-h-fade className="mt-[clamp(20px,3vh,30px)] flex flex-wrap items-center justify-center gap-3">
          <PillButton href={wa("Hi Brike, I'd like to book a consultation.")} external variant="light">
            {HERO.primary.label}
          </PillButton>
          <PillButton onClick={() => scrollTo(HERO.secondary.href)} variant="outline">
            {HERO.secondary.label}
          </PillButton>
        </div>
      </div>

      {/* bottom row: stats · scroll · trusted */}
      <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-[1fr_auto] items-end gap-6 px-[var(--pad-x)] pb-[clamp(22px,4vh,40px)] md:grid-cols-[1fr_auto_1fr]">
        <dl className="flex gap-[clamp(22px,4.5vw,64px)]">
          {HERO.stats.map((s) => (
            <div key={s.label} data-h-low>
              <dt className="text-[9px] uppercase tracking-[0.2em] text-white/45">{s.label}</dt>
              <dd className="mt-1.5 text-[clamp(20px,1.9vw,28px)] font-medium tracking-[-0.03em]" title="PLACEHOLDER: replace with the real number">
                {s.value}
                <span className="text-red">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => scrollTo("#services")}
          data-h-low
          className="hidden flex-col items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-white/45 md:flex"
          data-cursor="hide"
        >
          Scroll
          <span className="relative h-7 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-white/70" />
          </span>
        </button>
        <p data-h-low className="hidden max-w-[300px] justify-self-end pr-14 text-right text-[12px] leading-[1.5] text-white/55 md:block">
          {HERO.trusted}
        </p>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
