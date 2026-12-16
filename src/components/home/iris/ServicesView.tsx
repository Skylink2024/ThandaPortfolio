'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { SERVICES, wa } from '@/lib/home-sky';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/cn';
import { Magnetic, Marquee } from './fx';
import { SERVICE_IMAGES, STEPS } from './icons';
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
              { yPercent: -6, scale: 1.06 },
              {
                yPercent: 6,
                scale: 1,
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
        tone="services"
        kicker="Services"
        title="Everything your business needs online."
        accent="online"
        primaryHref="/packages"
        primaryLabel="See plans"
      >
        Websites, shops, Google and care — built so Cape Town customers can find you and get in touch. Ask about any of
        them on WhatsApp, or pick a plan that bundles them.
      </PageHero>

      <Marquee words={['Talk', 'Design', 'Build', 'Launch']} className="my-2" />

      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-24 md:px-10 lg:grid-cols-[200px_1fr]">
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

        <div className="grid gap-24 md:gap-32">
          {SERVICES.map((service, i) => {
            const visual = SERVICE_IMAGES[service.id] ?? SERVICE_IMAGES.websites!;
            const layout = i % 3;

            return (
              <article key={service.id} id={service.id} className="svc scroll-mt-28 border-t border-white/10 pt-12">
                {layout === 0 ? (
                  <>
                    <div className="svc-img relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={visual.img}
                        alt={visual.alt}
                        className="absolute inset-0 size-full scale-105 object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05040e] via-[#05040e]/35 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                        <p className="svc-in font-mono text-[12px] tracking-[0.18em] text-[#cdd8ff]">0{i + 1}</p>
                        <h2 className="svc-in mt-3 max-w-[18ch] text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-white">
                          {service.title}
                        </h2>
                      </div>
                    </div>
                    <div className="mt-8 grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
                      <p className="svc-in max-w-[46ch] text-[17px] leading-relaxed text-white/70">{service.text}</p>
                      <div>
                        <p className="svc-in text-[11px] font-medium tracking-[0.18em] text-[#b6abff]/80 uppercase">
                          What you get
                        </p>
                        <ul className="svc-in mt-3 flex flex-wrap gap-x-5 gap-y-2">
                          {service.includes.map((item) => (
                            <li key={item} className="text-[15px] text-white/75">
                              {item}
                            </li>
                          ))}
                        </ul>
                        <div className="svc-in mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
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
                    </div>
                  </>
                ) : layout === 1 ? (
                  <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
                    <div className="md:col-span-5">
                      <p className="svc-in font-mono text-[12px] tracking-[0.18em] text-[#cdd8ff]">0{i + 1}</p>
                      <h2 className="svc-in mt-5 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-white">
                        {service.title}
                      </h2>
                      <p className="svc-in mt-4 max-w-[42ch] text-[17px] leading-relaxed text-white/70">{service.text}</p>
                      <p className="svc-in mt-8 text-[11px] font-medium tracking-[0.18em] text-[#b6abff]/80 uppercase">
                        What you get
                      </p>
                      <ul className="svc-in mt-3 space-y-2 border-l border-[#6f80ff]/45 pl-4">
                        {service.includes.map((item) => (
                          <li key={item} className="text-[15px] text-white/75">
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
                    <div className="svc-img relative aspect-[4/5] overflow-hidden md:col-span-7 md:aspect-[5/4]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={visual.img}
                        alt={visual.alt}
                        className="absolute inset-0 size-full scale-105 object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#05040e]/45 via-transparent to-transparent" />
                    </div>
                  </div>
                ) : (
                  <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
                    <div className="svc-img relative aspect-[5/4] overflow-hidden md:col-span-7 md:aspect-[16/11]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={visual.img}
                        alt={visual.alt}
                        className="absolute inset-0 size-full scale-105 object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-[#05040e]/5 via-transparent to-transparent" />
                    </div>
                    <div className="md:col-span-5">
                      <p className="svc-in font-mono text-[12px] tracking-[0.18em] text-[#cdd8ff]">0{i + 1}</p>
                      <h2 className="svc-in mt-5 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-white">
                        {service.title}
                      </h2>
                      <p className="svc-in mt-4 max-w-[42ch] text-[17px] leading-relaxed text-white/70">{service.text}</p>
                      <div className="svc-in mt-8 flex flex-wrap gap-3">
                        {service.includes.map((item) => (
                          <span
                            key={item}
                            className="border border-[#6f80ff]/35 px-3 py-1.5 text-[14px] text-white/80"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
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
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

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
              <li
                key={step.n}
                className="border-b border-white/10 py-8 md:border-r md:border-b-0 md:px-6 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <span className="font-mono text-[12px] tracking-[0.16em] text-[#b6abff]">{step.n}</span>
                <h3 className="mt-8 text-[20px] font-semibold tracking-[-0.03em] text-white md:text-[22px]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">{step.text}</p>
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
