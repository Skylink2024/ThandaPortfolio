'use client';

import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { site } from '@data/site';
import { Reveal } from '@/components/ui/Reveal';
import { ease } from '@/lib/motion';

const services = [
  {
    title: 'Website Design',
    body: 'The structure, type and imagery of a site, decided around what a customer needs to understand and do.',
    detail: 'Pages, hierarchy and the order of the story are set before anything is built.',
    image: '/studio-light.jpg',
    position: 'center 45%',
  },
  {
    title: 'Website Development',
    body: 'A carefully built website: quick to load, straightforward to use, and solid on the devices people actually have.',
    detail: 'Forms, WhatsApp and a build that stays fast on a phone connection.',
    image: '/hero-studio.jpg',
    position: '68% center',
  },
  {
    title: 'E-commerce Development',
    body: 'An online shop with a clear path from the product to payment, built so it is practical to run.',
    detail: 'The catalogue, the product page and checkout, without a shop that is harder to manage than the business.',
    image: '/studio-detail.jpg',
    position: 'center',
  },
  {
    title: 'Website Maintenance',
    body: 'The updates, fixes and care that keep a website accurate, secure and feeling finished.',
    detail: 'Copy changes, small repairs, and a site that still feels looked after six months later.',
    image: '/studio-light.jpg',
    position: '30% 70%',
  },
];

const steps = [
  {
    title: 'Discover',
    body: 'We learn the business, who it is for, and what the website has to do. The brief comes from that, not from a template.',
  },
  {
    title: 'Design',
    body: 'We set the pages, the type and the order of the story. You can see the direction before a line of the site is built.',
  },
  {
    title: 'Develop',
    body: 'We build it properly, then check it on phones, tablets and desktop. Speed and clarity are part of the build.',
  },
  {
    title: 'Launch',
    body: 'We put it live, look after the last details, and stay available once it is up. You see it before you pay.',
  },
];

const reasons = [
  {
    title: 'Thoughtful design',
    body: 'Each section earns its place. If it does not help the business, it does not go on the page.',
  },
  {
    title: 'Performance',
    body: 'Speed is part of the work. Pages are built to open quickly, including on a phone connection.',
  },
  {
    title: 'Responsive experiences',
    body: 'The layout is designed for a small screen first, then given room on a larger one.',
  },
  {
    title: 'Quality development',
    body: 'Clean structure, careful code, and nothing left over from a template.',
  },
  {
    title: 'Attention to detail',
    body: 'Alignment, spacing, type, and the small states people notice when something feels unfinished.',
  },
];

function StudioHero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const shiftX = useSpring(pointerX, { stiffness: 70, damping: 22, mass: 0.4 });
  const shiftY = useSpring(pointerY, { stiffness: 70, damping: 22, mass: 0.4 });

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    pointerX.set(px * -18);
    pointerY.set(py * -12);
  }

  return (
    <section
      id="hero"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative min-h-[100svh] overflow-hidden bg-black text-white"
    >
      <motion.div
        className="absolute -inset-y-[12%] inset-x-[-3%]"
        style={reduced ? undefined : { y: scrollY, x: shiftX }}
        aria-hidden="true"
      >
        <motion.div className="relative h-full w-full" style={reduced ? undefined : { y: shiftY }}>
          <Image
            src="/hero-studio.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center]"
          />
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,12,0.9)_0%,rgba(5,7,12,0.72)_34%,rgba(5,7,12,0.28)_62%,rgba(5,7,12,0.42)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05070c]"
      />

      <div className="relative z-[1] mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-end px-5 pt-28 pb-12 md:px-10 md:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            className="lg:col-span-8"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.out }}
          >
            <p className="text-micro flex items-center gap-3 text-white/70">
              <span aria-hidden="true" className="size-1.5 bg-orange" />
              Cape Town
            </p>
            <h1 className="mt-6 text-[clamp(2.65rem,4.7vw,4.75rem)] leading-[0.94] font-medium tracking-[-0.048em] text-white">
              Digital experiences.
              <br />
              Built to move businesses forward.
            </h1>
          </motion.div>

          <motion.div
            className="lg:col-span-4 lg:pb-1"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: reduced ? 0 : 0.12, ease: ease.out }}
          >
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-white/78">
              We design and develop exceptional websites that bring brands to life, connect with
              customers and help businesses grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#services"
                className="group inline-flex h-12 items-center bg-white px-5 text-sm font-medium text-[#111] transition-colors hover:bg-white/88"
              >
                See what we do
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center border border-white/45 px-5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PhotoFrame({
  src,
  position,
  children,
  label,
}: {
  src: string;
  position: string;
  children: ReactNode;
  label: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-black text-white" aria-label={label}>
      <motion.div className="absolute -inset-y-[14%] inset-x-0" style={reduced ? undefined : { y }} aria-hidden="true">
        <Image src={src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,12,0.35)_0%,rgba(5,7,12,0.15)_38%,rgba(5,7,12,0.82)_100%)]"
      />
      <div className="relative z-[1] mx-auto flex min-h-[100svh] w-full max-w-[1440px] items-end px-5 pt-28 pb-14 md:px-10 md:pb-16">
        {children}
      </div>
    </section>
  );
}

function ApproachScroll() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const [index, setIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length)));
    setIndex((current) => (current === next ? current : next));
  });

  const step = steps[index] ?? steps[0]!;

  return (
    <section ref={ref} className="relative h-[260vh] bg-bg md:h-[320vh]" aria-label="Our approach">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-end overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pt-28 pb-12 md:px-10 md:pb-16">
          <p className="text-micro text-gray-500">Our approach</p>
          <p className="mt-8 text-micro text-orange">
            {String(index + 1).padStart(2, '0')}
            <span className="text-white/30"> / {String(steps.length).padStart(2, '0')}</span>
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={step.title}
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: ease.out }}
            >
              <h2
                aria-live="polite"
                className="mt-3 text-[clamp(3.4rem,8vw,7.5rem)] leading-[0.9] font-medium tracking-[-0.055em] text-white"
              >
                {step.title}
              </h2>
              <p className="mt-6 max-w-xl text-lead text-white/70">{step.body}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 h-px w-full bg-white/15">
            <motion.div className="h-px origin-left bg-orange" style={{ scaleX: scrollYProgress }} />
          </div>
          <ol className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            {steps.map((item, itemIndex) => (
              <li
                key={item.title}
                className={itemIndex === index ? 'text-sm text-white' : 'text-sm text-white/35'}
                aria-current={itemIndex === index ? 'step' : undefined}
              >
                {item.title}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function StudioHome() {
  return (
    <>
      <StudioHero />

      <section className="bg-bg">
        <div className="mx-auto grid w-full max-w-[1440px] items-end gap-10 px-5 py-28 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[clamp(2.35rem,4.2vw,4.15rem)] leading-[1.04] font-medium tracking-[-0.045em] text-gray-900">
              Your business deserves more than an <span className="accent-word">ordinary</span> website.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
            <p className="text-lead text-gray-700">
              Design, development and technology, handled together. We plan the pages, shape how
              they look, and build them so they are fast, clear and ready for the people you want
              to reach.
            </p>
            <p className="mt-5 text-gray-700">
              Based in {site.location}. {site.hours}. You see the website before you pay.
            </p>
          </Reveal>
        </div>
      </section>

      <PhotoFrame src="/studio-light.jpg" position="center 40%" label="A considered website">
        <div className="grid w-full items-end gap-8 lg:grid-cols-12">
          <h2 className="text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] font-medium tracking-[-0.045em] lg:col-span-7">
            A website should feel as considered as the business behind it.
          </h2>
          <p className="max-w-md text-lead text-white/75 lg:col-span-4 lg:col-start-9">
            We design the pages, build them properly, and keep them fast on a phone. Someone should
            understand what you do, and how to reach you, in a few seconds.
          </p>
        </div>
      </PhotoFrame>

      <section id="services" className="scroll-mt-0 bg-bg">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <Reveal>
            <p className="text-micro text-gray-500">Services</p>
            <h2 className="mt-5 max-w-[12em] text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.05] font-medium tracking-[-0.04em] text-gray-900">
              Four things, done properly.
            </h2>
            <p className="mt-5 max-w-xl text-lead text-gray-700">
              Design, build, shop and care. Scroll through them. Each one is part of the same site,
              not a separate product.
            </p>
          </Reveal>
        </div>

        {services.map((service, index) => (
          <PhotoFrame
            key={service.title}
            src={service.image}
            position={service.position}
            label={service.title}
          >
            <div className="grid w-full items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-micro text-orange">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-4 text-[clamp(2.5rem,5vw,4.6rem)] leading-[0.96] font-medium tracking-[-0.048em]">
                  {service.title}
                </h3>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-lead text-white/80">{service.body}</p>
                <p className="mt-4 text-white/60">{service.detail}</p>
              </div>
            </div>
          </PhotoFrame>
        ))}
      </section>

      <ApproachScroll />

      <section className="border-t border-white/10 bg-bg">
        <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-28 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-micro text-gray-500">Why Brike Web</p>
              <h2 className="mt-5 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.04em] text-gray-900">
                Quiet standards. Visible in the work.
              </h2>
              <p className="mt-5 max-w-md text-lead text-gray-700">
                {site.tagline} The site is finished when it is clear, fast and ready for the people
                you want to reach.
              </p>
            </Reveal>
            <div className="relative mt-10 hidden min-h-[420px] overflow-hidden lg:block">
              <Image
                src="/studio-detail.jpg"
                alt=""
                fill
                sizes="40vw"
                className="object-cover object-center"
              />
            </div>
          </div>
          <ul className="border-b border-white/10 lg:col-span-7">
            {reasons.map((reason) => (
              <li
                key={reason.title}
                className="group grid gap-3 border-t border-white/10 py-7 transition-colors md:grid-cols-12 md:gap-8 md:py-8"
              >
                <h3 className="text-lg font-medium tracking-[-0.02em] text-gray-900 transition-transform duration-300 group-hover:translate-x-1 md:col-span-5">
                  {reason.title}
                </h3>
                <p className="text-gray-700 md:col-span-7">{reason.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PhotoFrame src="/studio-detail.jpg" position="center" label="How payment works">
        <div className="grid w-full items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-micro text-white/70">{site.location}</p>
            <h2 className="mt-4 max-w-[12em] text-[clamp(2.5rem,5vw,4.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
              Your website first. You pay when you love it.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lead text-white/75">
              No deposit. You see the site, and you pay only when you want it. {site.hours}.
            </p>
            <Link
              href="/pricing"
              className="link-draw mt-6 inline-flex text-sm font-medium text-white"
            >
              See the packages
            </Link>
          </div>
        </div>
      </PhotoFrame>

      <section className="bg-bg">
        <div className="mx-auto flex min-h-[78vh] w-full max-w-[1440px] flex-col justify-end px-5 py-24 md:px-10 md:py-32">
          <Reveal>
            <h2 className="max-w-[11em] text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.94] font-medium tracking-[-0.05em] text-white">
              Let&apos;s build something worth remembering.
            </h2>
            <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-lead text-white/70">
                Have an idea, a business or a project that deserves a better digital presence?
                Let&apos;s bring it to life.
              </p>
              <Link
                href="/contact"
                className="inline-flex h-12 w-fit items-center bg-orange px-6 text-sm font-medium text-navy transition-[filter] hover:brightness-110"
              >
                Start Your Project
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
