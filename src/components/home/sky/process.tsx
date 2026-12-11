'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { PROCESS } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal, SectionHead } from './reveal';

export function Process() {
  const rail = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start 0.85', 'end 0.35'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const left = useTransform(progress, [0, 1], ['0%', '100%']);
  const fill = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section id="process" aria-labelledby="process-title" className="relative scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          id="process-title"
          eyebrow="Process"
          title="Four calm steps to launch."
          intro="Handled over WhatsApp, so you always know what happens next."
          center
        />
        <div ref={rail} className="relative mt-16 lg:mt-24">
          <div
            aria-hidden="true"
            className="absolute top-0 left-[27px] h-full w-[6px] rounded-full bg-white/40 shadow-[inset_0_1px_2px_rgba(8,52,120,.2)] lg:top-[27px] lg:right-[12.5%] lg:left-[12.5%] lg:h-[6px] lg:w-auto"
          >
            <motion.div style={{ scaleX: fill }} className="absolute inset-0 hidden origin-left rounded-full bg-gradient-to-r from-white to-white/70 lg:block" />
            <motion.div style={{ scaleY: fill }} className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-white to-white/70 lg:hidden" />
            <motion.div style={{ left }} className="absolute top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <div className="lens size-9" />
            </motion.div>
          </div>
          <ol className="grid gap-5 lg:grid-cols-4 lg:gap-6">
            {PROCESS.map((step, index) => (
              <li key={step.n} className="relative pl-[76px] lg:pt-[84px] lg:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 grid size-[60px] place-items-center rounded-full bg-gradient-to-br from-white/95 to-white/55 text-[17px] font-semibold text-azure tabular-nums shadow-[inset_0_1px_0_#fff,0_10px_24px_-10px_rgba(8,52,120,.55)] lg:left-1/2 lg:-translate-x-1/2"
                >
                  {step.n}
                </span>
                <Reveal delay={index * 0.08} className="h-full">
                  <Glass tilt={6} className="h-full rounded-[28px] p-6 lg:p-7 lg:text-center">
                    <h3 className="text-[21px] font-semibold tracking-[-0.03em] text-ink">{step.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{step.text}</p>
                  </Glass>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
