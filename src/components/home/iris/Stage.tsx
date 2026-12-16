'use client';

import Link from 'next/link';
import { useState } from 'react';
import { wa } from '@/lib/home-sky';
import { Ion } from './Ion';

const PILLS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/packages', label: 'Plans' },
] as const;

const WORD = ['B', 'R', 'I', 'K', 'E'] as const;

function delay(seconds: number) {
  return { '--t': `${seconds}s` } as React.CSSProperties;
}

export function Stage() {
  const [run, setRun] = useState(0);

  return (
    <section key={run} className="hero-ion relative z-10 min-h-[100svh] overflow-hidden text-white">
      <Ion />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="ion-in flex items-center justify-between gap-3 px-4 pt-4 md:px-8 md:pt-5" style={delay(0.4)}>
          <Link href="/" className="text-[13px] font-semibold tracking-[0.3em]">
            BRIKE
          </Link>
          <nav aria-label="Opening" className="flex items-center gap-1 rounded-full p-1 text-[12px]">
            {PILLS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.href === '/' ? 'page' : undefined}
                className={
                  item.href === '/'
                    ? 'rounded-full bg-white px-3.5 py-1 font-medium text-[#0b0b18]'
                    : 'rounded-full px-3.5 py-1 text-white/75 hover:text-white'
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            aria-label="Contact"
            className="grid size-8 place-items-center rounded-lg bg-white/10 text-white/85 hover:bg-white/20 hover:text-white"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path fill="currentColor" d="M2 2h5v5H2V2zm7 0h5v5H9V2zM2 9h5v5H2V9zm7 0h5v5H9V9z" />
            </svg>
          </Link>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-5 pt-6 pb-20 text-center">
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
            <h1 className="text-[clamp(3.6rem,13vw,10.5rem)] leading-[0.9] font-bold tracking-[0.34em] [margin-right:-0.34em]">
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
              className="ion-play absolute top-[62%] left-1/2 grid size-[clamp(3.6rem,7vw,5.4rem)] -translate-x-1/2 place-items-center rounded-full border border-white/25 bg-[rgba(98,78,255,0.38)] shadow-[0_0_40px_rgba(110,90,255,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl"
            >
              <svg viewBox="0 0 24 24" className="ml-1 size-[38%]" aria-hidden="true">
                <path fill="#fff" d="M7 4.5v15l13-7.5-13-7.5z" />
              </svg>
            </button>
          </div>

          <p className="ion-in mt-[clamp(3.4rem,7vw,5.6rem)] text-[clamp(1.05rem,1.6vw,1.35rem)] font-medium tracking-[-0.02em]" style={delay(1.7)}>
            Built to move businesses forward.
          </p>
          <p className="ion-in mt-2 max-w-[36rem] text-[13px] leading-relaxed text-white/60" style={delay(1.85)}>
            Brike Web designs websites for Cape Town businesses. You see your site before you pay, there is no
            deposit, and it is ready in days, not months.
          </p>
          <div className="ion-in mt-7 flex flex-wrap items-center justify-center gap-3" style={delay(2)}>
            <a
              href={wa()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full bg-white px-5 text-[13px] font-medium text-[#0b0b18] hover:bg-white/90"
            >
              Get started
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
            <Link
              href="#plans"
              className="inline-flex h-10 items-center rounded-full border border-[#5b4bff] bg-[#0d0b2e] px-5 text-[13px] font-medium text-white shadow-[0_0_24px_rgba(91,75,255,0.45)] hover:bg-[#171352]"
            >
              See plans
            </Link>
          </div>
        </div>

        <a
          href="#services"
          className="ion-in absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.2em] text-white/50 uppercase hover:text-white"
          style={delay(2.3)}
        >
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
