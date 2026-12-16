'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { Glass } from '@/components/home/sky/glass';
import { StudioPricing } from '@/components/home/StudioPricing';
import { SERVICES, wa } from '@/lib/home-sky';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { Counter, Magnetic, Marquee, Rise, ScrubWords, SplitTitle } from './fx';
import { EXAMPLES, SERVICE_ICONS, STEPS } from './icons';

function Kicker({ n, children }: { n: string; children: string }) {
  return (
    <p className="kicker">
      <span className="text-white/35">( {n} )</span> {children}
    </p>
  );
}

export function Manifesto() {
  return (
    <section className="px-5 pt-32 pb-24 md:px-10 md:pt-44 md:pb-36">
      <div className="mx-auto grid max-w-[1240px] gap-8 md:grid-cols-[180px_1fr]">
        <Kicker n="01">The studio</Kicker>
        <div>
          <ScrubWords
            className="text-[clamp(1.9rem,4.3vw,4rem)] leading-[1.08] font-medium tracking-[-0.035em] text-white"
            parts={[
              'Brike Web builds websites for Cape Town businesses',
              { img: '/examples/restaurant.jpg', alt: 'Example restaurant website' },
              'that want to be found, trusted and chosen. You see your design',
              { img: '/examples/barber.jpg', alt: 'Example barber website' },
              'before you pay. No deposit. Ready in days,',
              { img: '/examples/coast.jpg', alt: 'Example tour website' },
              'not months.',
            ]}
          />
          <Rise className="mt-12 flex flex-wrap items-center gap-6" delay={0.1}>
            <Magnetic>
              <Link href="/about" className="link-pill" data-cursor="Meet">
                Meet the studio <span aria-hidden="true">→</span>
              </Link>
            </Magnetic>
            <span className="text-[13px] text-white/50">4+ years building websites</span>
          </Rise>
        </div>
      </div>
    </section>
  );
}

export function Words() {
  return <Marquee words={['Websites', 'Menus', 'Maps', 'WhatsApp', 'Bookings', 'Social']} className="py-10 md:py-16" />;
}

export function ServiceRail() {
  const root = useRef<HTMLElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const track = root.current?.querySelector<HTMLElement>('.rail-track');
        if (!track) return;
        const distance = () => track.scrollWidth - window.innerWidth + 80;
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(SERVICES.length, Math.floor(self.progress * SERVICES.length) + 1);
              if (count.current) count.current.textContent = String(i).padStart(2, '0');
              if (fill.current) fill.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
        gsap.utils.toArray<HTMLElement>('.rail-card').forEach((card) => {
          gsap.fromTo(
            card.querySelector('.rail-num'),
            { xPercent: 40 },
            { xPercent: -40, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" className="rail relative scroll-mt-0 overflow-hidden">
      <div className="rail-track">
        <div className="rail-intro">
          <Kicker n="02">Services</Kicker>
          <SplitTitle
            text="Everything your business needs online."
            accent="online"
            className="mt-6 text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-white"
          />
          <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-white/60">
            Six things every local business needs on the web, built into one fast site.
          </p>
          <Link href="/services" className="link-pill mt-8" data-cursor="Open">
            All services <span aria-hidden="true">→</span>
          </Link>
          <p className="mt-10 hidden text-[12px] tracking-[0.2em] text-white/40 uppercase lg:block">Keep scrolling →</p>
        </div>

        {SERVICES.map((service, i) => {
          const Icon = SERVICE_ICONS[service.icon];
          return (
            <Glass key={service.id} tilt={6} className="rail-card rounded-[28px]">
              <span className="rail-num" aria-hidden="true">
                0{i + 1}
              </span>
              <div className="relative flex h-full flex-col p-7 md:p-9">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl border border-white/15 bg-white/10">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[12px] text-white/45">0{i + 1} / 06</span>
                </div>
                <h3 className="mt-auto text-[clamp(1.7rem,2.4vw,2.3rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{service.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.includes.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex items-center gap-5 text-[13px]">
                  <a
                    href={wa(`Hi Thanda, I'd like to ask about ${service.title.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white underline-offset-4 hover:underline"
                    data-cursor="Ask"
                  >
                    Ask about this ↗<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
                  </a>
                  <Link href={`/services#${service.id}`} className="text-white/60 hover:text-white">
                    Details
                  </Link>
                </div>
              </div>
            </Glass>
          );
        })}
      </div>

      <div className="rail-meter" aria-hidden="true">
        <span ref={count}>01</span>
        <span className="rail-bar">
          <span ref={fill} />
        </span>
        <span>06</span>
      </div>
    </section>
  );
}

export function Zoom() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=140%', pin: true, scrub: 1 },
        });
        tl.fromTo('.zoom-frame', { clipPath: 'inset(24% 32% 24% 32% round 36px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
          .fromTo('.zoom-img', { scale: 1.4 }, { scale: 1, ease: 'none' }, 0)
          .fromTo('.zoom-left', { xPercent: 0 }, { xPercent: -120, opacity: 0, ease: 'none' }, 0)
          .fromTo('.zoom-right', { xPercent: 0 }, { xPercent: 120, opacity: 0, ease: 'none' }, 0)
          .from('.zoom-copy > *', { y: 50, opacity: 0, stagger: 0.08, ease: 'power2.out', duration: 0.35 }, 0.62);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="zoom relative h-[100svh] overflow-hidden" aria-label="Example design">
      <p className="zoom-left zoom-side left-[6vw]" aria-hidden="true">
        Look
      </p>
      <p className="zoom-right zoom-side right-[6vw]" aria-hidden="true">
        sharp
      </p>
      <div className="zoom-frame absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/examples/restaurant.jpg" alt="An example restaurant website design" className="zoom-img size-full object-cover" />
        <div className="absolute inset-0 bg-[#04040c]/45" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#04040c]/90 via-[#04040c]/40 to-transparent" />
        <div className="zoom-copy absolute inset-x-0 bottom-0 mx-auto flex max-w-[1240px] flex-col items-end px-5 pb-14 text-right md:px-10 md:pb-20">
          <p className="kicker">Example design</p>
          <p className="mt-4 max-w-[16ch] text-[clamp(2.4rem,6vw,5.6rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-white">
            A site people <span className="font-serif font-normal italic">stop</span> for.
          </p>
          <p className="mt-4 max-w-[44ch] text-[15px] text-white/70">
            Big photographs, clear prices and one tap to book or message. Built for the phone in your customer&apos;s hand.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Examples() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const el = root.current?.querySelector<HTMLElement>('.peek');
      if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const x = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' });
        const y = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' });
        const r = gsap.quickTo(el, 'rotate', { duration: 0.9, ease: 'power3.out' });
        let lastX = 0;
        const list = root.current?.querySelector<HTMLElement>('.ex-list');
        const move = (event: PointerEvent) => {
          x(event.clientX);
          y(event.clientY);
          r(gsap.utils.clamp(-14, 14, (event.clientX - lastX) * 0.6));
          lastX = event.clientX;
        };
        const enter = () => gsap.to(el, { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out' });
        const leave = () => gsap.to(el, { scale: 0.3, opacity: 0, duration: 0.4, ease: 'expo.in' });
        window.addEventListener('pointermove', move, { passive: true });
        list?.addEventListener('pointerenter', enter);
        list?.addEventListener('pointerleave', leave);
        return () => {
          window.removeEventListener('pointermove', move);
          list?.removeEventListener('pointerenter', enter);
          list?.removeEventListener('pointerleave', leave);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="examples" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 md:grid-cols-[180px_1fr]">
          <Kicker n="03">Example designs</Kicker>
          <div>
            <SplitTitle
              text="Pick a style. We make it yours."
              accent="yours"
              className="text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-white"
            />
            <p className="mt-5 max-w-[48ch] text-[15px] text-white/60">
              These are example designs to show what is possible, not client projects. Tap one to ask for a site in that style.
            </p>
          </div>
        </div>

        <ul className="ex-list mt-16 border-t border-white/10">
          {EXAMPLES.map((example, i) => (
            <li key={example.name}>
              <a
                href={wa(`Hi Thanda, I like the ${example.name} example. Can you make something like it for my business?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="ex-row group"
                data-cursor="Ask"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="font-mono text-[12px] text-white/40">0{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={example.img} alt="" className="ex-thumb md:hidden" />
                <span className="ex-name">{example.name}</span>
                <span className="hidden text-[14px] text-white/55 md:block">{example.kind}</span>
                <span className="ex-arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only">, {example.kind}. Ask for this style on WhatsApp (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="peek" aria-hidden="true">
        {EXAMPLES.map((example, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={example.name} src={example.img} alt="" className={i === active ? 'is-on' : ''} />
        ))}
      </div>
    </section>
  );
}

export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>('.stack-card');
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const scroll = { trigger: next, start: 'top 85%', end: 'top 20%', scrub: true };
          gsap.to(card, { scale: 0.9 + i * 0.015, ease: 'none', scrollTrigger: scroll });
          gsap.to(card.querySelector('.stack-dim'), { opacity: 0.6, ease: 'none', scrollTrigger: scroll });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Kicker n="04">How it works</Kicker>
          <SplitTitle
            text="See it first. Pay when you love it."
            accent="love"
            className="mt-6 text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-white"
          />
          <p className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-white/60">
            Four steps, no deposit, and nothing to pay until the design is right.
          </p>
        </div>
        <ol className="grid gap-6">
          {STEPS.map((step, i) => (
            <li key={step.n} className="stack-card" style={{ top: `${120 + i * 28}px` }}>
              <Glass className="stack-glass flex min-h-[300px] flex-col rounded-[28px] p-8 md:min-h-[340px] md:p-10">
                <div className="flex items-start justify-between">
                  <span className="stack-n">{step.n}</span>
                  <span className="font-mono text-[12px] text-white/45">Step {i + 1} of 4</span>
                </div>
                <h3 className="mt-auto text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.04em] text-white">{step.title}</h3>
                <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-white/65">{step.text}</p>
                <span className="stack-dim" aria-hidden="true" />
              </Glass>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Facts() {
  return (
    <section className="px-5 py-10 md:px-10" aria-label="Facts">
      <div className="mx-auto grid max-w-[1240px] gap-4 md:grid-cols-3">
        <Glass tilt={10} className="fact rounded-[28px]">
          <Counter to={4} suffix="+" className="fact-n" />
          <p className="fact-l">Years building websites</p>
        </Glass>
        <Glass tilt={10} className="fact rounded-[28px]">
          <Counter from={2500} to={0} prefix="R" className="fact-n" />
          <p className="fact-l">Deposit. You pay after you approve the design</p>
        </Glass>
        <Glass tilt={10} className="fact rounded-[28px]">
          <span className="fact-n">
            <Counter from={30} to={3} />
            <span className="text-white/40">–5</span>
          </span>
          <p className="fact-l">Working days for a Starter site. Days, not months</p>
        </Glass>
      </div>
    </section>
  );
}

export function Plans() {
  return (
    <section id="plans" className="pt-28 pb-10 md:pt-40">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 md:grid-cols-[180px_1fr] md:px-10">
        <Kicker n="05">Plans</Kicker>
        <div>
          <SplitTitle
            text="Honest prices, clear as glass."
            accent="glass"
            className="text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-white"
          />
          <p className="mt-5 max-w-[48ch] text-[15px] text-white/60">
            Once-off prices. No deposit. You pay after you approve the design. Tap a card to ask for a quote.
          </p>
        </div>
      </div>
      <StudioPricing />
      <div className="mx-auto flex max-w-[1240px] flex-wrap gap-3 px-5 md:px-10">
        <Link href="/packages" className="link-pill" data-cursor="Compare">
          Compare what each plan includes <span aria-hidden="true">→</span>
        </Link>
        <Link href="/pricing" className="link-pill link-pill-ghost" data-cursor="Build">
          Build an exact quote
        </Link>
      </div>
    </section>
  );
}
