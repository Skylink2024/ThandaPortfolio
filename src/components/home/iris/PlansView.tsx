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
    <Check className="mx-auto size-4 text-[var(--color-ember)]" aria-label="Included" />
  ) : (
    <Minus className="mx-auto size-4 text-white/30" aria-label="Not included" />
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
    <div className="plans-page">
      <PageHero
        tone="plans"
        kicker="Plans"
        title="Honest prices. Once-off."
        accent="Once-off"
        primaryHref="/build"
        primaryLabel="Design my website"
      >
        No deposit. You pay after you approve the design. Pick a plan to see everything it includes.
      </PageHero>

      <section className="plans-read px-5 pb-8 md:px-10" aria-label="Choose a plan">
        <div className="mx-auto grid max-w-[1200px] items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="sec-kicker">From</p>
            <p key={plan.id} className="price-giant mt-4 neon-text">
              {formatZAR(plan.price)}
            </p>
            <p className="mt-5 text-[17px] leading-relaxed text-white/70 md:text-[18px]">
              Once-off · Ready in {plan.deliveryTime}
            </p>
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

      <section id="plan-detail" className="plans-read scroll-mt-24 px-5 pt-20 md:px-10 md:pt-28" aria-labelledby="plan-detail-title">
        <div className="mx-auto max-w-[1200px] border-t border-white/15 pt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-14 md:grid-cols-[1fr_1.05fr] md:gap-20"
            >
              <div>
                {plan.popular ? (
                  <p className="text-[12px] tracking-[0.18em] text-[var(--color-ember)] uppercase">Most popular</p>
                ) : null}
                <h2
                  id="plan-detail-title"
                  className="mt-3 text-[clamp(2.6rem,5vw,4rem)] leading-[1] font-semibold tracking-[-0.045em] text-white"
                >
                  {plan.name}
                </h2>
                <p className="mt-4 max-w-[38ch] text-[18px] leading-relaxed text-white/75 md:text-[19px]">{plan.tagline}</p>
                <p className="mt-10 text-[clamp(3rem,5.5vw,4.6rem)] leading-none font-semibold tracking-[-0.05em] text-white neon-text">
                  {formatZAR(plan.price)}
                </p>
                <p className="mt-4 text-[16px] text-white/60">Once-off. No deposit. Ready in {plan.deliveryTime}.</p>
                <p className="mt-12 text-[12px] font-medium tracking-[0.18em] text-[var(--color-ember)]/85 uppercase">
                  Best for
                </p>
                <p className="mt-3 max-w-[42ch] text-[17px] leading-relaxed text-white/75 md:text-[18px]">{plan.whoFor}</p>
                <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3">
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

              <div className="grid gap-12 sm:grid-cols-2">
                <div>
                  <p className="text-[12px] font-medium tracking-[0.18em] text-[var(--color-ember)]/85 uppercase">
                    Included
                  </p>
                  <ul className="mt-6 grid gap-4">
                    {plan.included.map((item) => (
                      <li key={item} className="flex gap-3.5 text-[16px] leading-snug text-white/88 md:text-[17px]">
                        <Check className="mt-1 size-[18px] shrink-0 text-[var(--color-ember)]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {plan.notIncluded.length ? (
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.18em] text-white/45 uppercase">Not included</p>
                    <ul className="mt-6 grid gap-4">
                      {plan.notIncluded.map((item) => (
                        <li key={item} className="flex gap-3.5 text-[16px] leading-snug text-white/55 md:text-[17px]">
                          <Minus className="mt-1 size-[18px] shrink-0" aria-hidden="true" />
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

      <section className="plans-read px-5 pt-28 md:px-10" aria-labelledby="compare-title">
        <div className="mx-auto max-w-[1240px]">
          <p className="sec-kicker">Side by side</p>
          <h2
            id="compare-title"
            className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white"
          >
            Compare every <span className="font-serif font-normal italic">plan</span>.
          </h2>
          <Rise className="mt-12 overflow-x-auto border-t border-white/15">
            <table className="compare w-full min-w-[760px] text-[15px]">
              <caption className="sr-only">What each plan includes</caption>
              <thead>
                <tr>
                  <th scope="col" className="text-left">
                    <span className="sr-only">Feature</span>
                  </th>
                  {packages.map((p) => (
                    <th key={p.id} scope="col" className={cn(p.id === id && 'is-on')}>
                      <button type="button" onClick={() => setId(p.id)} className="grid w-full gap-1 text-center">
                        <span
                          className={cn(
                            'text-[15px] font-semibold md:text-[16px]',
                            p.id === id ? 'text-[var(--color-ember-soft)]' : 'text-white',
                          )}
                        >
                          {p.name}
                        </span>
                        <span
                          className={cn(
                            'text-[14px] font-normal',
                            p.id === id ? 'text-[var(--color-ember)]/80' : 'text-white/65',
                          )}
                        >
                          {formatZAR(p.price)}
                        </span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.key}>
                    <th scope="row" className="text-left text-[15px] font-normal text-white/80 md:text-[16px]">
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
                  <th scope="row" className="text-left text-[15px] font-normal text-white/80 md:text-[16px]">
                    Ready in
                  </th>
                  {packages.map((p) => (
                    <td key={p.id} className={cn('text-center text-[14px] text-white/80 md:text-[15px]', p.id === id && 'is-on')}>
                      {p.deliveryTime}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </Rise>
        </div>
      </section>

      <section className="plans-read px-5 pt-28 pb-16 md:px-10" aria-labelledby="extras-title">
        <div className="mx-auto max-w-[1240px]">
          <p className="sec-kicker">Add when you need them</p>
          <h2
            id="extras-title"
            className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white"
          >
            Extras and <span className="font-serif font-normal italic">care</span>.
          </h2>
          <div className="mt-14 grid gap-16">
            {GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="text-[12px] font-medium tracking-[0.18em] text-[var(--color-ember)]/85 uppercase">
                  {group.label}
                </h3>
                <ul className="mt-5 border-t border-white/15">
                  {extras
                    .filter((extra) => extra.group === group.id)
                    .map((extra) => (
                      <li
                        key={extra.id}
                        className="grid gap-3 border-b border-white/12 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-10"
                      >
                        <div>
                          <p className="text-[19px] font-semibold tracking-[-0.02em] text-white md:text-[20px]">
                            {extra.name}
                          </p>
                          <p className="mt-2 max-w-[48ch] text-[16px] leading-relaxed text-white/65 md:text-[17px]">
                            {extra.description}
                          </p>
                        </div>
                        <p className="text-[20px] font-semibold tracking-[-0.03em] text-white sm:text-right md:text-[22px]">
                          {formatZAR(extra.price)}{' '}
                          <span className="text-[13px] font-normal text-white/50">{BILLING[extra.billing]}</span>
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
