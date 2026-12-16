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

/** 1 — Centered manifesto. Big poetry. */
export function WhatWeDo() {
  return (
    <section id="promise" className="sec-manifesto relative z-10 scroll-mt-24 px-5 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[900px] text-center">
        <Rise>
          <p className="sec-kicker justify-center">How we work</p>
          <h2 className="manifesto-title mt-10">
            We build it.
            <br />
            <em>You approve.</em>
            <br />
            Then you pay.
          </h2>
          <span className="manifesto-stroke" aria-hidden="true" />
          <p className="mx-auto mt-10 max-w-[34ch] text-[17px] leading-relaxed text-white/60 md:text-[18px]">
            No deposit. No guessing. A finished website in your hands first — then you decide.
          </p>
        </Rise>
      </div>
    </section>
  );
}

/** 2 — Split stage: giant number left, quiet index right. */
export function HomeFacts() {
  const [open, setOpen] = useState(0);
  const fact = FACTS[open]!;

  return (
    <section id="facts" className="sec-facts relative z-10 scroll-mt-24 px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="facts-stage">
          <p className="sec-kicker">The deal</p>
          <p key={fact.k} className="facts-giant neon-text">
            {fact.k}
          </p>
          <p className="facts-caption">{fact.detail}</p>
        </div>

        <ul className="facts-index" role="list">
          {FACTS.map((item, i) => {
            const on = open === i;
            return (
              <li key={item.v}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  onMouseEnter={() => setOpen(i)}
                  className={cn('facts-index-btn', on && 'is-on')}
                  aria-pressed={on}
                >
                  <span className="facts-index-n">0{i + 1}</span>
                  <span className="facts-index-label">{item.v}</span>
                  <span className="facts-index-val">{item.k}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** 3 — One chapter at a time. Huge ghost number. */
export function HomeProcess() {
  const [active, setActive] = useState(0);
  const step = STEPS[active]!;

  return (
    <section id="process" className="sec-process relative z-10 scroll-mt-24 overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[420px]">
            <p className="sec-kicker">Process</p>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
              How pay-after works
            </h2>
          </div>
          <p className="max-w-[28ch] text-[14px] leading-relaxed text-white/45">
            One chapter at a time. You see the site before you spend a cent.
          </p>
        </div>

        <div className="process-chapter relative mt-16 md:mt-24">
          <span className="process-ghost" aria-hidden="true">
            {step.n}
          </span>

          <div className="relative z-[1] max-w-[560px]">
            <p className="font-mono text-[12px] tracking-[0.2em] text-[#b6abff]">
              Chapter {active + 1} / {STEPS.length}
            </p>
            <h3 className="mt-5 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
              {step.title}
            </h3>
            <p className="mt-6 max-w-[42ch] text-[16px] leading-relaxed text-white/65 md:text-[17px]">{step.text}</p>
          </div>

          <div className="relative z-[1] mt-14 flex flex-wrap items-center gap-3 md:mt-16">
            {STEPS.map((item, i) => (
              <button
                key={item.n}
                type="button"
                onClick={() => setActive(i)}
                className={cn('process-tab', active === i && 'is-on')}
                aria-current={active === i ? 'step' : undefined}
              >
                {item.n}
              </button>
            ))}
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                className="process-nav"
                aria-label="Previous step"
                disabled={active === 0}
                onClick={() => setActive((n) => Math.max(0, n - 1))}
              >
                ←
              </button>
              <button
                type="button"
                className="process-nav"
                aria-label="Next step"
                disabled={active === STEPS.length - 1}
                onClick={() => setActive((n) => Math.min(STEPS.length - 1, n + 1))}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 4 — Two-column conversation: question left, choices right. */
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
    <section id="ask" className="sec-ask relative z-10 scroll-mt-24 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Rise>
            <p className="sec-kicker">Start here</p>
            <h2 className="mt-6 text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
              What kind of business do you run?
            </h2>
            <p className="mt-6 max-w-[32ch] text-[15px] leading-relaxed text-white/55 md:text-[16px]">
              Pick one on the right. I’ll suggest a plan and open WhatsApp with the right message.
            </p>
          </Rise>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ul className="ask-stack">
            {BUSINESS.map((item, i) => {
              const on = picked?.id === item.id;
              return (
                <li key={item.id} style={{ '--i': i } as React.CSSProperties}>
                  <button
                    type="button"
                    onClick={() => setChoice(item)}
                    className={cn('ask-stack-btn', on && 'is-on')}
                    aria-pressed={on}
                  >
                    <span className="ask-stack-label">{item.label}</span>
                    <span className="ask-stack-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {picked ? (
            <div className="ask-ticket mt-10">
              <p className="text-[11px] tracking-[0.18em] text-[#b6abff]/80 uppercase">Suggested</p>
              <p className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.035em] text-white">
                {picked.plan}
              </p>
              <p className="mt-1 text-[15px] text-[#b6abff]">from {formatZAR(picked.price)}</p>
              <p className="mt-4 text-[14px] leading-relaxed text-white/60">{picked.hint}</p>

              <label htmlFor={fieldId} className="mt-8 block text-[12px] text-white/40">
                One line about your business (optional)
              </label>
              <input
                id={fieldId}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Café in Observatory…"
                className="ask-input mt-2 w-full"
              />

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={wa(message)} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
                  WhatsApp this
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <Link href={picked.href} className="text-link-neon">
                  See plans
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** 5 — Asymmetric price punch: giant figure + short line. */
export function HomeAffordable() {
  return (
    <section id="affordable" className="sec-price relative z-10 scroll-mt-24 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1200px] items-end gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <p className="sec-kicker">Simple pricing</p>
          <p className="price-giant mt-6 neon-text">
            from
            <br />
            {formatZAR(2500)}
          </p>
        </div>
        <div className="md:col-span-5 md:pb-4">
          <h2 className="text-[clamp(1.5rem,2.8vw,2rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-white">
            A proper website shouldn’t cost a fortune.
          </h2>
          <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-white/55">
            Once-off. No deposit. You only pay when you approve — and every Rand is clear before you start.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/packages" className="text-link-neon text-[16px]">
              See all plans →
            </Link>
            <a
              href={wa('Hi Thanda, I’d like a simple quote for my business website.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link-soft"
            >
              Ask for a quote
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 6 — Full-bleed centered close. */
export function HomeCta() {
  return (
    <section id="start" className="sec-close relative z-10 scroll-mt-24 px-5 py-36 md:px-10 md:py-52">
      <div className="close-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-[720px] text-center">
        <Rise>
          <p className="sec-kicker justify-center">Start a project</p>
          <h2 className="mt-8 text-[clamp(2.4rem,6.5vw,5rem)] leading-[1.02] font-semibold tracking-[-0.05em] text-white">
            Ready to see your website before you pay?
          </h2>
          <p className="mx-auto mt-7 max-w-[36ch] text-[16px] leading-relaxed text-white/55">
            Design it now or send a message. I usually reply the same day. Mon–Fri 08:00–17:00, Sat 09:00–13:00 SAST.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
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
