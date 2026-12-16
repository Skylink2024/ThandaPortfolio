'use client';

import { useState } from 'react';
import { wa } from '@/lib/home-sky';
import { advanceFibers, Fibers, type IrisPhase } from './Fibers';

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
  const [phase, setPhase] = useState<IrisPhase>('a');
  const copy = COPY[phase];

  return (
    <div className="relative z-10 min-h-[520px] flex-1">
      <Fibers className="absolute inset-x-0 top-0 h-[46%] md:inset-0 md:h-full" onPhase={setPhase} />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 grid items-end gap-8 px-5 pb-7 md:grid-cols-[minmax(0,1fr)_240px] md:px-8 md:pb-8">
        <div>
          <h1 className="text-[#1a1a1a]">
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
            className="pointer-events-auto mt-6 grid size-8 place-items-center text-[#1a1a1a]/70 hover:text-[#1a1a1a]"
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

        <div className="pointer-events-auto max-w-[240px] justify-self-end text-right text-[#1a1a1a]">
          <p className="font-mono text-[12px] tracking-[0.14em]">{copy.mark}</p>
          <p className="mt-3 text-[12.5px] leading-relaxed text-[#1a1a1a]/75">{copy.note}</p>
          <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-[#1a1a1a]/55">{copy.index}</p>
          <a
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-9 items-center rounded-full border border-[#1a1a1a]/70 px-4 text-[11px] tracking-[0.14em] uppercase hover:bg-[#1a1a1a] hover:text-white"
          >
            Get started
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <button
        type="button"
        className="absolute bottom-3 left-1/2 z-10 grid size-8 -translate-x-1/2 place-items-center text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
        aria-label="Next line"
        onClick={(event) => advanceFibers(event.currentTarget.parentElement?.querySelector('[aria-hidden="true"]') as HTMLElement | null)}
      >
        <span aria-hidden="true" className="text-lg leading-none">
          ↓
        </span>
      </button>
    </div>
  );
}
