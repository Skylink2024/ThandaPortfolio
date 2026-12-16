'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { Rise, SplitTitle } from './fx';
import { STEPS } from './icons';

/** Four steps on a rail of light that fills as you scroll. */
export function ProcessRail() {
  const root = useRef<HTMLElement>(null);
  const fillX = useRef<HTMLSpanElement>(null);
  const fillY = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const rail = root.current?.querySelector('.proc-rail');
        if (!rail) return;
        const st = { trigger: rail, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 };
        gsap.fromTo(fillX.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st });
        gsap.fromTo(fillY.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className="relative scroll-mt-24 overflow-hidden px-5 py-28 md:px-10 md:py-36">
      <div aria-hidden className="grid-faint absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_60%_at_50%_50%,#000,transparent)]" />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="kicker justify-center">
            <span className="text-white/35">( 04 )</span> Process
          </p>
          <SplitTitle
            text="See it first. Pay when you love it."
            accent="love"
            className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white"
          />
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/60">
            Four clear steps, handled over WhatsApp, so you always know what happens next.
          </p>
        </div>

        <div className="proc-rail relative mt-16 lg:mt-24">
          <div aria-hidden className="absolute top-2 left-[23px] h-[calc(100%-16px)] w-px bg-white/10 lg:top-[23px] lg:right-0 lg:left-0 lg:h-px lg:w-full">
            <span
              ref={fillX}
              className="absolute inset-0 hidden origin-left bg-gradient-to-r from-[#3b4bff] via-[#cdd8ff] to-white shadow-[0_0_16px_2px_rgba(90,109,255,.9)] lg:block"
              style={{ transform: 'scaleX(0)' }}
            />
            <span
              ref={fillY}
              className="absolute inset-0 origin-top bg-gradient-to-b from-[#3b4bff] via-[#cdd8ff] to-white shadow-[0_0_16px_2px_rgba(90,109,255,.9)] lg:hidden"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.n} className="relative pl-16 lg:pt-16 lg:pl-0">
                <span
                  aria-hidden
                  className="absolute top-0 left-0 grid size-12 place-items-center rounded-full border border-white/15 bg-[#030306] font-wide text-[12px] text-white shadow-[0_0_0_6px_#030306,0_0_24px_-4px_rgba(90,109,255,.9)]"
                >
                  {step.n}
                </span>
                <Rise delay={i * 0.08}>
                  <h3 className="text-[21px] font-semibold tracking-[-0.03em] text-white">{step.title}</h3>
                  <p className="mt-2 max-w-[32ch] text-[15px] leading-relaxed text-white/60">{step.text}</p>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
