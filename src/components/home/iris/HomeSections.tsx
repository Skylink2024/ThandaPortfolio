'use client';

import Image from 'next/image';
import Link from 'next/link';
import { StudioPricing } from '@/components/home/StudioPricing';
import { DeviceFrame } from '@/components/ui/DeviceFrame';
import { MiniSite } from '@/components/home/MiniSite';
import { exampleDesigns } from '@/components/home/exampleDesigns';
import { formatZAR } from '@/lib/format';
import { HOME_SERVICES, wa } from '@/lib/home-sky';
import { homePlans } from '@/lib/studio-plans';
import { namedProjects } from '@data/projects';
import { site } from '@data/site';
import { EXAMPLES, STEPS } from './icons';
import { Rise } from './fx';

const oceanFade = exampleDesigns[0]!;
const featuredWork = namedProjects().filter((p) => p.featured).slice(0, 3);

/** What we do — live site statement + visual. */
export function WhatWeDo() {
  return (
    <section id="what" className="relative scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">What we do</p>
          <Rise>
            <h2 className="mt-5 text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
              Your website first. You pay when you love it.
            </h2>
            <p className="mt-6 max-w-[48ch] text-[16px] leading-relaxed text-white/60">
              Menus, hours, maps, WhatsApp and booking — on a site that looks right on a phone. You approve the
              design first. You only pay when you love it.
            </p>
          </Rise>
        </div>

        <Rise delay={0.08}>
          <div className="relative">
            <DeviceFrame device="desktop" url="yourbusiness.co.za" className="border-white/10 bg-[#0a0a12] shadow-[0_30px_80px_-40px_rgba(80,100,255,0.55)]">
              <MiniSite design={oceanFade} />
            </DeviceFrame>
            <p className="mt-3 text-center text-[12px] text-white/40">
              Ocean Fade Barbers · Example design
            </p>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/** Selected work from the live site — with real covers. */
export function HomeWork() {
  return (
    <section id="work" className="relative scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">Selected work</p>
            <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
              Recent work
            </h2>
          </div>
          <Link href="/work" className="text-[14px] text-white/55 underline-offset-4 hover:text-white hover:underline">
            All work →
          </Link>
        </div>

        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {featuredWork.map((project, i) => (
            <li key={project.slug}>
              <Rise delay={i * 0.05}>
                <a
                  href={project.liveUrl || `/work/${project.slug}`}
                  target={project.liveUrl ? '_blank' : undefined}
                  rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-white/5">
                    <Image
                      src={project.cover}
                      alt={`${project.name} website`}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-white">{project.name}</h3>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-white/50">{project.summary}</p>
                    </div>
                    <span className="shrink-0 text-[11px] tracking-[0.12em] text-white/35 uppercase">
                      {project.category || 'Website'}
                    </span>
                  </div>
                </a>
              </Rise>
            </li>
          ))}
        </ul>

        {/* Atmosphere strip — real images, not letters */}
        <ul className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
          {EXAMPLES.map((ex, i) => (
            <li key={ex.name} className={i === 4 ? 'hidden md:block' : undefined}>
              <div className="relative aspect-[3/4] overflow-hidden border border-white/10">
                <Image
                  src={ex.img}
                  alt=""
                  fill
                  sizes="20vw"
                  className="object-cover opacity-80 transition-opacity duration-500 hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <p className="text-[12px] font-medium text-white">{ex.name}</p>
                  <p className="text-[11px] text-white/55">{ex.kind}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12px] text-white/35">Example looks — fictional businesses, not client work.</p>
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

/** How pay-after works — live site process. */
export function HomeProcess() {
  return (
    <section id="process" className="relative scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-[640px]">
          <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">Process</p>
          <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
            How pay-after works
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/55">
            You see your website before you spend a cent.
          </p>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.n}>
              <Rise delay={i * 0.05}>
                <span className="font-mono text-[12px] text-white/35">{step.n}</span>
                <h3 className="mt-3 text-[18px] leading-snug font-semibold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/55">{step.text}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Meet Thanda — live about copy + portrait. */
export function HomeMeet() {
  const bio =
    site.about.split(/(?<=[.!?])\s+/).slice(0, 3).join(' ') ||
    "I'm Thanda Manuel, a web developer with over four years of experience building modern, fast and functional websites.";

  return (
    <section id="meet" className="relative scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Rise>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden border border-white/10 bg-white/5">
            <Image
              src="/thanda.jpg"
              alt={`Portrait of ${site.owner}, founder of Brike Web`}
              fill
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover"
              priority={false}
            />
          </div>
        </Rise>

        <Rise delay={0.08}>
          <p className="text-[12px] font-medium tracking-[0.16em] text-white/40 uppercase">
            The person behind Brike Web
          </p>
          <h2 className="mt-4 text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
            Meet {site.owner}
          </h2>
          <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed text-white/60">{bio}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pill pill-volt"
              >
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <p className="mt-6">
            <Link href="/about" className="text-[14px] text-white/55 underline-offset-4 hover:text-white hover:underline">
              Read my story →
            </Link>
          </p>
        </Rise>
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

/** Closing call to action — live site. */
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
