'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { extras, packages, type Billing, type Capability, type PackageId } from '@data/pricing';
import { formatZAR } from '@/lib/format';
import { wa } from '@/lib/home-sky';
import { cn } from '@/lib/cn';
import { Rise } from './fx';
import { getLenis } from './Motion';
import { PageHero } from './PageHero';

const BILLING: Record<Billing, string> = {
  once: 'once-off',
  month: 'a month',
  year: 'a year',
  hour: 'an hour',
};

const ROWS: { key: keyof Capability; label: string }[] = [
  { key: 'maxPages', label: 'Pages' },
  { key: 'maps', label: 'Google Map' },
  { key: 'gallery', label: 'Photo gallery' },
  { key: 'seoSetup', label: 'SEO setup' },
  { key: 'gbpSetup', label: 'Google Business Profile' },
  { key: 'cmsEditor', label: 'Edit it yourself' },
  { key: 'shop', label: 'Online shop' },
  { key: 'payments', label: 'Online payments' },
];

const GROUPS = [
  { id: 'essentials', label: 'Essentials' },
  { id: 'google', label: 'Google' },
  { id: 'support', label: 'Support' },
] as const;

function cell(value: number | boolean) {
  if (typeof value === 'number') return <span className="font-medium text-white">{value}</span>;
  return value ? (
    <Check className="mx-auto size-4 text-[#b6abff]" aria-label="Included" />
  ) : (
    <Minus className="mx-auto size-4 text-white/25" aria-label="Not included" />
  );
}

export function PlansView() {
  const [id, setId] = useState<PackageId>('business');
  const reduce = useReducedMotion();
  const plan = packages.find((p) => p.id === id) ?? packages[0]!;

  const choose = (next: PackageId) => {
    setId(next);
    const target = document.getElementById('plan-detail');
    if (!target) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { offset: -96 });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div>
      <PageHero
        kicker="Plans"
        title="Honest prices. Once-off."
        accent="Once-off"
        primaryHref="/build"
        primaryLabel="Design my website"
      >
        No deposit. You pay after you approve the design. Pick a plan to see everything it includes.
      </PageHero>

      <section className="px-5 pb-8 md:px-10" aria-label="Choose a plan">
        <div className="mx-auto grid max-w-[1200px] items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="sec-kicker">From</p>
            <p key={plan.id} className="price-giant mt-4 neon-text">
              {formatZAR(plan.price)}
            </p>
            <p className="mt-4 text-[15px] text-white/50">Once-off · Ready in {plan.deliveryTime}</p>
          </div>
          <ul className="facts-index">
            {packages.map((p, i) => {
              const on = p.id === id;
              return (
                <li key={p.id}>
                  <button type="button" onClick={() => choose(p.id)} className={cn('facts-index-btn', on && 'is-on')}>
                    <span className="facts-index-n">0{i + 1}</span>
                    <span className="facts-index-label">
                      {p.name}
                      {p.popular ? ' · popular' : ''}
                    </span>
                    <span className="facts-index-val">{formatZAR(p.price)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="plan-detail" className="scroll-mt-24 px-5 pt-20 md:px-10 md:pt-28" aria-labelledby="plan-detail-title">
        <div className="mx-auto max-w-[1200px] border-t border-white/10 pt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-12 md:grid-cols-[1fr_1.05fr] md:gap-16"
            >
              <div>
                {plan.popular ? (
                  <p className="text-[11px] tracking-[0.18em] text-[#b6abff] uppercase">Most popular</p>
                ) : null}
                <h2
                  id="plan-detail-title"
                  className="mt-3 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1] font-semibold tracking-[-0.045em] text-white"
                >
                  {plan.name}
                </h2>
                <p className="mt-3 text-[16px] text-white/65">{plan.tagline}</p>
                <p className="mt-8 text-[clamp(2.6rem,5vw,4rem)] leading-none font-semibold tracking-[-0.05em] text-white neon-text">
                  {formatZAR(plan.price)}
                </p>
                <p className="mt-3 text-[13px] text-white/45">Once-off. No deposit. Ready in {plan.deliveryTime}.</p>
                <p className="mt-10 text-[11px] font-medium tracking-[0.18em] text-[#b6abff]/75 uppercase">Best for</p>
                <p className="mt-2 max-w-[42ch] text-[15px] leading-relaxed text-white/65">{plan.whoFor}</p>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <a
                    href={wa(`Hi Thanda, I'd like a quote for the ${plan.name} package.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill pill-volt"
                  >
                    Request a quote
                    <span className="sr-only"> for {plan.name} on WhatsApp (opens in a new tab)</span>
                  </a>
                  <Link href={`/pricing?package=${plan.id}`} className="text-link-neon">
                    Build an exact quote
                  </Link>
                </div>
              </div>

              <div className="grid gap-10 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[#b6abff]/75 uppercase">Included</p>
                  <ul className="mt-5 grid gap-3">
                    {plan.included.map((item) => (
                      <li key={item} className="flex gap-3 text-[14px] leading-snug text-white/80">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#b6abff]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {plan.notIncluded.length ? (
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">Not included</p>
                    <ul className="mt-5 grid gap-3">
                      {plan.notIncluded.map((item) => (
                        <li key={item} className="flex gap-3 text-[14px] leading-snug text-white/45">
                          <Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="px-5 pt-28 md:px-10" aria-labelledby="compare-title">
        <div className="mx-auto max-w-[1240px]">
          <p className="sec-kicker">Side by side</p>
          <h2
            id="compare-title"
            className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white"
          >
            Compare every <span className="font-serif font-normal italic">plan</span>.
          </h2>
          <Rise className="mt-10 overflow-x-auto border-t border-white/10">
            <table className="compare w-full min-w-[760px] text-[14px]">
              <caption className="sr-only">What each plan includes</caption>
              <thead>
                <tr>
                  <th scope="col" className="text-left">
                    <span className="sr-only">Feature</span>
                  </th>
                  {packages.map((p) => (
                    <th key={p.id} scope="col" className={cn(p.id === id && 'is-on')}>
                      <button type="button" onClick={() => setId(p.id)} className="grid w-full gap-1 text-center">
                        <span className="font-semibold text-white">{p.name}</span>
                        <span className="text-[13px] font-normal text-white/55">{formatZAR(p.price)}</span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.key}>
                    <th scope="row" className="text-left font-normal text-white/70">
                      {row.label}
                    </th>
                    {packages.map((p) => (
                      <td key={p.id} className={cn('text-center', p.id === id && 'is-on')}>
                        {cell(p.capability[row.key])}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="text-left font-normal text-white/70">
                    Ready in
                  </th>
                  {packages.map((p) => (
                    <td key={p.id} className={cn('text-center text-[13px] text-white/75', p.id === id && 'is-on')}>
                      {p.deliveryTime}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </Rise>
        </div>
      </section>

      <section className="px-5 pt-28 pb-16 md:px-10" aria-labelledby="extras-title">
        <div className="mx-auto max-w-[1240px]">
          <p className="sec-kicker">Add when you need them</p>
          <h2
            id="extras-title"
            className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white"
          >
            Extras and <span className="font-serif font-normal italic">care</span>.
          </h2>
          <div className="mt-14 grid gap-14">
            {GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="text-[11px] font-medium tracking-[0.18em] text-[#b6abff]/75 uppercase">{group.label}</h3>
                <ul className="mt-4 border-t border-white/10">
                  {extras
                    .filter((extra) => extra.group === group.id)
                    .map((extra) => (
                      <li
                        key={extra.id}
                        className="grid gap-2 border-b border-white/10 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
                      >
                        <div>
                          <p className="text-[17px] font-semibold tracking-[-0.02em] text-white">{extra.name}</p>
                          <p className="mt-1.5 max-w-[48ch] text-[14px] leading-relaxed text-white/55">{extra.description}</p>
                        </div>
                        <p className="text-[18px] font-semibold tracking-[-0.03em] text-white sm:text-right">
                          {formatZAR(extra.price)}{' '}
                          <span className="text-[12px] font-normal text-white/45">{BILLING[extra.billing]}</span>
                        </p>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
