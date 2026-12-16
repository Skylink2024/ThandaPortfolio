'use client';

import { Clock, Mail, MapPin } from 'lucide-react';
import { GlowArc } from '@/components/ui/glow-arc';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { HOURS, HOME, wa } from '@/lib/home-sky';
import { Rise } from './fx';

/** Closing frame: the light arc rises from below like an eclipse. */
export function ContactBand() {
  return (
    <section id="contact" className="relative scroll-mt-24 p-[10px] md:p-[14px]">
      <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-black px-5 pt-24 pb-20 md:rounded-[32px] md:px-10 md:pt-32 md:pb-24">
        <GlowArc direction="up" edge="78%" size="min(140vw, 2000px)" />
        <div aria-hidden className="grid-faint absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]" />
        <div className="relative mx-auto max-w-[980px] text-center">
          <Rise>
            <p className="kicker justify-center">
              <span className="text-white/35">( 03 )</span> Start your project
            </p>
            <h2 className="mt-6 font-display text-[clamp(34px,6.4vw,92px)] leading-[1.05] tracking-[0.04em] text-white [text-shadow:0_0_40px_rgba(140,155,255,.4)]">
              LET&apos;S TALK
            </h2>
            <p className="mx-auto mt-6 max-w-[46ch] text-[17px] leading-relaxed text-white/70">
              Tell us about your business on WhatsApp. You see a design first, and you only pay when you approve it.
            </p>
          </Rise>
          <Rise delay={0.1} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-light !min-h-[54px] !px-7 !text-[16px]" data-cursor="Chat">
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${HOME.email}`} className="pill pill-volt !min-h-[54px] !px-7 !text-[16px]">
              <Mail className="size-[18px]" aria-hidden />
              Email us
            </a>
          </Rise>
          <Rise delay={0.18} className="mx-auto mt-14 grid max-w-[920px] gap-3 text-left md:grid-cols-3">
            <div className="neon-panel rounded-[18px] p-5">
              <WhatsAppIcon className="size-5 text-[#5a6dff]" />
              <p className="mt-3 text-[12.5px] text-white/55">WhatsApp</p>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="text-[17px] font-semibold tracking-[-0.01em] text-white hover:text-[#cdd8ff]">
                {HOME.whatsappDisplay}
              </a>
            </div>
            <div className="neon-panel rounded-[18px] p-5">
              <Clock className="size-5 text-[#5a6dff]" aria-hidden strokeWidth={1.7} />
              <p className="mt-3 text-[12.5px] text-white/55">Hours (SAST)</p>
              <dl className="mt-1 space-y-0.5 text-[14px]">
                {HOURS.map((row) => (
                  <div key={row.day} className="flex justify-between gap-3 whitespace-nowrap">
                    <dt className="text-white/70">{row.day}</dt>
                    <dd className="tabular-nums text-white">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="neon-panel rounded-[18px] p-5">
              <MapPin className="size-5 text-[#5a6dff]" aria-hidden strokeWidth={1.7} />
              <p className="mt-3 text-[12.5px] text-white/55">Studio</p>
              <p className="text-[17px] font-semibold tracking-[-0.01em] text-white">{HOME.location}</p>
              <a href={`mailto:${HOME.email}`} className="mt-1 block text-[14px] text-white/70 hover:text-[#cdd8ff]">
                {HOME.email}
              </a>
            </div>
          </Rise>
        </div>
      </div>
    </section>
  );
}
