'use client';

import Link from 'next/link';
import { StudioPricing } from '@/components/home/StudioPricing';
import { formatZAR } from '@/lib/format';
import { SERVICES, wa } from '@/lib/home-sky';
import { homePlans } from '@/lib/studio-plans';
import { Rise } from './fx';

/** What we do — one clear statement. */
export function WhatWeDo() {
  return (
    <section id="what" className="relative scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[780px]">
        <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">What we do</p>
        <Rise>
          <h2 className="mt-5 text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
            We design and build websites for small businesses in Cape Town.
          </h2>
          <p className="mt-6 max-w-[48ch] text-[16px] leading-relaxed text-white/60">
            Menus, hours, maps, WhatsApp and booking — on a site that looks right on a phone. You approve the design first. You only pay when you love it.
          </p>
        </Rise>
      </div>
    </section>
  );
}

/** The things we actually build — clean list, not a card carnival. */
export function HomeServices() {
  return (
    <section id="services" className="relative scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">Services</p>
            <h2 className="mt-4 max-w-[16ch] text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
              What your site can include
            </h2>
          </div>
          <Link href="/services" className="text-[14px] text-white/55 underline-offset-4 hover:text-white hover:underline">
            All services →
          </Link>
        </div>

        <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((service, i) => (
            <li key={service.id}>
              <Rise delay={i * 0.04}>
                <div className="grid gap-3 py-7 md:grid-cols-[72px_1fr_auto] md:items-baseline md:gap-8">
                  <span className="font-mono text-[12px] text-white/35">0{i + 1}</span>
                  <div>
                    <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-white md:text-[20px]">{service.title}</h3>
                    <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-white/55">{service.text}</p>
                  </div>
                  <a
                    href={wa(`Hi Thanda, I'd like to ask about ${service.title.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-white/50 hover:text-white md:justify-self-end"
                  >
                    Ask ↗<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
                  </a>
                </div>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Three once-off prices. */
export function HomePrices() {
  return (
    <section id="plans" className="relative scroll-mt-24 pt-20 pb-12 md:pt-28 md:pb-16">
      <div className="mx-auto max-w-[720px] px-5 text-center md:px-10">
        <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">Prices</p>
        <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
          Three clear packages
        </h2>
        <p className="mx-auto mt-4 max-w-[40ch] text-[15px] leading-relaxed text-white/55">
          Once-off. No deposit. You pay after you approve the design.
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[13px] text-white/45">
          {homePlans.map((plan) => (
            <li key={plan.id}>
              {plan.name} {formatZAR(plan.monthly)}
            </li>
          ))}
        </ul>
      </div>
      <StudioPricing plans={homePlans} />
      <div className="mx-auto flex justify-center px-5 md:px-10">
        <Link href="/packages" className="text-[14px] text-white/55 underline-offset-4 hover:text-white hover:underline">
          See every plan and what’s included →
        </Link>
      </div>
    </section>
  );
}

/** Closing call to action. */
export function HomeCta() {
  return (
    <section id="start" className="relative scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[720px] text-center">
        <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">Get started</p>
        <Rise>
          <h2 className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
            Tell us about your business.
          </h2>
          <p className="mx-auto mt-5 max-w-[40ch] text-[16px] leading-relaxed text-white/55">
            Message on WhatsApp. We’ll recommend a package and send a quote. Mon–Fri 08:00–17:00, Sat 09:00–13:00 SAST.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-light">
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="mailto:brike.webdev@gmail.com" className="pill pill-volt">
              Email us
            </a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
