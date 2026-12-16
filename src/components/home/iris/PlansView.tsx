'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { extras, packages, type Billing, type Capability, type PackageId } from '@data/pricing';
import { Glass } from '@/components/home/sky/glass';
import { StudioPricing } from '@/components/home/StudioPricing';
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

  const choose = (next: string) => {
    setId(next as PackageId);
    const target = document.getElementById('plan-detail');
    if (!target) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { offset: -96 });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div>
      <PageHero kicker="Plans" title="Honest prices, clear as glass." accent="glass" primaryHref="/build" primaryLabel="Design my website">
        Every price is once-off. There is no deposit, and you pay after you approve the design. Tap a card to see
        everything it includes.
      </PageHero>

      <StudioPricing ctaLabel="See what's included" onChoose={choose} />

      <section id="plan-detail" className="scroll-mt-24 px-5 pt-24 md:px-10" aria-labelledby="plan-detail-title">
        <div className="mx-auto max-w-[1240px]">
          <p className="kicker">Plan details</p>
          <div role="tablist" aria-label="Plans" className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {packages.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={p.id === id}
                aria-controls="plan-panel"
                onClick={() => setId(p.id)}
                className={cn('tab', p.id === id && 'is-on')}
              >
                {p.id === id ? <motion.span layoutId="plan-tab" className="tab-on" transition={{ type: 'spring', stiffness: 380, damping: 32 }} /> : null}
                <span className="relative">{p.name}</span>
              </button>
            ))}
          </div>

          <div id="plan-panel" role="tabpanel" aria-labelledby={`tab-${id}`} className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={id}
                initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={reduce ? undefined : { opacity: 0, y: -16, filter: 'blur(8px)' }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <Glass className="grid gap-10 rounded-[32px] p-7 md:grid-cols-[1fr_1.1fr] md:p-12">
                  <div>
                    {plan.popular ? <span className="chip chip-hot">Most popular</span> : null}
                    <h2 id="plan-detail-title" className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1] font-semibold tracking-[-0.045em] text-white">
                      {plan.name}
                    </h2>
                    <p className="mt-3 text-[16px] text-white/70">{plan.tagline}</p>
                    <p className="mt-8 text-[clamp(3rem,6vw,4.6rem)] leading-none font-semibold tracking-[-0.05em] text-white">
                      {formatZAR(plan.price)}
                    </p>
                    <p className="mt-2 text-[13px] text-white/50">Once-off. No deposit. Ready in {plan.deliveryTime}.</p>
                    <p className="mt-8 text-[12px] font-semibold tracking-[0.16em] text-white/45 uppercase">Best for</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/70">{plan.whoFor}</p>
                    <div className="mt-9 flex flex-wrap gap-3">
                      <a
                        href={wa(`Hi Thanda, I'd like a quote for the ${plan.name} package.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-white"
                        data-cursor="Quote"
                      >
                        Request a quote
                        <span className="sr-only"> for {plan.name} on WhatsApp (opens in a new tab)</span>
                      </a>
                      <Link href={`/pricing?package=${plan.id}`} className="link-pill link-pill-ghost">
                        Build an exact quote
                      </Link>
                    </div>
                  </div>
                  <div className="grid content-start gap-8 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                    <div>
                      <p className="text-[12px] font-semibold tracking-[0.16em] text-white/45 uppercase">Included</p>
                      <ul className="mt-4 grid gap-3">
                        {plan.included.map((item) => (
                          <li key={item} className="flex gap-3 text-[14px] leading-snug text-white/85">
                            <Check className="mt-0.5 size-4 shrink-0 text-[#b6abff]" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {plan.notIncluded.length ? (
                      <div>
                        <p className="text-[12px] font-semibold tracking-[0.16em] text-white/45 uppercase">Not included</p>
                        <ul className="mt-4 grid gap-3">
                          {plan.notIncluded.map((item) => (
                            <li key={item} className="flex gap-3 text-[14px] leading-snug text-white/50">
                              <Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </Glass>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="px-5 pt-28 md:px-10" aria-labelledby="compare-title">
        <div className="mx-auto max-w-[1240px]">
          <p className="kicker">Side by side</p>
          <h2 id="compare-title" className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white">
            Compare every <span className="font-serif font-normal italic">plan</span>.
          </h2>
          <Rise className="mt-10">
            <Glass className="overflow-x-auto rounded-[28px]">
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
            </Glass>
          </Rise>
        </div>
      </section>

      <section className="px-5 pt-28 pb-10 md:px-10" aria-labelledby="extras-title">
        <div className="mx-auto max-w-[1240px]">
          <p className="kicker">Add when you need them</p>
          <h2 id="extras-title" className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white">
            Extras and <span className="font-serif font-normal italic">care</span>.
          </h2>
          <div className="mt-12 grid gap-12">
            {GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="text-[12px] font-semibold tracking-[0.16em] text-white/45 uppercase">{group.label}</h3>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {extras
                    .filter((extra) => extra.group === group.id)
                    .map((extra) => (
                      <li key={extra.id}>
                        <Glass tilt={8} className="flex h-full flex-col rounded-[24px] p-6">
                          <p className="text-[17px] font-semibold tracking-[-0.02em] text-white">{extra.name}</p>
                          <p className="mt-2 text-[14px] leading-relaxed text-white/60">{extra.description}</p>
                          <p className="mt-auto pt-6 text-[22px] font-semibold tracking-[-0.03em] text-white">
                            {formatZAR(extra.price)} <span className="text-[13px] font-normal text-white/50">{BILLING[extra.billing]}</span>
                          </p>
                        </Glass>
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
