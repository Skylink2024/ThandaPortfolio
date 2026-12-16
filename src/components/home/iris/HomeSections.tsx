'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { formatZAR } from '@/lib/format';
import { HOME_SERVICES, wa } from '@/lib/home-sky';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { FlowRibbon } from './FlowRibbon';
import { Rise } from './fx';

const ShaderAnimation = dynamic(
  () => import('@/components/ui/shader-animation').then((mod) => mod.ShaderAnimation),
  { ssr: false },
);

/** Atmospheric slides — not website screenshots. Clear copy on the image. */
const PROCESS_SLIDES = [
  {
    n: '01',
    kicker: 'Start here',
    title: 'Tell me about your business',
    text: 'WhatsApp me or use the builder. Share your logo, photos, hours and what you sell — that’s enough to begin.',
    img: '/images/process/01.jpg',
    alt: 'Calm workspace light',
    label: 'No deposit',
  },
  {
    n: '02',
    kicker: 'I build first',
    title: 'You get a real preview',
    text: 'I design and build your site with no money upfront. Usually within days you open a working link on your phone.',
    img: '/studio-light.jpg',
    alt: 'Glass and soft studio light',
    label: 'Days, not months',
  },
  {
    n: '03',
    kicker: 'We polish it',
    title: 'Ask for every change',
    text: 'Tell me what to tweak — colours, copy, photos, layout. We refine together until it feels like your brand.',
    img: '/hero-cinematic.jpg',
    alt: 'Cinematic glass detail',
    label: 'Until you love it',
  },
  {
    n: '04',
    kicker: 'Then you pay',
    title: 'Approve — then go live',
    text: 'Happy? You pay once, the site goes live on your domain, and you own it. If it’s not right, you walk away.',
    img: '/images/process/04.jpg',
    alt: 'People celebrating a launch',
    label: 'Pay after approval',
  },
] as const;

/**
 * Promise — living purple light, matched to the hero ion.
 * Ribbons stay soft so the words stay clear.
 */
export function WhatWeDo() {
  return (
    <section id="promise" className="promise relative z-10 min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 opacity-70">
        <FlowRibbon className="h-full w-full" intensity={0.7} />
      </div>
      <div className="absolute inset-0 opacity-45 mix-blend-screen">
        <ShaderAnimation
          className="h-full w-full"
          tint="#6f80ff"
          tintMix={0.9}
          intensity={0.95}
          speed={0.48}
          maxDpr={1.25}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030306]/70 via-[#030306]/45 to-[#030306]/85" />

      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 py-28 text-center md:px-10">
        <p className="text-[12px] font-medium tracking-[0.22em] text-white/55 uppercase">How we work</p>
        <Rise>
          <h2 className="mt-6 max-w-[16ch] text-[clamp(2.8rem,8vw,6.2rem)] leading-[0.96] font-semibold tracking-[-0.05em] text-white [text-shadow:0_2px_40px_rgba(0,0,0,0.55)]">
            We do the work.
            <br />
            <span className="font-serif font-normal italic tracking-[-0.03em] text-white">You pay when it’s done.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-[36ch] text-[17px] leading-relaxed text-white/80 md:text-[18px] [text-shadow:0_1px_20px_rgba(0,0,0,0.5)]">
            No deposit. No guessing. A finished website in your hands first — then you decide.
          </p>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[
              { k: 'R0', v: 'upfront' },
              { k: 'Days', v: 'not months' },
              { k: 'You', v: 'approve first' },
            ].map((item) => (
              <li key={item.k} className="text-center">
                <p className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.04em] text-white">{item.k}</p>
                <p className="mt-1 text-[12px] tracking-[0.14em] text-white/55 uppercase">{item.v}</p>
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </section>
  );
}

/** Services — matches live site. */
export function HomeServices() {
  return (
    <section id="services" className="relative z-10 scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1100px] rounded-[28px] bg-[#030306]/55 px-5 py-10 backdrop-blur-[2px] md:px-10 md:py-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Services</p>
            <h2 className="mt-4 max-w-[16ch] text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
              What I do
            </h2>
          </div>
          <Link href="/services" className="text-[14px] text-white/70 underline-offset-4 hover:text-white hover:underline">
            All services →
          </Link>
        </div>

        <ul className="mt-14 divide-y divide-white/15 border-y border-white/15">
          {HOME_SERVICES.map((service, i) => (
            <li key={service.id}>
              <Rise delay={i * 0.04}>
                <div className="grid gap-3 py-7 md:grid-cols-[72px_1fr_auto] md:items-baseline md:gap-8">
                  <span className="font-mono text-[12px] text-white/45">0{i + 1}</span>
                  <div>
                    <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-white md:text-[20px]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-white/70">{service.text}</p>
                  </div>
                  <span className="text-[13px] text-white/55 md:justify-self-end">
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

/** How pay-after works — auto carousel with atmosphere photos + clear copy on the image. */
export function HomeProcess() {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = track.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(el.children, {
        opacity: 0,
        y: 28,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });

      let down = false;
      let paused = false;
      let startX = 0;
      let startScroll = 0;
      let resumeTimer = 0;

      const pauseAuto = (ms = 5000) => {
        paused = true;
        window.clearTimeout(resumeTimer);
        resumeTimer = window.setTimeout(() => {
          paused = false;
        }, ms);
      };

      const onDown = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        down = true;
        pauseAuto(8000);
        startX = e.clientX;
        startScroll = el.scrollLeft;
        el.setPointerCapture(e.pointerId);
        el.classList.add('is-dragging');
      };
      const onMove = (e: PointerEvent) => {
        if (!down) return;
        el.scrollLeft = startScroll - (e.clientX - startX);
      };
      const onUp = () => {
        down = false;
        el.classList.remove('is-dragging');
      };
      const onWheel = () => pauseAuto(6000);
      const onEnter = () => {
        paused = true;
        window.clearTimeout(resumeTimer);
      };
      const onLeave = () => {
        pauseAuto(2500);
      };

      let visible = false;
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? false;
        },
        { threshold: 0.35 },
      );
      io.observe(el);

      const tick = window.setInterval(() => {
        if (!visible || paused || down || document.hidden) return;
        const slides = Array.from(el.children) as HTMLElement[];
        if (slides.length < 2) return;
        const center = el.scrollLeft + el.clientWidth / 2;
        let index = 0;
        let best = Infinity;
        slides.forEach((slide, i) => {
          const mid = slide.offsetLeft + slide.offsetWidth / 2;
          const d = Math.abs(mid - center);
          if (d < best) {
            best = d;
            index = i;
          }
        });
        const next = slides[(index + 1) % slides.length]!;
        el.scrollTo({ left: next.offsetLeft - (el.clientWidth - next.offsetWidth) / 2, behavior: 'smooth' });
      }, 4200);

      el.addEventListener('pointerdown', onDown);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onUp);
      el.addEventListener('wheel', onWheel, { passive: true });
      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointerleave', onLeave);

      return () => {
        window.clearInterval(tick);
        window.clearTimeout(resumeTimer);
        io.disconnect();
        el.removeEventListener('pointerdown', onDown);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointercancel', onUp);
        el.removeEventListener('wheel', onWheel);
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointerleave', onLeave);
      };
    });
    return () => mm.revert();
  });

  return (
    <section id="process" className="relative z-10 scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-[1100px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Process</p>
            <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
              How pay-after works
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/70">
              Four clear steps. You see the site before you spend a cent.
            </p>
          </div>
          <p className="hidden text-[13px] text-white/40 md:block">Auto-plays · drag to explore</p>
        </div>
      </div>

      <div ref={track} className="proc-carousel mt-12 md:mt-16" aria-label="Pay-after steps carousel">
        {PROCESS_SLIDES.map((slide) => (
          <article key={slide.n} className="proc-slide">
            <div className="proc-slide-frame">
              <div className="relative aspect-[16/10]">
                <Image
                  src={slide.img}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 768px) 720px, 85vw"
                  className="object-cover"
                  draggable={false}
                />
                <div className="proc-slide-veil" />
                <div className="proc-slide-copy">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[12px] tracking-[0.18em] text-white/80">
                      {slide.n} · {slide.kicker}
                    </p>
                    <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] tracking-[0.12em] text-white uppercase backdrop-blur-md">
                      {slide.label}
                    </span>
                  </div>
                  <h3 className="mt-4 max-w-[18ch] text-[clamp(1.65rem,3.2vw,2.3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
                    {slide.title}
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-white/85 md:text-[16px]">{slide.text}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Soft affordability beat — no price cards. */
export function HomeAffordable() {
  return (
    <section id="affordable" className="relative z-10 scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[820px] text-center">
        <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Simple pricing</p>
        <Rise>
          <h2 className="mt-5 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
            A proper website shouldn’t cost a fortune.
          </h2>
          <p className="mx-auto mt-6 max-w-[42ch] text-[16px] leading-relaxed text-white/70 md:text-[17px]">
            Once-off packages from {formatZAR(2500)}. No deposit. No monthly trap. You only pay when you approve the
            design — and every Rand stays clear before you start.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/packages" className="pill pill-light">
              See plans
            </Link>
            <a href={wa('Hi Thanda, I’d like a simple quote for my business website.')} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
              Ask for a quote
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/** Closing call to action. */
export function HomeCta() {
  return (
    <section id="start" className="relative z-10 scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[720px] text-center">
        <p className="text-[12px] font-medium tracking-[0.16em] text-white/50 uppercase">Start a project</p>
        <Rise>
          <h2 className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-white">
            Ready to see your website before you pay?
          </h2>
          <p className="mx-auto mt-5 max-w-[40ch] text-[16px] leading-relaxed text-white/70">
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
