'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { wa } from '@/lib/home-sky';
import { cn } from '@/lib/cn';
import { Rise, SplitTitle } from './fx';

const FAQ = [
  {
    q: 'What kind of businesses do you work with?',
    a: 'Small businesses in Cape Town and across South Africa, such as restaurants, cafés, salons, barbers, shops, studios and clinics.',
  },
  {
    q: 'What does a website include?',
    a: 'Mobile-friendly pages with your menu or services, opening hours, a Google map, WhatsApp, call and email buttons, and booking links where you need them.',
  },
  {
    q: 'Will my website work on phones?',
    a: 'Yes. Every site is designed mobile-first, because that is where most customers will find you.',
  },
  {
    q: 'Do you also handle social media?',
    a: 'Yes. We can set up your profiles and design posts so they match your new website.',
  },
  {
    q: 'How much does it cost?',
    a: 'Plans start at R2,500 once-off. There is no deposit. You see the design first and only pay when you approve it. Message us on WhatsApp for a quote.',
  },
  {
    q: 'How do I get started?',
    a: 'Message +27 65 529 9753 on WhatsApp. We reply Monday to Friday 08:00–17:00 and Saturday 09:00–13:00 (SAST).',
  },
] as const;

export function FaqBand() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="faq" className="relative scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker">
            <span className="text-white/35">( 06 )</span> FAQ
          </p>
          <SplitTitle
            text="Questions, answered."
            accent="answered"
            className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white"
          />
          <Rise delay={0.15}>
            <div className="glass-dark mt-10 rounded-[24px] p-6">
              <p className="text-[17px] font-semibold tracking-[-0.02em] text-white">Still wondering?</p>
              <p className="mt-1 text-[14.5px] text-white/60">Message us on WhatsApp during business hours.</p>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-light mt-5 !min-h-[44px] !text-[14px]" data-cursor="Ask">
                <WhatsAppIcon className="size-[17px]" />
                Ask a question
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Rise>
        </div>
        <ul className="space-y-3 lg:col-span-8">
          {FAQ.map((item, i) => {
            const on = open === i;
            const id = `${base}-${i}`;
            return (
              <li key={item.q}>
                <Rise delay={i * 0.04}>
                  <div className={cn('glass-dark rounded-[22px] transition-[border-color,box-shadow] duration-500', on && '!border-[#5a6dff]/40 shadow-[0_0_40px_-12px_rgba(90,109,255,.6)]')}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={on}
                        aria-controls={id}
                        onClick={() => setOpen(on ? null : i)}
                        className="flex w-full items-center gap-5 rounded-[22px] px-6 py-5 text-left md:px-7"
                      >
                        <span className="font-wide text-[11px] text-white/40">0{i + 1}</span>
                        <span className="flex-1 text-[16.5px] font-medium tracking-[-0.015em] text-white md:text-[18px]">{item.q}</span>
                        <motion.span
                          animate={{ rotate: on ? 45 : 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          className={cn('grid size-9 shrink-0 place-items-center rounded-full transition-colors', on ? 'bg-white text-black' : 'bg-white/10 text-white')}
                        >
                          <Plus className="size-4" aria-hidden />
                        </motion.span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {on ? (
                        <motion.div
                          id={id}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[62ch] px-6 pb-6 text-[15.5px] leading-relaxed text-white/60 md:pr-7 md:pl-[66px]">{item.a}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Rise>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
