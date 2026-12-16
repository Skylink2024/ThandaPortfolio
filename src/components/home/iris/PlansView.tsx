'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { packages, type PackageId } from '@data/pricing';
import { formatZAR } from '@/lib/format';
import { wa } from '@/lib/home-sky';
import { cn } from '@/lib/cn';
import { PageHero } from './PageHero';

/** Clean plans page — pick a plan, see what you get. No clutter. */
export function PlansView() {
  const [id, setId] = useState<PackageId>('business');
  const reduce = useReducedMotion();
  const plan = packages.find((p) => p.id === id) ?? packages[0]!;

  return (
    <div className="plans-clean">
      <PageHero
        tone="plans"
        kicker="Plans"
        title="Simple prices. Once-off."
        accent="Once-off"
        primaryHref="/build"
        primaryLabel="Design my website"
        compact
      >
        No deposit. Pick a plan. You pay when you love the design.
      </PageHero>

      <section className="px-5 pb-8 md:px-10" aria-label="Choose a plan">
        <div className="mx-auto max-w-[820px]">
          <ul className="plans-clean-list">
            {packages.map((p) => {
              const on = p.id === id;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setId(p.id)}
                    className={cn('plans-clean-row', on && 'is-on')}
                    aria-pressed={on}
                  >
                    <span className="plans-clean-name">
                      {p.name}
                      {p.popular ? <em>Popular</em> : null}
                    </span>
                    <span className="plans-clean-meta">{p.deliveryTime}</span>
                    <span className="plans-clean-price">{formatZAR(p.price)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="px-5 pb-28 md:px-10 md:pb-36" aria-labelledby="plan-pick-title">
        <div className="mx-auto max-w-[820px] border-t border-white/12 pt-12 md:pt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={plan.id}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="sec-kicker">{plan.popular ? 'Most chosen' : 'Selected'}</p>
              <h2
                id="plan-pick-title"
                className="mt-4 text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-white"
              >
                {plan.name}
              </h2>
              <p className="mt-4 max-w-[36ch] text-[17px] leading-relaxed text-white/70 md:text-[18px]">{plan.tagline}</p>

              <p className="mt-10 text-[clamp(2.8rem,6vw,4.2rem)] leading-none font-semibold tracking-[-0.05em] text-white">
                {formatZAR(plan.price)}
              </p>
              <p className="mt-3 text-[15px] text-white/50">Once-off · Ready in {plan.deliveryTime}</p>

              <p className="mt-12 text-[12px] font-medium tracking-[0.18em] text-[var(--color-ember)]/85 uppercase">
                Included
              </p>
              <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {plan.included.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-snug text-white/80 md:text-[16px]">
                    <Check className="mt-0.5 size-4 shrink-0 text-[var(--color-ember)]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
                <a
                  href={wa(`Hi Thanda, I'd like a quote for the ${plan.name} package.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill pill-volt"
                >
                  Request a quote
                  <span className="sr-only"> for {plan.name} on WhatsApp (opens in a new tab)</span>
                </a>
                <Link href="/contact" className="text-link-neon">
                  Ask a question
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
