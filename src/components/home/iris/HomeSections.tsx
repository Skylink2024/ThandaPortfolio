'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { StudioPricing } from '@/components/home/StudioPricing';
import { formatZAR } from '@/lib/format';
import { HOME_SERVICES, wa } from '@/lib/home-sky';
import { homePlans } from '@/lib/studio-plans';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { STEPS } from './icons';
import { Rise } from './fx';

const PROCESS_SCENES = [
  {
    ...STEPS[0]!,
    img: '/images/process/01.jpg',
    alt: 'A calm workspace — where the conversation begins',
    kicker: 'Share the story',
  },
  {
    ...STEPS[1]!,
    img: '/images/process/02.jpg',
    alt: 'Colour and craft — your site taking shape',
    kicker: 'Watch it appear',
  },
  {
    ...STEPS[2]!,
    img: '/images/process/03.jpg',
    alt: 'Reviewing the details together',
    kicker: 'Shape it with me',
  },
  {
    ...STEPS[3]!,
    img: '/images/process/04.jpg',
    alt: 'A team celebrating the launch',
    kicker: 'Then it goes live',
  },
] as const;

/** The promise — full-bleed atmosphere, not a mockup. */
export function WhatWeDo() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.promise-img',
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
        gsap.fromTo(
          '.promise-veil',
          { opacity: 0.35 },
          {
            opacity: 0.72,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'center center', scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="promise" className="promise relative z-10 min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/studio-blue.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="promise-img object-cover"
        />
        <div className="promise-veil absolute inset-0 bg-gradient-to-b from-[#030306]/30 via-[#030306]/55 to-[#030306]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(3,3,6,0.55)_70%,#030306_100%)]" />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto w-full max-w-[1100px]">
          <p className="text-[12px] font-medium tracking-[0.2em] text-white/45 uppercase">The promise</p>
          <Rise>
            <h2 className="mt-5 max-w-[14ch] text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white">
              See it.
              <br />
              Love it.
              <br />
              <span className="font-serif font-normal italic tracking-[-0.03em] text-white/90">Then pay.</span>
            </h2>
            <p className="mt-7 max-w-[38ch] text-[16px] leading-relaxed text-white/65 md:text-[18px]">
              A website built for your business — on a phone, on a laptop, ready for real customers. No deposit. No
              guessing. You only spend when it feels right.
            </p>
          </Rise>
        </div>
      </div>
    </section>
  );
}

/** Services — matches live site. */
export function HomeServices() {
  return (
    <section id="services" className="relative scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">Services</p>
            <h2 className="mt-4 max-w-[16ch] text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
              What I do
            </h2>
          </div>
          <Link href="/pricing" className="text-[14px] text-white/55 underline-offset-4 hover:text-white hover:underline">
            Full pricing →
          </Link>
        </div>

        <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {HOME_SERVICES.map((service, i) => (
            <li key={service.id}>
              <Rise delay={i * 0.04}>
                <div className="grid gap-3 py-7 md:grid-cols-[72px_1fr_auto] md:items-baseline md:gap-8">
                  <span className="font-mono text-[12px] text-white/35">0{i + 1}</span>
                  <div>
                    <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-white md:text-[20px]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-white/55">{service.text}</p>
                  </div>
                  <span className="text-[13px] text-white/45 md:justify-self-end">
                    {service.fromPrice != null ? `From ${formatZAR(service.fromPrice)}` : 'Ask'}
                  </span>
                </div>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** How pay-after works — cinematic image journey. */
export function HomeProcess() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('.proc-scene').forEach((scene) => {
          const img = scene.querySelector('.proc-scene-img');
          if (!img) return;
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
          gsap.from(scene.querySelectorAll('.proc-scene-in'), {
            y: 36,
            opacity: 0,
            duration: 1,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: scene, start: 'top 72%', once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-[1100px] px-5 md:px-10">
        <div className="max-w-[640px]">
          <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">Process</p>
          <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
            How pay-after works
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/55">
            You see your website before you spend a cent.
          </p>
        </div>
      </div>

      <ol className="mt-14 space-y-8 md:mt-20 md:space-y-12">
        {PROCESS_SCENES.map((step, i) => (
          <li key={step.n} className="proc-scene relative mx-auto max-w-[1240px] px-5 md:px-10">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div
                className={`relative aspect-[4/5] overflow-hidden md:aspect-[5/4] ${i % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <Image
                  src={step.img}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="proc-scene-img object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030306]/70 via-transparent to-transparent" />
                <span className="absolute top-5 left-5 font-mono text-[12px] tracking-[0.16em] text-white/80">
                  {step.n}
                </span>
              </div>

              <div className={`proc-scene-copy max-w-[38ch] lg:py-8 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="proc-scene-in text-[12px] font-medium tracking-[0.18em] text-white/40 uppercase">
                  {step.kicker}
                </p>
                <h3 className="proc-scene-in mt-4 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] font-semibold tracking-[-0.035em] text-white">
                  {step.title}
                </h3>
                <p className="proc-scene-in mt-4 text-[15px] leading-relaxed text-white/55 md:text-[16px]">{step.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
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
          Honest prices. Pay only when you love it.
        </h2>
        <p className="mx-auto mt-4 max-w-[40ch] text-[15px] leading-relaxed text-white/55">
          Once-off in Rand. No deposit. Nothing to pay until you approve your website.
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
        <Link href="/pricing" className="text-[14px] text-white/55 underline-offset-4 hover:text-white hover:underline">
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
        <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">Start a project</p>
        <Rise>
          <h2 className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
            Ready to see your website before you pay?
          </h2>
          <p className="mx-auto mt-5 max-w-[40ch] text-[16px] leading-relaxed text-white/55">
            Design it now or send me a message. I usually reply the same day. Mon–Fri 08:00–17:00, Sat 09:00–13:00
            SAST.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/build" className="pill pill-light">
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
