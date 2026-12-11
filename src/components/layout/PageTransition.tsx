'use client';

import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { duration, ease } from '@/lib/motion';

export interface PageTransitionProps {
  children: React.ReactNode;
  /** Vertical shift. Off on the homepage so fixed glass stays pinned to the viewport. */
  shift?: boolean;
}

export function PageTransition({ children, shift = true }: PageTransitionProps) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={reduced ? false : shift ? { opacity: 0, y: 8 } : { opacity: 0 }}
      animate={shift ? { opacity: 1, y: 0 } : { opacity: 1 }}
      transition={{ duration: duration.base + 0.05, ease: ease.out }}
    >
      {children}
    </motion.div>
  );
}
