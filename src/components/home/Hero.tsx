'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center overflow-hidden text-white">
      <div aria-hidden="true" className="hero-glow absolute inset-0" />
      <div aria-hidden="true" className="hero-glow-orb top-[18%] right-[8%]" />

      <motion.div
        className="container-brike relative z-[1] max-w-4xl py-32"
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-micro text-orange">Cape Town</p>
        <h1 className="mt-6 max-w-[11ch] text-[clamp(3.4rem,8.8vw,7.6rem)] leading-[0.9] font-medium tracking-[-0.055em]">
          Your website first.
        </h1>
        <p className="mt-6 max-w-xl text-[clamp(1.35rem,2.4vw,2rem)] leading-snug font-medium tracking-[-0.03em] text-white/70">
          You pay when you <span className="accent-word on-dark">love</span> it.
        </p>
        <div className="mt-10">
          <Button
            href="/build"
            size="lg"
            icon={<ArrowRight className="size-4" />}
            iconPosition="right"
          >
            Design my website
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
