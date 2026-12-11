'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/** A hairline that tracks the page, so scrolling is felt from the first pixel. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-orange"
    />
  );
}
