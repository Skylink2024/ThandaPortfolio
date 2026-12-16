'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { Glass } from '@/components/home/sky/glass';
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
          const frame = block.querySelector('.svc-img');
          if (frame) {
            gsap.fromTo(
              frame,
              { clipPath: 'inset(18% 18% 18% 18% round 28px)' },
              { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: block, start: 'top 90%', end: 'top 35%', scrub: 1 } },
            );
          }
          if (img) {
            gsap.fromTo(img, { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: block, start: 'top bottom', end: 'bottom top', scrub: true } });
          }
          gsap.from(block.querySelectorAll('.svc-in'), {
            y: 40,
            opacity: 0,
            stagger: 0.08,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: { trigger: block, start: 'top 75%', once: true },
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

      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-24 md:px-10 lg:grid-cols-[230px_1fr]">
        <nav aria-label="Services on this page" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          <ol className="grid gap-1">
            {SERVICES.map((service, i) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  aria-current={active === service.id ? 'location' : undefined}
                  className={cn('svc-index', active === service.id && 'is-on')}
                >
                  <span className="font-mono text-[11px]">0{i + 1}</span>
                  {service.title}
                </a>
              </li>
            ))}
          </ol>
          <Link href="/packages" className="link-pill mt-8">
            See plans <span aria-hidden="true">→</span>
          </Link>
        </nav>

        <div className="grid gap-24 md:gap-32">
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[service.icon];
            const example = EXAMPLES[i % EXAMPLES.length]!;
            return (
              <article key={service.id} id={service.id} className="svc grid scroll-mt-28 items-center gap-8 md:grid-cols-2 md:gap-10">
                <div className={cn('svc-img relative aspect-[4/5] overflow-hidden rounded-[28px]', i % 2 && 'md:order-2')}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={example.img} alt={`Example ${example.kind.toLowerCase()} design`} className="absolute inset-0 size-full scale-125 object-cover" />
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] text-white/80 backdrop-blur-md">
                    Example design
                  </span>
                </div>
                <Glass tilt={5} className="rounded-[28px] p-7 md:p-10">
                  <div className="svc-in flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl border border-white/15 bg-white/10">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="stack-n text-[clamp(3rem,6vw,5rem)]">0{i + 1}</span>
                  </div>
                  <h2 className="svc-in mt-8 text-[clamp(2rem,3.4vw,3rem)] leading-[1] font-semibold tracking-[-0.04em] text-white">
                    {service.title}
                  </h2>
                  <p className="svc-in mt-4 text-[16px] leading-relaxed text-white/70">{service.text}</p>
                  <p className="svc-in mt-7 text-[12px] font-semibold tracking-[0.16em] text-white/45 uppercase">What you get</p>
                  <ul className="svc-in mt-3 flex flex-wrap gap-2">
                    {service.includes.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="svc-in mt-9 flex flex-wrap items-center gap-3">
                    <a
                      href={wa(`Hi Thanda, I'd like to ask about ${service.title.toLowerCase()}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-white"
                      data-cursor="Ask"
                    >
                      Ask on WhatsApp
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <Link href="/packages" className="link-pill link-pill-ghost">
                      Which plan?
                    </Link>
                  </div>
                </Glass>
              </article>
            );
          })}
        </div>
      </div>

      <Marquee words={['Talk', 'Design', 'Build', 'Launch']} className="py-10" />

      <section className="px-5 py-24 md:px-10" aria-labelledby="svc-steps">
        <div className="mx-auto max-w-[1240px]">
          <p className="kicker">How it works</p>
          <h2 id="svc-steps" className="mt-5 max-w-[18ch] text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white">
            See it first. Pay when you <span className="font-serif font-normal italic">love</span> it.
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.n}>
                <Glass tilt={8} className="h-full rounded-[24px] p-6">
                  <span className="font-mono text-[12px] text-white/45">{step.n}</span>
                  <h3 className="mt-10 text-[24px] font-semibold tracking-[-0.03em] text-white">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/60">{step.text}</p>
                </Glass>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <Magnetic>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn-white" data-cursor="Chat">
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
