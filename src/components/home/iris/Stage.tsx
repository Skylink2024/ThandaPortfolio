'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { wa } from '@/lib/home-sky';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { Ion } from './Ion';

const WORD = ['B', 'R', 'I', 'K', 'E'] as const;

function delay(seconds: number) {
  return { '--t': `${seconds}s` } as React.CSSProperties;
}

/** Full-bleed opening. Same dark field as the rest of the page — not a boxed frame. */
export function Stage() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const away = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 };
        gsap.to('.ion-sky', { yPercent: -14, scale: 1.08, ease: 'none', scrollTrigger: away });
        gsap.to('.ion-shader', { yPercent: -6, ease: 'none', scrollTrigger: away });
        gsap.to('.hero-copy', { yPercent: 18, opacity: 0, ease: 'none', scrollTrigger: away });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero-ion relative z-10 min-h-[100svh] overflow-hidden text-white">
      <Ion />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="hero-copy flex flex-1 flex-col items-center justify-center px-5 pt-28 pb-24 text-center">
          <h1 className="text-[clamp(3.4rem,12vw,9.5rem)] leading-[0.92] font-semibold tracking-[0.28em] [margin-right:-0.28em]">
            <span className="ion-word">
              {WORD.map((letter, i) => (
                <span key={i} style={{ '--i': i } as React.CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
          </h1>

          <p className="ion-in mt-[clamp(2.8rem,6vw,4.5rem)] max-w-[28ch] text-[clamp(1.05rem,1.7vw,1.35rem)] font-medium tracking-[-0.02em] text-white/90" style={delay(1.5)}>
            Websites for Cape Town businesses.
          </p>
          <p className="ion-in mt-3 max-w-[34rem] text-[14px] leading-relaxed text-white/55" style={delay(1.65)}>
            You see the design before you pay. No deposit. Ready in days, not months.
          </p>
          <div className="ion-in mt-8 flex flex-wrap items-center justify-center gap-3" style={delay(1.8)}>
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-light">
              Start on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="#plans" className="pill pill-volt">
              See prices
            </Link>
          </div>
        </div>

        <a href="#what" className="ion-in absolute bottom-7 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.18em] text-white/40 uppercase hover:text-white/70" style={delay(2)}>
          Scroll
        </a>
      </div>
    </section>
  );
}
