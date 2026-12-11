'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Black field with abstract orange light. It drifts as you scroll, so the glass catches it. */
export function SkyBackdrop() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const still = !!reduced;
  const ember = useTransform(scrollY, [0, 1800], [0, still ? 0 : -260]);
  const arc = useTransform(scrollY, [0, 1800], [0, still ? 0 : 180]);
  const bloom = useTransform(scrollY, [0, 2400], [0, still ? 0 : -120]);

  return (
    <div aria-hidden="true" className="home-field pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.span className="wash wash-ember" style={{ y: ember }} />
      <motion.span className="wash wash-arc" style={{ y: arc }} />
      <motion.span className="wash wash-bloom" style={{ y: bloom }} />
      <span className={still ? 'wash wash-thread' : 'wash wash-thread wash-drift'} />
    </div>
  );
}
