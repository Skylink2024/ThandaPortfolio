'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown, Minus } from 'lucide-react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { extras, packages, type Billing, type Capability, type PackageId } from '@data/pricing';
import { formatZAR } from '@/lib/format';
import { wa } from '@/lib/home-sky';
import { cn } from '@/lib/cn';
import { Rise } from './fx';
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

function SlidePanel({
  open,
  reduce,
  id,
  children,
}: {
  open: boolean;
  reduce: boolean | null;
  id: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id={id}
          key={id}
          initial={reduce ? false : { height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={reduce ? undefined : { height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="pt-6 pb-2">{children}</div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function PlansView() {
  const [id, setId] = useState<PackageId>('business');
  const [detailOpen, setDetailOpen] = useState(true);
  const [compareOpen, setCompareOpen] = useState(false);
  const [extrasOpen, setExtrasOpen] = useState(false);
  const reduce = useReducedMotion();
  const plan = packages.find((p) => p.id === id) ?? packages[0]!;

  const choose = (next: PackageId) => {
    setId(next);
    setDetailOpen(true);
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
        compact
      >
        No deposit. You pay after you approve the design. Pick a plan — details slide open below.
      </PageHero>

      <section className="px-5 pb-8 md:px-10" aria-label="Choose a plan">
        <div className="mx-auto grid max-w-[1200px] items-end gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="plans-visual relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[320px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/heroes/plans-hero.jpg" alt="" className="absolute inset-0 size-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05040e] via-[#05040e]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p className="sec-kicker">From</p>
              <p key={plan.id} className="mt-2 text-[clamp(2.8rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.05em] text-white neon-text">
                {formatZAR(plan.price)}
              </p>
              <p className="mt-3 text-[15px] text-white/70">Once-off · Ready in {plan.deliveryTime}</p>
            </div>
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

      <section className="px-5 md:px-10" aria-labelledby="plan-detail-title">
        <div className="mx-auto max-w-[1200px] border-t border-white/12">
          <button
            type="button"
            className="plans-fold"
            aria-expanded={detailOpen}
            aria-controls="plan-detail-panel"
            onClick={() => setDetailOpen((v) => !v)}
          >
            <span>
              <span className="plans-fold-kicker">Plan detail</span>
              <span id="plan-detail-title" className="plans-fold-title">
                {plan.name}
                {plan.popular ? ' · most popular' : ''}
              </span>
            </span>
            <ChevronDown className={cn('size-5 transition-transform duration-300', detailOpen && 'rotate-180')} aria-hidden />
          </button>

          <SlidePanel open={detailOpen} reduce={reduce} id="plan-detail-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-10 pb-10 md:grid-cols-[1fr_1.05fr] md:gap-16"
              >
                <div>
                  <p className="max-w-[40ch] text-[17px] leading-relaxed text-white/75 md:text-[18px]">{plan.tagline}</p>
                  <p className="mt-8 text-[clamp(2.4rem,4vw,3.4rem)] leading-none font-semibold tracking-[-0.045em] text-white">
                    {formatZAR(plan.price)}
                  </p>
                  <p className="mt-3 text-[15px] text-white/55">Once-off. No deposit. Ready in {plan.deliveryTime}.</p>
                  <p className="mt-8 text-[12px] font-medium tracking-[0.18em] text-[var(--color-ember)]/85 uppercase">
                    Best for
                  </p>
                  <p className="mt-2 max-w-[42ch] text-[16px] leading-relaxed text-white/70">{plan.whoFor}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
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
                    <p className="text-[12px] font-medium tracking-[0.18em] text-[var(--color-ember)]/85 uppercase">
                      Included
                    </p>
                    <ul className="mt-5 grid gap-3.5">
                      {plan.included.map((item) => (
                        <li key={item} className="flex gap-3 text-[15px] leading-snug text-white/85 md:text-[16px]">
                          <Check className="mt-0.5 size-4 shrink-0 text-[var(--color-ember)]" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {plan.notIncluded.length ? (
                    <div>
                      <p className="text-[12px] font-medium tracking-[0.18em] text-white/45 uppercase">Not included</p>
                      <ul className="mt-5 grid gap-3.5">
                        {plan.notIncluded.map((item) => (
                          <li key={item} className="flex gap-3 text-[15px] leading-snug text-white/55 md:text-[16px]">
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
          </SlidePanel>
        </div>
      </section>

      <section className="px-5 md:px-10" aria-labelledby="compare-title">
        <div className="mx-auto max-w-[1240px] border-t border-white/12">
          <button
            type="button"
            className="plans-fold"
            aria-expanded={compareOpen}
            aria-controls="compare-panel"
            onClick={() => setCompareOpen((v) => !v)}
          >
            <span>
              <span className="plans-fold-kicker">Side by side</span>
              <span id="compare-title" className="plans-fold-title">
                Compare every plan
              </span>
            </span>
            <ChevronDown className={cn('size-5 transition-transform duration-300', compareOpen && 'rotate-180')} aria-hidden />
          </button>

          <SlidePanel open={compareOpen} reduce={reduce} id="compare-panel">
            <Rise className="overflow-x-auto pb-10">
              <table className="compare w-full min-w-[760px] text-[15px]">
                <caption className="sr-only">What each plan includes</caption>
                <thead>
                  <tr>
                    <th scope="col" className="text-left">
                      <span className="sr-only">Feature</span>
                    </th>
                    {packages.map((p) => (
                      <th key={p.id} scope="col" className={cn(p.id === id && 'is-on')}>
                        <button type="button" onClick={() => choose(p.id)} className="grid w-full gap-1 text-center">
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
                      <td
                        key={p.id}
                        className={cn('text-center text-[14px] text-white/80 md:text-[15px]', p.id === id && 'is-on')}
                      >
                        {p.deliveryTime}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </Rise>
          </SlidePanel>
        </div>
      </section>

      <section className="px-5 pb-20 md:px-10 md:pb-28" aria-labelledby="extras-title">
        <div className="mx-auto max-w-[1240px] border-t border-white/12">
          <button
            type="button"
            className="plans-fold"
            aria-expanded={extrasOpen}
            aria-controls="extras-panel"
            onClick={() => setExtrasOpen((v) => !v)}
          >
            <span>
              <span className="plans-fold-kicker">Add-ons</span>
              <span id="extras-title" className="plans-fold-title">
                Extras and care
              </span>
            </span>
            <ChevronDown className={cn('size-5 transition-transform duration-300', extrasOpen && 'rotate-180')} aria-hidden />
          </button>

          <SlidePanel open={extrasOpen} reduce={reduce} id="extras-panel">
            <div className="grid gap-12 pb-6">
              {GROUPS.map((group) => (
                <div key={group.id}>
                  <h3 className="text-[12px] font-medium tracking-[0.18em] text-[var(--color-ember)]/85 uppercase">
                    {group.label}
                  </h3>
                  <ul className="mt-4 border-t border-white/12">
                    {extras
                      .filter((extra) => extra.group === group.id)
                      .map((extra) => (
                        <li
                          key={extra.id}
                          className="grid gap-2 border-b border-white/10 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-10"
                        >
                          <div>
                            <p className="text-[17px] font-semibold tracking-[-0.02em] text-white md:text-[18px]">
                              {extra.name}
                            </p>
                            <p className="mt-1.5 max-w-[48ch] text-[15px] leading-relaxed text-white/60">
                              {extra.description}
                            </p>
                          </div>
                          <p className="text-[18px] font-semibold tracking-[-0.03em] text-white sm:text-right">
                            {formatZAR(extra.price)}{' '}
                            <span className="text-[12px] font-normal text-white/50">{BILLING[extra.billing]}</span>
                          </p>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </SlidePanel>
        </div>
      </section>
    </div>
  );
}
