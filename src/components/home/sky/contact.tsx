'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { HOURS, HOME, wa } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal } from './reveal';

export function ContactBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="relative scroll-mt-24 px-3 py-10 md:px-6 md:py-16">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[40px] bg-sky-deep shadow-[0_40px_100px_-40px_rgba(8,52,120,.6)] md:rounded-[48px]">
        <motion.div style={{ y }} className="absolute inset-[-14%_0] will-change-transform">
          <Image
            src="/images/sky-above.webp"
            alt=""
            fill
            sizes="(min-width: 1320px) 1320px, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="relative grid gap-6 p-4 py-16 md:p-10 md:py-24 lg:grid-cols-12 lg:p-14 lg:py-28">
          <div className="px-3 lg:col-span-6 lg:px-2">
            <Reveal>
              <p className="eyebrow">Start your project</p>
              <h2 id="contact-title" className="mt-3 text-[clamp(40px,5.6vw,78px)] leading-[1] font-semibold tracking-[-0.05em] text-ink [text-shadow:0_2px_24px_rgba(255,255,255,.45)]">
                Let&apos;s put your
                <br />
                business online.
              </h2>
              <p className="mt-5 max-w-[38ch] text-[18px] leading-relaxed text-ink/90">
                Tell us about your business on WhatsApp. We&apos;ll recommend the right package and send you a quote.
              </p>
              <a
                href={wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass mt-8 min-h-[58px] bg-ink px-7 text-[17px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_16px_36px_-14px_rgba(10,37,64,.8)]"
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <Glass tilt={4} className="glass-strong rounded-[32px] p-7 md:p-8">
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-ink shadow-[inset_0_1px_0_#fff]">
                      <WhatsAppIcon className="size-5" />
                    </span>
                    <div>
                      <p className="text-[13px] text-ink-3">WhatsApp</p>
                      <a href={wa()} target="_blank" rel="noopener noreferrer" className="text-[19px] font-semibold tracking-[-0.02em] text-ink hover:text-azure">
                        {HOME.whatsappDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-ink shadow-[inset_0_1px_0_#fff]">
                      <Mail className="size-5" aria-hidden strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="text-[13px] text-ink-3">Email</p>
                      <a href={`mailto:${HOME.email}`} className="text-[17px] font-medium text-ink hover:text-azure">
                        {HOME.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-ink shadow-[inset_0_1px_0_#fff]">
                      <MapPin className="size-5" aria-hidden strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="text-[13px] text-ink-3">Studio</p>
                      <p className="text-[17px] font-medium text-ink">{HOME.location}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-ink shadow-[inset_0_1px_0_#fff]">
                      <Clock className="size-5" aria-hidden strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] text-ink-3">Hours (SAST)</p>
                      <dl className="mt-1 space-y-1">
                        {HOURS.map((row) => (
                          <div key={row.day} className="flex justify-between gap-3 text-[14px] sm:text-[15.5px]">
                            <dt className="text-ink/80">{row.day}</dt>
                            <dd className="font-medium text-ink tabular-nums">{row.time}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                </ul>
              </Glass>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
