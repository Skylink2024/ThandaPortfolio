'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { HOURS, wa } from '@/lib/home-sky';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { Ion } from './Ion';

const WORD = ['B', 'R', 'I', 'K', 'E'] as const;

function delay(seconds: number) {
  return { '--t': `${seconds}s` } as React.CSSProperties;
}

export function Stage() {
  const [run, setRun] = useState(0);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const away = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 };
        gsap.to('.ion-sky', { yPercent: -18, scale: 1.12, ease: 'none', scrollTrigger: away });
        gsap.to('.ion-shader', { yPercent: -8, scale: 1.06, ease: 'none', scrollTrigger: away });
        gsap.to('.hero-copy', { yPercent: 30, opacity: 0, filter: 'blur(10px)', ease: 'none', scrollTrigger: away });
        gsap.to('.hero-ion h1', { scale: 1.18, letterSpacing: '0.5em', ease: 'none', scrollTrigger: away });

        const sky = root.current?.querySelector('.ion-sky');
        if (!sky) return;
        const x = gsap.quickTo(sky, 'x', { duration: 1.6, ease: 'power3.out' });
        const r = gsap.quickTo(sky, 'rotate', { duration: 1.6, ease: 'power3.out' });
        const move = (event: PointerEvent) => {
          const n = event.clientX / window.innerWidth - 0.5;
          x(n * -50);
          r(n * 3);
        };
        window.addEventListener('pointermove', move, { passive: true });
        return () => window.removeEventListener('pointermove', move);
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [run], revertOnUpdate: true },
  );

  return (
    <section ref={root} key={run} className="hero-ion relative z-10 p-[10px] text-white md:p-[14px]">
      <div className="hero-frame relative min-h-[calc(100svh-20px)] overflow-hidden rounded-[26px] border border-white/10 bg-black md:min-h-[calc(100svh-28px)] md:rounded-[32px]">
        <Ion />

        <div className="relative z-10 flex min-h-[calc(100svh-20px)] flex-col md:min-h-[calc(100svh-28px)]">
          <div className="hero-copy flex flex-1 flex-col items-center justify-center px-5 pt-24 pb-20 text-center">
            <span
              aria-hidden="true"
              className="ion-in mb-4 grid size-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 backdrop-blur-md"
              style={delay(1.3)}
            >
              <svg viewBox="0 0 24 24" className="size-4">
                <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4z" />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"
                />
              </svg>
            </span>

            <div className="relative">
              <h1 className="font-display text-[clamp(3.6rem,13vw,10.5rem)] leading-[0.9] font-bold tracking-[0.34em] [margin-right:-0.34em] [text-shadow:0_0_40px_rgba(140,155,255,.45),0_0_2px_rgba(255,255,255,.9)]">
                <span className="ion-word">
                  {WORD.map((letter, i) => (
                    <span key={i} style={{ '--i': i } as React.CSSProperties}>
                      {letter}
                    </span>
                  ))}
                </span>
              </h1>
              <button
                type="button"
                onClick={() => setRun((value) => value + 1)}
                aria-label="Replay the opening"
                data-cursor="Replay"
                className="ion-play absolute top-[62%] left-1/2 grid size-[clamp(3.6rem,7vw,5.4rem)] -translate-x-1/2 place-items-center rounded-full border border-white/25 bg-[rgba(98,78,255,0.38)] shadow-[0_0_40px_rgba(110,90,255,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl"
              >
                <svg viewBox="0 0 24 24" className="ml-1 size-[38%]" aria-hidden="true">
                  <path fill="#fff" d="M7 4.5v15l13-7.5-13-7.5z" />
                </svg>
              </button>
            </div>

            <p className="ion-in mt-[clamp(3.4rem,7vw,5.6rem)] text-[clamp(1.05rem,1.6vw,1.35rem)] font-medium tracking-[-0.02em]" style={delay(1.7)}>
              Websites that bring customers to your door.
            </p>
            <p className="ion-in mt-2 max-w-[36rem] text-[13px] leading-relaxed text-white/60" style={delay(1.85)}>
              Brike Web designs websites for Cape Town businesses. You see your site before you pay, there is no deposit, and it is ready in days, not months.
            </p>
            <div className="ion-in mt-7 flex flex-wrap items-center justify-center gap-3" style={delay(2)}>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-light" data-cursor="Chat">
                Get started
                <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
              </a>
              <Link href="#plans" data-cursor="Prices" className="pill pill-volt">
                See plans
              </Link>
            </div>
            <p className="ion-in mt-5 text-[12px] text-white/45" style={delay(2.15)}>
              Mon–Fri {HOURS[0].time.replace(/ /g, '')} · Sat {HOURS[1].time.replace(/ /g, '')} SAST · Cape Town
            </p>
          </div>

          <a
            href="#services"
            className="ion-in absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.2em] text-white/50 uppercase hover:text-white"
            style={delay(2.3)}
          >
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
