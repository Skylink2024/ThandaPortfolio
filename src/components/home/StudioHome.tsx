'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { LiquidGlass } from '@/components/ui/LiquidGlass';
import { SkyFrame } from '@/components/home/sky/frame';
import { Glass } from '@/components/home/sky/glass';
import { NAV } from '@/lib/home-sky';
import { ease } from '@/lib/motion';

const examples = [
  { src: '/examples/restaurant.jpg', name: 'Harbour Table', kind: 'Restaurant' },
  { src: '/examples/coast.jpg', name: 'Cape Drift', kind: 'Tours' },
  { src: '/examples/barber.jpg', name: 'Atlantic Fade', kind: 'Barber' },
  { src: '/examples/shop.jpg', name: 'Market & Co', kind: 'Shop' },
  { src: '/examples/salon.jpg', name: 'Maison Lumen', kind: 'Salon' },
] as const;

function ExampleStage() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const paused = useRef(false);
  const item = examples[index]!;

  function go(next: number) {
    const wrapped = (next + examples.length) % examples.length;
    setDirection(next >= index ? 1 : -1);
    setIndex(wrapped);
  }

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (paused.current) return;
      setDirection(1);
      setIndex((current) => (current + 1) % examples.length);
    }, 5600);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div
      className="mx-auto w-full max-w-[1440px] px-4 md:px-10"
      onPointerEnter={() => {
        paused.current = true;
      }}
      onPointerLeave={() => {
        paused.current = false;
      }}
    >
      <div className="relative h-[min(72vh,760px)] overflow-hidden bg-[#0e2433]">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={item.name}
            className="absolute inset-0"
            initial={reduced ? false : { x: direction > 0 ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: direction > 0 ? '-100%' : '100%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image
              src={item.src}
              alt={`Example ${item.kind.toLowerCase()} website for ${item.name}. Not a client project.`}
              fill
              priority={index === 0}
              sizes="(min-width: 1440px) 1360px, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <LiquidGlass firm className="absolute top-5 left-5 z-10 inline-flex w-fit items-center gap-4 rounded-full px-4 py-2.5 text-sm md:px-5">
          <span className="font-medium">{item.name}</span>
          <span className="text-[#16181c]/55">
            {item.kind}
            <span className="mx-2 opacity-40">·</span>
            Example
          </span>
        </LiquidGlass>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {examples.map((example, exampleIndex) => {
            const active = exampleIndex === index;
            return (
              <button
                key={example.name}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() => go(exampleIndex)}
                className={
                  active
                    ? 'rounded-full bg-white px-3 py-1.5 text-sm text-[#12141a]'
                    : 'rounded-full px-3 py-1.5 text-sm text-white/60 hover:text-white'
                }
              >
                {example.name}
              </button>
            );
          })}
        </div>
        <div className="flex gap-2">
          <LiquidGlass className="rounded-full">
            <button type="button" className="h-11 px-4 text-sm" onClick={() => go(index - 1)}>
              Previous
            </button>
          </LiquidGlass>
          <LiquidGlass className="rounded-full">
            <button type="button" className="h-11 px-4 text-sm" onClick={() => go(index + 1)}>
              Next
            </button>
          </LiquidGlass>
        </div>
      </div>
    </div>
  );
}

export function StudioHome() {
  const reduced = useReducedMotion();

  return (
    <SkyFrame>
      <section id="hero" className="relative min-h-[100svh]">
        <Image
          src="/hero-cinematic.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1440px] items-end px-5 pb-16 md:px-10 md:pb-24">
          <motion.div
            className="max-w-2xl text-white"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: ease.out }}
          >
            <p className="text-micro flex items-center gap-3 text-white/75">
              <span aria-hidden="true" className="size-1.5 bg-orange" />
              Cape Town
            </p>
            <h1 className="mt-6 text-[clamp(3rem,6.2vw,6rem)] leading-[0.92] font-medium tracking-[-0.05em] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">
              Digital experiences.
              <br />
              Built to move businesses forward.
            </h1>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-white/78">
              We design and develop exceptional websites that bring brands to life, connect with
              customers and help businesses grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LiquidGlass firm className="rounded-full transition-transform duration-300 hover:scale-[1.03]">
                <Link href="/#work" className="inline-flex h-12 items-center px-5 text-sm font-medium">
                  See example sites
                </Link>
              </LiquidGlass>
              <LiquidGlass firm className="rounded-full transition-transform duration-300 hover:scale-[1.03]">
                <Link href="/contact" className="inline-flex h-12 items-center px-5 text-sm font-medium">
                  Let&apos;s Talk
                </Link>
              </LiquidGlass>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="work" className="scroll-mt-28 pt-16 pb-12">
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
          <Reveal>
            <p className="text-micro text-white/50">Example sites</p>
            <h2 className="mt-5 max-w-[14em] text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.045em] text-white">
              Different businesses. The same care.
            </h2>
            <p className="mt-5 max-w-lg text-white/70">
              These are example designs, not client projects. They show the kind of site a
              restaurant, a shop, a salon or a tour company can have.
            </p>
          </Reveal>
        </div>
        <ExampleStage />
      </section>

      <section aria-label="The studio" className="px-5 py-16 md:px-8 md:py-24">
        <ul className="mx-auto grid max-w-[1240px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NAV.map((item) => (
            <li key={item.href}>
              <Glass as="a" href={item.href} className="flex items-center justify-between rounded-[28px] px-6 py-7">
                <span className="text-[22px] font-semibold tracking-[-0.03em] text-ink">{item.label}</span>
                <span aria-hidden="true" className="text-ink-3">
                  →
                </span>
              </Glass>
            </li>
          ))}
        </ul>
      </section>
    </SkyFrame>
  );
}
