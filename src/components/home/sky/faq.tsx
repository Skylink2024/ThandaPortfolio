'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { FAQ, wa } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal, SectionHead } from './reveal';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead id="faq-title" eyebrow="FAQ" title="Questions, answered." />
          <Reveal delay={0.15}>
            <Glass tilt={5} className="mt-10 rounded-[28px] p-6">
              <p className="text-[17px] font-semibold tracking-[-0.02em] text-ink">Still wondering?</p>
              <p className="mt-1 text-[15px] text-ink-2">Message us on WhatsApp during business hours.</p>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn-glass mt-5 bg-ink text-[15px] text-white">
                <WhatsAppIcon className="size-[18px]" />
                Ask a question
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Glass>
          </Reveal>
        </div>
        <ul className="space-y-3 lg:col-span-8">
          {FAQ.map((item, index) => {
            const on = open === index;
            const id = `${base}-${index}`;
            return (
              <li key={item.q}>
                <Reveal delay={index * 0.04}>
                  <Glass className={`rounded-[26px] ${on ? 'glass-strong' : ''}`}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={on}
                        aria-controls={id}
                        onClick={() => setOpen(on ? null : index)}
                        className="flex w-full items-center justify-between gap-6 rounded-[26px] px-6 py-5 text-left md:px-7"
                      >
                        <span className="text-[17.5px] font-semibold tracking-[-0.02em] text-ink md:text-[19px]">{item.q}</span>
                        <motion.span
                          animate={{ rotate: on ? 45 : 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          className="grid size-9 shrink-0 place-items-center rounded-full bg-white/60 text-ink shadow-[inset_0_1px_0_#fff]"
                        >
                          <Plus className="size-4" aria-hidden />
                        </motion.span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {on ? (
                        <motion.div
                          id={id}
                          initial={{ height: 0, opacity: 0, filter: 'blur(6px)' }}
                          animate={{ height: 'auto', opacity: 1, filter: 'blur(0px)' }}
                          exit={{ height: 0, opacity: 0, filter: 'blur(6px)' }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[60ch] px-6 pb-6 text-[16px] leading-relaxed text-ink-2 md:px-7">{item.a}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </Glass>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
