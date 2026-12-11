'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Black field with orange stripes below the hero. They drift as you scroll, so the glass catches them. */
export function SkyBackdrop() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1800], [0, reduced ? 0 : -120]);

  return (
    <div aria-hidden="true" className="home-field pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div className="stripe-field" style={{ y }} />
    </div>
  );
}
