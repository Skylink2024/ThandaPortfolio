'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { formatZAR } from '@/lib/format';
import { wa } from '@/lib/home-sky';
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
    k: '3–10 days',
    v: 'delivery',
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

/** Promise — pure type in the purple field. */
export function WhatWeDo() {
  return (
    <section id="promise" className="relative z-10 scroll-mt-24 px-5 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-[920px]">
        <p className="text-[12px] font-medium tracking-[0.22em] text-[#b6abff]/75 uppercase">How we work</p>
        <Rise>
          <h2 className="mt-8 max-w-[12ch] text-[clamp(3rem,9vw,7rem)] leading-[0.94] font-semibold tracking-[-0.05em] text-white">
            We build it.
            <br />
            <span className="font-serif font-normal italic tracking-[-0.03em] text-white/95">You approve.</span>
            <br />
            Then you pay.
          </h2>
          <p className="mt-10 max-w-[34ch] text-[17px] leading-relaxed text-white/60 md:text-[18px]">
            No deposit. No guessing. A finished website in your hands first — then you decide.
          </p>
        </Rise>
      </div>
    </section>
  );
}

/** Facts as giant type — no cards, no rings. */
export function HomeFacts() {
  const [open, setOpen] = useState(0);

  return (
    <section id="facts" className="relative z-10 scroll-mt-24 px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1100px]">
        <p className="text-[12px] font-medium tracking-[0.22em] text-[#b6abff]/75 uppercase">The deal</p>
        <ul className="mt-10 md:mt-14">
          {FACTS.map((fact, i) => {
            const on = open === i;
            return (
              <li key={fact.v}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  onMouseEnter={() => setOpen(i)}
                  className={cn('fact-line group w-full text-left', on && 'is-on')}
                  aria-expanded={on}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <span className="fact-k">{fact.k}</span>
                    <span className="fact-v">{fact.v}</span>
                  </div>
                  <p className={cn('fact-detail', on ? 'is-open' : '')}>{fact.detail}</p>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Process as a vertical story — filament + type, not boxes. */
export function HomeProcess() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="relative z-10 scroll-mt-24 px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-[520px]">
          <p className="text-[12px] font-medium tracking-[0.22em] text-[#b6abff]/75 uppercase">Process</p>
          <h2 className="mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-white">
            How pay-after works
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/60 md:text-[17px]">
            Four moments. You see the site before you spend a cent.
          </p>
        </div>

        <div className="process-story mt-16 md:mt-20">
          <div className="process-filament" aria-hidden="true">
            <div
              className="process-filament-fill"
              style={{ height: `${((active + 1) / STEPS.length) * 100}%` }}
            />
          </div>

          <ol className="process-list">
            {STEPS.map((step, i) => {
              const on = active === i;
              return (
                <li key={step.n}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className={cn('process-beat', on && 'is-on')}
                    aria-current={on ? 'step' : undefined}
                  >
                    <span className="process-n" aria-hidden="true">
                      {step.n}
                    </span>
                    <div>
                      <h3 className="process-title">{step.title}</h3>
                      <p className={cn('process-text', on && 'is-open')}>{step.text}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Conversational ask — text choices, no chip tray in a frame. */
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
    <section id="ask" className="relative z-10 scroll-mt-24 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[820px]">
        <Rise>
          <p className="text-[12px] font-medium tracking-[0.22em] text-[#b6abff]/75 uppercase">Start here</p>
          <h2 className="mt-6 text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-white">
            What kind of business
            <br />
            do you run?
          </h2>
          <p className="mt-6 max-w-[40ch] text-[16px] leading-relaxed text-white/60">
            Choose one. I’ll open a clear next step — plan idea and WhatsApp.
          </p>

          <ul className="ask-lines mt-12">
            {BUSINESS.map((item) => {
              const on = picked?.id === item.id;
              return (
                <li key={item.id}>
                  <button type="button" onClick={() => setChoice(item)} className={cn('ask-line', on && 'is-on')} aria-pressed={on}>
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {picked ? (
            <div className="ask-answer mt-14">
              <p className="text-[12px] tracking-[0.16em] text-[#b6abff]/80 uppercase">Suggested for you</p>
              <p className="mt-4 text-[clamp(1.8rem,4vw,2.8rem)] font-semibold tracking-[-0.04em] text-white">
                {picked.plan}
              </p>
              <p className="mt-2 text-[18px] text-[#b6abff]">from {formatZAR(picked.price)}</p>
              <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed text-white/65">{picked.hint}</p>

              <label htmlFor={fieldId} className="mt-10 block text-[13px] text-white/45">
                One line about your business (optional)
              </label>
              <input
                id={fieldId}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Café in Observatory, need menu + WhatsApp"
                className="ask-input mt-3 w-full max-w-[520px]"
              />

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a href={wa(message)} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
                  WhatsApp this
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <Link href={picked.href} className="text-link-neon">
                  See plans
                </Link>
                <Link href="/build" className="text-link-soft">
                  Or design it yourself
                </Link>
              </div>
            </div>
          ) : null}
        </Rise>
      </div>
    </section>
  );
}

/** Affordability — type only. */
export function HomeAffordable() {
  return (
    <section id="affordable" className="relative z-10 scroll-mt-24 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[760px]">
        <Rise>
          <p className="text-[12px] font-medium tracking-[0.22em] text-[#b6abff]/75 uppercase">Simple pricing</p>
          <h2 className="mt-6 text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-white">
            A proper website shouldn’t cost a fortune.
          </h2>
          <p className="mt-7 max-w-[40ch] text-[16px] leading-relaxed text-white/60 md:text-[17px]">
            Once-off from {formatZAR(2500)}. No deposit. You only pay when you approve — and every Rand is clear before
            you start.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/packages" className="pill pill-neon">
              See plans
            </Link>
            <a
              href={wa('Hi Thanda, I’d like a simple quote for my business website.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link-neon"
            >
              Ask for a quote
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/** Closing — type + CTAs in open space. */
export function HomeCta() {
  return (
    <section id="start" className="relative z-10 scroll-mt-24 px-5 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[760px]">
        <Rise>
          <p className="text-[12px] font-medium tracking-[0.22em] text-[#b6abff]/75 uppercase">Start a project</p>
          <h2 className="mt-6 text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] font-semibold tracking-[-0.05em] text-white">
            Ready to see your website before you pay?
          </h2>
          <p className="mt-7 max-w-[38ch] text-[16px] leading-relaxed text-white/60 md:text-[17px]">
            Design it now or send a message. I usually reply the same day. Mon–Fri 08:00–17:00, Sat 09:00–13:00 SAST.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link href="/build" className="pill pill-neon">
              Design my website
            </Link>
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
              WhatsApp me
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
