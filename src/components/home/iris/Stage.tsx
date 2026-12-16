'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { HOME_STATS, wa } from '@/lib/home-sky';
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

          <p
            className="ion-in mt-[clamp(2.2rem,5vw,3.6rem)] max-w-[22ch] text-[clamp(1.15rem,2vw,1.55rem)] font-medium tracking-[-0.02em] text-white/92"
            style={delay(1.45)}
          >
            Your website first. You pay when you love it.
          </p>
          <p className="ion-in mt-3 max-w-[36rem] text-[14px] leading-relaxed text-white/55" style={delay(1.6)}>
            Modern websites for Cape Town small businesses, designed and built by me in days, not months. No
            deposit, no risk.
          </p>

          <div className="ion-in mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3" style={delay(1.7)}>
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-[10px] tracking-[0.16em] text-white/40 uppercase">{stat.label}</p>
                <p className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-white/90">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="ion-in mt-8 flex flex-wrap items-center justify-center gap-3" style={delay(1.85)}>
            <Link href="/build" className="pill pill-light">
              Design my website
            </Link>
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
              WhatsApp me
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          {/* Visual anchor under the CTAs — not letters-only */}
          <div className="ion-in relative mt-14 hidden w-full max-w-[720px] sm:block" style={delay(2)}>
            <div className="relative aspect-[21/9] overflow-hidden border border-white/10">
              <Image
                src="/images/cape-town-blue-hour.webp"
                alt="Cape Town blue hour — Brike Web studio city"
                fill
                sizes="720px"
                className="object-cover opacity-80"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030306] via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <a
          href="#what"
          className="ion-in absolute bottom-7 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.18em] text-white/40 uppercase hover:text-white/70"
          style={delay(2.1)}
        >
          Scroll
        </a>
      </div>
    </section>
  );
}
