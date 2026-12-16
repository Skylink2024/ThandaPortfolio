'use client';

import Image from 'next/image';
import { Compass, MapPin, MessageCircle, Smartphone } from 'lucide-react';
import { useRef } from 'react';
import { GlowArc } from '@/components/ui/glow-arc';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { Rise, SplitTitle } from './fx';

const REASONS = [
  {
    title: 'Mobile-first, always',
    text: 'Designed for the phone in your customer’s hand first, then refined for tablet and desktop.',
    Icon: Smartphone,
  },
  {
    title: 'Built to bring enquiries',
    text: 'WhatsApp, call and booking buttons placed where people are ready to act, not hidden in a footer.',
    Icon: MessageCircle,
  },
  {
    title: 'No deposit. Pay when you love it',
    text: 'You see the design first. You only pay once you approve it. Plans start at R2,500 once-off.',
    Icon: Compass,
  },
  {
    title: 'Local and reachable',
    text: 'A Cape Town studio you can message on WhatsApp during business hours, before and after launch.',
    Icon: MapPin,
  },
] as const;

/** Studio photo with a soft light arc, beside four reasons. */
export function Why() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.why-photo img',
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="why" className="relative scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Rise className="lg:col-span-6">
          <div className="why-photo relative aspect-[4/3.6] overflow-hidden rounded-[28px] border border-white/10 bg-black">
            <div className="absolute inset-[-9%_0]">
              <Image
                src="/images/studio-blue.webp"
                alt="A laptop and phone glowing blue on a dark desk in a studio at night"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                quality={85}
                className="object-cover"
              />
            </div>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(3,3,6,.85))]" />
            <GlowArc direction="up" edge="86%" size="min(120%, 900px)" className="opacity-80 mix-blend-screen" />
            <p className="absolute bottom-6 left-6 right-6 text-[15px] font-medium text-white/85">
              Designed and built in Cape Town, one WhatsApp message away.
            </p>
          </div>
        </Rise>
        <div className="lg:col-span-6">
          <p className="kicker">
            <span className="text-white/35">( 03 )</span> Why Brike Web
          </p>
          <SplitTitle
            text="A small studio. Serious websites."
            accent="Serious"
            className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white"
          />
          <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-white/60">
            Built around what small businesses actually need: being easy to find, easy to trust and easy to contact.
          </p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <li key={reason.title} className="bg-[#07080e] p-6">
                <reason.Icon className="size-5 text-[#5a6dff]" aria-hidden strokeWidth={1.7} />
                <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.02em] text-white">{reason.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/60">{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
