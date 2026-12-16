'use client';

import Link from 'next/link';
import { useEffect, useId, useState } from 'react';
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
    v: 'from',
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

const BUSINESS = [
  {
    id: 'food',
    label: 'Food & drink',
    hint: 'Menus, hours, WhatsApp orders, Google Maps.',
    plan: 'Business',
    price: 4500,
    href: '/packages',
    message: 'Hi Thanda, I run a food or drink business and need a website. Can we start?',
  },
  {
    id: 'beauty',
    label: 'Salon / beauty',
    hint: 'Booking links, gallery, WhatsApp, Google presence.',
    plan: 'Get Found on Google',
    price: 6900,
    href: '/packages',
    message: 'Hi Thanda, I run a salon / beauty business and need a website. Can we start?',
  },
  {
    id: 'shop',
    label: 'Online shop',
    hint: 'Products, payments, stock you can edit yourself.',
    plan: 'Online Shop',
    price: 12900,
    href: '/packages',
    message: 'Hi Thanda, I need an online shop for my business. Can we start?',
  },
  {
    id: 'services',
    label: 'Services',
    hint: 'Clear offer, contact, and a site that brings enquiries.',
    plan: 'Starter',
    price: 2500,
    href: '/packages',
    message: 'Hi Thanda, I run a service business and need a website. Can we start?',
  },
  {
    id: 'other',
    label: 'Something else',
    hint: 'Tell me what you sell — I’ll recommend the right plan.',
    plan: 'Custom fit',
    price: 2500,
    href: '/contact',
    message: 'Hi Thanda, here’s my business — I’d like a website. Can we start?',
  },
] as const;

/** Promise — same dark room as the hero. */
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

/** Neon orbit — glass facts that circle the deal. */
export function HomeFacts() {
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const fact = FACTS[open]!;

  useEffect(() => {
    if (paused) return;
    const tick = window.setInterval(() => {
      setOpen((i) => (i + 1) % FACTS.length);
    }, 3800);
    return () => window.clearInterval(tick);
  }, [paused]);

  return (
    <section id="facts" className="relative z-10 scroll-mt-24 px-5 py-16 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <div className="text-center">
          <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">The deal</p>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-[-0.04em] text-white">
            Three facts. Touch one.
          </h2>
        </div>

        <div
          className="orbit relative mx-auto mt-12 aspect-square w-full max-w-[560px] md:mt-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className={cn('orbit-ring', paused && 'is-paused')} aria-hidden="true" />
          <div className={cn('orbit-ring orbit-ring-b', paused && 'is-paused')} aria-hidden="true" />

          <div className="absolute inset-0 grid place-items-center">
            <Glass tilt={5} className="glass-literal glass-literal-on relative z-10 w-[min(72%,280px)] rounded-[32px] p-7 text-center md:p-8">
              <p className="text-[11px] tracking-[0.16em] text-white/50 uppercase">{fact.v}</p>
              <p className="mt-2 text-[clamp(2.4rem,6vw,3.4rem)] font-semibold tracking-[-0.045em] text-white">{fact.k}</p>
              <p className="mx-auto mt-3 max-w-[26ch] text-[14px] leading-relaxed text-white/70">{fact.detail}</p>
            </Glass>
          </div>

          {FACTS.map((item, i) => {
            const on = open === i;
            return (
              <button
                key={item.v}
                type="button"
                aria-pressed={on}
                aria-label={`${item.v}: ${item.k}`}
                className={cn('orbit-node', `orbit-node-${i}`, on && 'is-on')}
                onClick={() => {
                  setOpen(i);
                  setPaused(true);
                }}
                onFocus={() => {
                  setOpen(i);
                  setPaused(true);
                }}
              >
                <Glass tilt={4} className={cn('glass-literal rounded-full px-4 py-3 md:px-5 md:py-3.5', on && 'glass-literal-on')}>
                  <span className="block text-[10px] tracking-[0.14em] text-white/50 uppercase">{item.v}</span>
                  <span className="mt-0.5 block whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-white md:text-[16px]">
                    {item.k}
                  </span>
                </Glass>
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid gap-3 md:hidden">
          {FACTS.map((item, i) => (
            <li key={item.v}>
              <button type="button" className="w-full text-left" onClick={() => setOpen(i)}>
                <Glass tilt={3} className={cn('glass-literal rounded-[24px] p-5', open === i && 'glass-literal-on')}>
                  <p className="text-[11px] tracking-[0.14em] text-white/45 uppercase">{item.v}</p>
                  <p className="mt-1 text-[22px] font-semibold text-white">{item.k}</p>
                  <p className="mt-2 text-[14px] text-white/65">{item.detail}</p>
                </Glass>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Constellation process — glass nodes linked by neon path. */
export function HomeProcess() {
  const [active, setActive] = useState(0);
  const step = STEPS[active]!;
  const progress = (active / (STEPS.length - 1)) * 100;

  return (
    <section id="process" className="relative z-10 scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-[560px]">
          <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Process</p>
          <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
            How pay-after works
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/65">
            Four glass steps. Tap a star — the path lights up.
          </p>
        </div>

        <div className="constellation relative mt-14 md:mt-16">
          <div className="constellation-track" aria-hidden="true">
            <div className="constellation-path" style={{ width: `${progress}%` }} />
          </div>

          <ol className="relative z-[1] grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {STEPS.map((item, i) => {
              const on = active === i;
              const lit = i <= active;
              return (
                <li key={item.n}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group w-full text-left"
                    aria-current={on ? 'step' : undefined}
                  >
                    <span className={cn('constellation-dot mx-auto mb-4', lit && 'is-lit', on && 'is-on')} aria-hidden="true" />
                    <Glass tilt={3} className={cn('glass-literal rounded-[24px] p-5 md:p-6', on && 'glass-literal-on')}>
                      <p className="font-mono text-[11px] tracking-[0.18em] text-[#b6abff]">{item.n}</p>
                      <h3 className="mt-2 text-[15px] font-semibold tracking-[-0.02em] text-white md:text-[16px]">
                        {item.title}
                      </h3>
                    </Glass>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <Rise key={step.n}>
          <Glass tilt={4} className="glass-literal glass-literal-on mt-8 rounded-[28px] p-7 md:mt-10 md:p-9">
            <p className="font-mono text-[12px] tracking-[0.18em] text-[#b6abff]">
              {step.n} · Step {active + 1} of {STEPS.length}
            </p>
            <h3 className="mt-3 text-[clamp(1.5rem,3vw,2.1rem)] font-semibold tracking-[-0.035em] text-white">
              {step.title}
            </h3>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-white/70 md:text-[16px]">{step.text}</p>
          </Glass>
        </Rise>
      </div>
    </section>
  );
}

/** Ask about their business — glass gate that opens a plan + WhatsApp. */
export function BusinessAsk() {
  const [choice, setChoice] = useState<(typeof BUSINESS)[number] | null>(null);
  const [note, setNote] = useState('');
  const fieldId = useId();
  const picked = choice;

  const message = picked
    ? note.trim()
      ? `${picked.message} ${note.trim()}`
      : picked.message
    : '';

  return (
    <section id="ask" className="relative z-10 scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[920px]">
        <Rise>
          <Glass tilt={4} className="glass-literal glass-literal-on overflow-hidden rounded-[32px] p-7 md:p-10">
            <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Start here</p>
            <h2 className="mt-4 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-white">
              What kind of business do you run?
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-white/65 md:text-[16px]">
              Tap one. I’ll open a clear next step — plan idea + WhatsApp — in glass.
            </p>

            <ul className="mt-8 flex flex-wrap gap-2.5">
              {BUSINESS.map((item) => {
                const on = picked?.id === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setChoice(item)}
                      className={cn('ask-chip', on && 'is-on')}
                      aria-pressed={on}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-500 ease-out',
                picked ? 'mt-8 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                {picked ? (
                  <div className="ask-reveal rounded-[24px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl md:p-7">
                    <p className="text-[12px] tracking-[0.14em] text-white/45 uppercase">Suggested for you</p>
                    <p className="mt-2 text-[clamp(1.4rem,3vw,1.9rem)] font-semibold tracking-[-0.03em] text-white">
                      {picked.plan}
                      {picked.price ? (
                        <span className="ml-2 text-[16px] font-medium text-white/60">
                          from {formatZAR(picked.price)}
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-white/70">{picked.hint}</p>

                    <label htmlFor={fieldId} className="mt-6 block text-[13px] text-white/50">
                      One line about your business (optional)
                    </label>
                    <input
                      id={fieldId}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g. Café in Observatory, need menu + WhatsApp"
                      className="ask-input mt-2 w-full"
                    />

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a href={wa(message)} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
                        WhatsApp this
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      <Link href={picked.href} className="pill pill-glass">
                        See plans
                      </Link>
                      <Link href="/build" className="text-[14px] text-white/65 underline-offset-4 hover:text-white hover:underline">
                        Or design it yourself →
                      </Link>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </Glass>
        </Rise>
      </div>
    </section>
  );
}

/** Soft affordability — literal glass panel. */
export function HomeAffordable() {
  return (
    <section id="affordable" className="relative z-10 scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[720px]">
        <Rise>
          <Glass tilt={3} className="glass-literal rounded-[32px] px-7 py-10 text-center md:px-12 md:py-12">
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

/** Closing call — literal glass. */
export function HomeCta() {
  return (
    <section id="start" className="relative z-10 scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[720px]">
        <Rise>
          <Glass tilt={3} className="glass-literal glass-literal-on rounded-[32px] px-7 py-12 text-center md:px-12 md:py-14">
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
