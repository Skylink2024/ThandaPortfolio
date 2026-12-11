'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Compass, MapPin, MessageCircle, Smartphone } from 'lucide-react';
import { useRef } from 'react';
import { STATEMENT, WHY } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal } from './reveal';

const ICONS = [Smartphone, MessageCircle, Compass, MapPin] as const;

function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const opacity = useTransform(progress, [start, start + 1.5 / total], [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = STATEMENT.split(' ');

  return (
    <section id="why" aria-labelledby="why-title" className="relative px-5 pt-32 pb-24 md:px-8 md:pt-44 md:pb-36">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="why-title" className="eyebrow text-center">
          Why Brike Web
        </h2>
        <p
          ref={ref}
          className="mx-auto mt-6 max-w-[22ch] text-center text-[clamp(32px,5vw,72px)] leading-[1.05] font-semibold tracking-[-0.045em] text-ink md:max-w-[26ch]"
        >
          {words.map((word, index) => (
            <Word key={`${word}-${index}`} word={word} index={index} total={words.length} progress={scrollYProgress} />
          ))}
        </p>
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {WHY.map((item, index) => {
            const Icon = ICONS[index] ?? Smartphone;
            return (
              <Reveal key={item.title} delay={index * 0.07}>
                <Glass tilt={6} className="h-full rounded-[28px] p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white/60 text-azure shadow-[inset_0_1px_0_#fff,0_8px_18px_-10px_rgba(8,52,120,.5)]">
                    <Icon className="size-[22px]" aria-hidden strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.03em] text-ink">{item.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{item.text}</p>
                </Glass>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
