'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatZAR } from '@/lib/format';
import { wa } from '@/lib/home-sky';
import { Glass } from '@/components/home/sky/glass';
import { cn } from '@/lib/cn';
import { Rise } from './fx';

const FACTS = [
  {
    k: 'R0',
    v: 'deposit',
    detail: 'Nothing upfront. I start building when you’re ready — you don’t pay to begin.',
  },
  {
    k: formatZAR(2500),
    v: 'websites from',
    detail: 'Once-off packages for Cape Town small businesses. Clear prices. No monthly trap.',
  },
  {
    k: '3–10',
    v: 'days',
    detail: 'A real preview on your phone in days, not months. Then we polish until you love it.',
  },
] as const;

const STEPS = [
  {
    n: '01',
    title: 'Tell me about your business',
    text: 'WhatsApp me or use the builder. Logo, photos, hours and what you sell — that’s enough to begin.',
  },
  {
    n: '02',
    title: 'You get a real preview',
    text: 'I design and build with no money upfront. Usually within days you open a working link on your phone.',
  },
  {
    n: '03',
    title: 'Ask for every change',
    text: 'Colours, copy, photos, layout — we refine together until it feels like your brand.',
  },
  {
    n: '04',
    title: 'Approve — then go live',
    text: 'Happy? You pay once, the site goes live on your domain, and you own it. Not right? You walk away.',
  },
] as const;

/** Promise — same dark room as the hero. One line. Soft glass. */
export function WhatWeDo() {
  return (
    <section id="promise" className="relative z-10 scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[820px] text-center">
        <p className="text-[12px] font-medium tracking-[0.22em] text-white/50 uppercase">How we work</p>
        <Rise>
          <h2 className="mt-6 text-[clamp(2.4rem,6.5vw,4.8rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-white">
            We build it.
            <br />
            <span className="font-serif font-normal italic tracking-[-0.03em] text-white/95">You approve.</span>
            <br />
            Then you pay.
          </h2>
          <p className="mx-auto mt-7 max-w-[38ch] text-[16px] leading-relaxed text-white/65 md:text-[17px]">
            No deposit. No guessing. A finished website in your hands first — then you decide.
          </p>
        </Rise>
      </div>
    </section>
  );
}

/** Three interactive glass facts — hover / tap reveals the quiet detail. */
export function HomeFacts() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="facts" className="relative z-10 scroll-mt-24 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1100px]">
        <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
          {FACTS.map((fact, i) => {
            const active = open === i;
            return (
              <li key={fact.v}>
                <Rise delay={i * 0.05}>
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setOpen(active ? null : i)}
                    onMouseEnter={() => setOpen(i)}
                    onMouseLeave={() => setOpen(null)}
                    className="group w-full text-left"
                  >
                    <Glass
                      tilt={4}
                      className={cn(
                        'glass-studio min-h-[168px] rounded-[28px] p-7 transition-[border-color,background] duration-500 md:min-h-[188px] md:p-8',
                        active && 'glass-studio-on',
                      )}
                    >
                      <p className="text-[11px] tracking-[0.16em] text-white/45 uppercase">{fact.v}</p>
                      <p className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-semibold tracking-[-0.04em] text-white">
                        {fact.k}
                      </p>
                      <p
                        className={cn(
                          'mt-4 max-w-[28ch] text-[14px] leading-relaxed text-white/70 transition-opacity duration-500',
                          active ? 'opacity-100' : 'opacity-0 md:opacity-70 md:group-hover:opacity-100',
                        )}
                      >
                        {fact.detail}
                      </p>
                    </Glass>
                  </button>
                </Rise>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** How pay-after works — four glass steps, quiet interaction. */
export function HomeProcess() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="relative z-10 scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-[560px]">
          <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Process</p>
          <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
            How pay-after works
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/65">
            Four clear steps. You see the site before you spend a cent.
          </p>
        </div>

        <ol className="mt-12 grid gap-3 md:mt-16 md:grid-cols-2 md:gap-4">
          {STEPS.map((step, i) => {
            const on = active === i;
            return (
              <li key={step.n}>
                <Rise delay={i * 0.04}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className="w-full text-left"
                    aria-current={on ? 'step' : undefined}
                  >
                    <Glass
                      tilt={3}
                      className={cn(
                        'glass-studio rounded-[28px] p-6 transition duration-500 md:p-7',
                        on ? 'glass-studio-on' : 'opacity-80 hover:opacity-100',
                      )}
                    >
                      <p className="font-mono text-[12px] tracking-[0.18em] text-[#b6abff]/90">{step.n}</p>
                      <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.025em] text-white md:text-[20px]">
                        {step.title}
                      </h3>
                      <p
                        className={cn(
                          'mt-2.5 max-w-[42ch] text-[14px] leading-relaxed text-white/65 transition-opacity duration-500 md:text-[15px]',
                          on ? 'opacity-100' : 'opacity-70',
                        )}
                      >
                        {step.text}
                      </p>
                    </Glass>
                  </button>
                </Rise>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Soft affordability — points to plans, no price grid. */
export function HomeAffordable() {
  return (
    <section id="affordable" className="relative z-10 scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[720px]">
        <Rise>
          <Glass tilt={3} className="glass-studio rounded-[32px] px-7 py-10 text-center md:px-12 md:py-12">
            <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Simple pricing</p>
            <h2 className="mt-5 text-[clamp(1.85rem,4vw,2.8rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-white">
              A proper website shouldn’t cost a fortune.
            </h2>
            <p className="mx-auto mt-5 max-w-[40ch] text-[15px] leading-relaxed text-white/65 md:text-[16px]">
              Once-off from {formatZAR(2500)}. No deposit. You only pay when you approve — and every Rand is clear
              before you start.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/packages" className="pill pill-glass">
                See plans
              </Link>
              <a
                href={wa('Hi Thanda, I’d like a simple quote for my business website.')}
                target="_blank"
                rel="noopener noreferrer"
                className="pill pill-volt"
              >
                Ask for a quote
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Glass>
        </Rise>
      </div>
    </section>
  );
}

/** Closing call — glass panel, same CTA language as the hero. */
export function HomeCta() {
  return (
    <section id="start" className="relative z-10 scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[720px]">
        <Rise>
          <Glass tilt={3} className="glass-studio glass-studio-on rounded-[32px] px-7 py-12 text-center md:px-12 md:py-14">
            <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Start a project</p>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-white">
              Ready to see your website before you pay?
            </h2>
            <p className="mx-auto mt-5 max-w-[38ch] text-[15px] leading-relaxed text-white/65 md:text-[16px]">
              Design it now or send a message. I usually reply the same day. Mon–Fri 08:00–17:00, Sat 09:00–13:00
              SAST.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/build" className="pill pill-glass">
                Design my website
              </Link>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
                WhatsApp me
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Glass>
        </Rise>
      </div>
    </section>
  );
}
