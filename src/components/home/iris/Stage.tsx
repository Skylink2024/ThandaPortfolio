'use client';

import { useEffect, useState } from 'react';
import { wa } from '@/lib/home-sky';
import { Ion } from './Ion';

type Phase = 'a' | 'b';

const COPY = {
  a: {
    index: '[ 001 /002 ]',
    mark: '( A )',
    note: 'You see the site before you pay. No deposit.',
  },
  b: {
    index: '[ 002 /002 ]',
    mark: '( B )',
    note: 'Websites for Cape Town businesses. Days, not months.',
  },
} as const;

export function Stage() {
  const [phase, setPhase] = useState<Phase>('a');
  const copy = COPY[phase];

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setPhase((current) => (current === 'a' ? 'b' : 'a'));
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hero-ion relative z-10 min-h-[100svh] overflow-hidden bg-[#05060e] text-white">
      <Ion className="absolute inset-0" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 grid items-end gap-8 px-5 pt-24 pb-16 md:grid-cols-[minmax(0,1fr)_240px] md:px-10 md:pb-16">
        <div>
          <h1>
            {phase === 'a' ? (
              <>
                <span className="block text-[clamp(1.7rem,3.1vw,2.7rem)] leading-[0.95] font-medium tracking-[-0.045em] whitespace-nowrap">
                  WHERE WEB
                </span>
                <span className="block text-[clamp(1.7rem,3.1vw,2.7rem)] leading-[0.95] font-medium tracking-[-0.045em] whitespace-nowrap">
                  MERGES
                </span>
                <span className="mt-1 block text-[clamp(1.35rem,2.4vw,2.15rem)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap">
                  <span className="font-serif text-[0.72em] font-normal italic">with</span>
                  {' // YOUR'}
                </span>
                <span className="block text-[clamp(1.7rem,3.1vw,2.7rem)] leading-[0.95] font-medium tracking-[-0.045em] whitespace-nowrap">
                  BUSINESS
                </span>
              </>
            ) : (
              <>
                <span className="block text-[clamp(1.7rem,3.1vw,2.7rem)] leading-[0.95] font-medium tracking-[-0.045em] whitespace-nowrap">
                  START
                </span>
                <span className="block font-serif text-[clamp(1.35rem,2.3vw,2rem)] leading-none italic">
                  seeing
                </span>
                <span className="block text-[clamp(1.7rem,3.1vw,2.7rem)] leading-[0.95] font-medium tracking-[-0.045em] whitespace-nowrap">
                  DIFFERENTLY
                </span>
              </>
            )}
          </h1>
          <button
            type="button"
            className="pointer-events-auto mt-6 grid size-8 place-items-center text-white/70 hover:text-white"
            aria-label="Copy the page link"
            onClick={() => {
              void navigator.clipboard?.writeText(window.location.href);
            }}
          >
            <span aria-hidden="true" className="text-lg leading-none">
              ‹
            </span>
          </button>
        </div>

        <div className="pointer-events-auto max-w-[240px] justify-self-end text-right">
          <p className="font-mono text-[12px] tracking-[0.14em]">{copy.mark}</p>
          <p className="mt-3 text-[12.5px] leading-relaxed text-white/75">{copy.note}</p>
          <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-white/55">{copy.index}</p>
          <a
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-9 items-center rounded-full border border-white/70 px-4 text-[11px] tracking-[0.14em] text-white uppercase hover:bg-white hover:text-[#05060e]"
          >
            Get started
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-6 left-1/2 z-10 grid size-8 -translate-x-1/2 place-items-center text-white/70 hover:text-white"
      >
        <span className="sr-only">Scroll to services</span>
        <span aria-hidden="true" className="text-lg leading-none">
          ↓
        </span>
      </a>
    </div>
  );
}
