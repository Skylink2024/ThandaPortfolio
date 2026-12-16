'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { SERVICES, wa } from '@/lib/home-sky';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/cn';
import { Magnetic, Marquee } from './fx';
import { EXAMPLES, SERVICE_ICONS, STEPS } from './icons';
import { PageHero } from './PageHero';

export function ServicesView() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(SERVICES[0]?.id ?? '');

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.svc').forEach((block) => {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (self.isActive) setActive(block.id);
          },
        });
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('.svc').forEach((block) => {
          const img = block.querySelector('.svc-img img');
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -8 },
              {
                yPercent: 8,
                ease: 'none',
                scrollTrigger: { trigger: block, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            );
          }
          gsap.from(block.querySelectorAll('.svc-in'), {
            y: 28,
            opacity: 0,
            stagger: 0.06,
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: { trigger: block, start: 'top 78%', once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <PageHero
        kicker="Services"
        title="Everything your business needs online."
        accent="online"
        primaryHref="/packages"
        primaryLabel="See plans"
      >
        Websites, shops, Google and care — built so Cape Town customers can find you and get in touch. Ask about any of
        them on WhatsApp, or pick a plan that bundles them.
      </PageHero>

      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-24 md:px-10 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Services on this page" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          <ol className="grid gap-0 border-t border-white/10">
            {SERVICES.map((service, i) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  aria-current={active === service.id ? 'location' : undefined}
                  className={cn('svc-index', active === service.id && 'is-on')}
                >
                  <span className="font-mono text-[11px] text-[#b6abff]/70">0{i + 1}</span>
                  {service.title}
                </a>
              </li>
            ))}
          </ol>
          <Link href="/packages" className="text-link-neon mt-8 inline-block">
            See plans →
          </Link>
        </nav>

        <div className="grid gap-28 md:gap-36">
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[service.icon];
            const example = EXAMPLES[i % EXAMPLES.length]!;
            return (
              <article
                key={service.id}
                id={service.id}
                className="svc grid scroll-mt-28 items-center gap-10 border-t border-white/10 pt-12 md:grid-cols-2 md:gap-14"
              >
                <div className={cn('svc-img relative aspect-[4/5] overflow-hidden', i % 2 && 'md:order-2')}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={example.img}
                    alt={`Example ${example.kind.toLowerCase()} design`}
                    className="absolute inset-0 size-full scale-110 object-cover"
                  />
                  <span className="absolute bottom-4 left-0 text-[11px] tracking-[0.16em] text-white/70 uppercase">
                    Example design
                  </span>
                </div>

                <div>
                  <div className="svc-in flex items-center justify-between gap-4">
                    <Icon className="size-5 text-[#b6abff]" aria-hidden="true" />
                    <span className="font-mono text-[12px] tracking-[0.18em] text-white/35">0{i + 1}</span>
                  </div>
                  <h2 className="svc-in mt-6 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-white">
                    {service.title}
                  </h2>
                  <p className="svc-in mt-4 max-w-[42ch] text-[16px] leading-relaxed text-white/65">{service.text}</p>
                  <p className="svc-in mt-8 text-[11px] font-medium tracking-[0.18em] text-[#b6abff]/75 uppercase">
                    What you get
                  </p>
                  <ul className="svc-in mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {service.includes.map((item) => (
                      <li key={item} className="text-[14px] text-white/70">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="svc-in mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
                    <a
                      href={wa(`Hi Thanda, I'd like to ask about ${service.title.toLowerCase()}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill pill-volt"
                    >
                      Ask on WhatsApp
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <Link href="/packages" className="text-link-neon">
                      Which plan?
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Marquee words={['Talk', 'Design', 'Build', 'Launch']} className="py-10" />

      <section className="px-5 py-24 md:px-10" aria-labelledby="svc-steps">
        <div className="mx-auto max-w-[1240px]">
          <p className="sec-kicker">How it works</p>
          <h2
            id="svc-steps"
            className="mt-5 max-w-[18ch] text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white"
          >
            See it first. Pay when you <span className="font-serif font-normal italic">love</span> it.
          </h2>
          <ol className="mt-14 grid gap-0 border-t border-white/10 md:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.n} className="border-b border-white/10 py-8 md:border-r md:border-b-0 md:px-6 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <span className="font-mono text-[12px] tracking-[0.16em] text-[#b6abff]">{step.n}</span>
                <h3 className="mt-8 text-[20px] font-semibold tracking-[-0.03em] text-white md:text-[22px]">{step.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/55">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14">
            <Magnetic>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-volt" data-cursor="Chat">
                Start on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
