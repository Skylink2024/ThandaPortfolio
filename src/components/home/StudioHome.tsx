'use client';

import { useRef, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { industries } from '@data/builder';
import { namedProjects, type Project } from '@data/projects';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';
import { ease } from '@/lib/motion';

const services = [
  {
    title: 'Website Design',
    body: 'The structure, type and imagery of a site, decided around what a customer needs to understand and do.',
  },
  {
    title: 'Website Development',
    body: 'A carefully built website: quick to load, straightforward to use, and solid on the devices people actually have.',
  },
  {
    title: 'E-commerce Development',
    body: 'An online shop with a clear path from the product to payment, built so it is practical to run.',
  },
  {
    title: 'Website Maintenance',
    body: 'The updates, fixes and care that keep a website accurate, secure and feeling finished.',
  },
];

const steps = [
  {
    title: 'Discover',
    body: 'We learn the business, who it is for, and what the website has to do.',
  },
  {
    title: 'Design',
    body: 'We set the pages, the type and the order of the story before anything is built.',
  },
  {
    title: 'Develop',
    body: 'We build the site properly, then check it on phones, tablets and desktop.',
  },
  {
    title: 'Launch',
    body: 'We put it live, look after the last details, and stay available once it is up.',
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

function industryLabel(id: Project['industry']) {
  return industries.find((item) => item.id === id)?.label ?? 'Website';
}

function StudioHero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const shiftX = useSpring(pointerX, { stiffness: 70, damping: 22, mass: 0.4 });
  const shiftY = useSpring(pointerY, { stiffness: 70, damping: 22, mass: 0.4 });

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    pointerX.set(px * -16);
    pointerY.set(py * -10);
  }

  return (
    <section
      id="hero"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative min-h-[100svh] overflow-hidden bg-black text-white"
    >
      <motion.div
        className="absolute -inset-y-[10%] inset-x-[-2%]"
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
                href="/#work"
                className="group inline-flex h-12 items-center bg-white px-5 text-sm font-medium text-[#111] transition-colors hover:bg-white/88"
              >
                Explore Our Work
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center border border-white/45 px-5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/8"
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

function ProjectSpread({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, '0');
  const flipped = index % 2 === 1;

  return (
    <article className={cn('grid items-stretch gap-8 lg:grid-cols-12 lg:gap-14', index > 0 && 'mt-24 md:mt-32')}>
      <Link
        href={`/work/${project.slug}`}
        aria-label={`View ${project.name}`}
        className={cn(
          'group relative flex min-h-[440px] flex-col justify-between overflow-hidden bg-[#14161c] p-8 sm:min-h-[520px] md:p-12 lg:col-span-7 lg:min-h-[640px]',
          flipped && 'lg:order-2',
        )}
      >
        <span className="text-micro text-white/65">Photograph to be added</span>
        <span
          aria-hidden="true"
          className="font-heading text-[7.5rem] leading-none tracking-[-0.07em] text-white/25 transition-colors duration-500 select-none group-hover:text-orange/80 md:text-[11rem]"
        >
          {number}
        </span>
        <span className="text-sm text-white/80">
          View project
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            {' '}
            →
          </span>
        </span>
      </Link>

      <div className={cn('flex flex-col justify-end lg:col-span-5', flipped && 'lg:order-1')}>
        <p className="text-micro text-gray-500">
          {number}
          <span className="mx-2 text-white/25">/</span>
          {industryLabel(project.industry)}
        </p>
        <h3 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em] text-gray-900">
          {project.name}
        </h3>
        <p className="mt-5 max-w-md text-lead text-gray-700">{project.summary}</p>
        {project.placeholder ? (
          <p className="mt-4 max-w-md text-sm text-gray-500">Case study in progress.</p>
        ) : null}
        <Link href={`/work/${project.slug}`} className="link-draw mt-8 inline-flex w-fit text-sm font-medium text-white">
          View project
        </Link>
      </div>
    </article>
  );
}

export function StudioHome() {
  const work = namedProjects();

  return (
    <>
      <StudioHero />

      <section className="bg-bg">
        <div className="mx-auto grid w-full max-w-[1440px] items-end gap-10 px-5 py-28 md:px-10 md:py-40 lg:grid-cols-12 lg:gap-16">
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
          </Reveal>
        </div>
      </section>

      <section id="work" className="scroll-mt-28 border-t border-white/10 bg-bg">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
          <Reveal>
            <p className="text-micro text-gray-500">Selected work</p>
            <p className="mt-5 max-w-xl text-lead text-gray-700">
              A small studio keeps the work close. Projects are shown here as the photography and
              the case study are ready.
            </p>
          </Reveal>

          {work.length ? (
            <div className="mt-16 md:mt-20">
              {work.map((project, index) => (
                <ProjectSpread key={project.slug} project={project} index={index} />
              ))}
            </div>
          ) : (
            <p className="mt-16 max-w-md text-gray-700">
              Selected work will be published here. Nothing is shown until it is a real project.
            </p>
          )}
        </div>
      </section>

      <section id="services" className="scroll-mt-28 border-t border-white/10 bg-bg">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="text-micro text-gray-500">Services</p>
              <h2 className="mt-5 text-[clamp(2.2rem,3.4vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.04em] text-gray-900">
                Four things, done properly.
              </h2>
            </Reveal>
            <ol className="border-b border-white/10 lg:col-span-8">
              {services.map((service, index) => (
                <li
                  key={service.title}
                  className="group grid gap-3 border-t border-white/10 py-8 md:grid-cols-12 md:gap-6 md:py-10"
                >
                  <span className="text-micro text-gray-500 transition-colors duration-300 group-hover:text-orange md:col-span-2">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[1.65rem] leading-none font-medium tracking-[-0.03em] text-gray-900 transition-transform duration-300 group-hover:translate-x-1 md:col-span-5">
                    {service.title}
                  </h3>
                  <p className="max-w-md text-gray-700 md:col-span-5">{service.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-bg">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
          <Reveal>
            <p className="text-micro text-gray-500">Our approach</p>
            <h2 className="mt-5 max-w-[18em] text-[clamp(2.3rem,4vw,3.9rem)] leading-[1.04] font-medium tracking-[-0.045em] text-gray-900">
              Good design is intentional. Great development makes it work.
            </h2>
          </Reveal>
          <ol className="mt-16 grid gap-12 border-t border-white/10 pt-10 md:mt-24 md:grid-cols-4 md:gap-8 md:pt-12">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 0.06}>
                <span className="text-micro text-orange">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-[1.75rem] leading-none font-medium tracking-[-0.03em] text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-gray-700">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-white/10 bg-bg">
        <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-28 md:px-10 md:py-40 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="text-micro text-gray-500">Why Brike Web</p>
            <h2 className="mt-5 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.04em] text-gray-900">
              Quiet standards. Visible in the work.
            </h2>
          </Reveal>
          <ul className="border-b border-white/10 lg:col-span-8">
            {reasons.map((reason) => (
              <li key={reason.title} className="grid gap-3 border-t border-white/10 py-7 md:grid-cols-12 md:gap-8 md:py-8">
                <h3 className="text-lg font-medium tracking-[-0.02em] text-gray-900 md:col-span-4">
                  {reason.title}
                </h3>
                <p className="text-gray-700 md:col-span-7 md:col-start-6">{reason.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10 bg-bg">
        <div className="mx-auto flex min-h-[72vh] w-full max-w-[1440px] flex-col justify-end px-5 py-24 md:px-10 md:py-32">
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
