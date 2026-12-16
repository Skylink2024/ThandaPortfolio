'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { wa } from '@/lib/home-sky';

/** Appears after the hero, hides near the contact eclipse. */
export function FloatWa() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, 'change', (value) => {
    const contact = document.getElementById('contact');
    const near = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.85 : false;
    setShow(value > window.innerHeight * 0.85 && !near);
  });

  return (
    <AnimatePresence>
      {show ? (
        <motion.a
          href={wa()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (opens in a new tab)"
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-white text-black shadow-[0_0_0_6px_rgba(90,109,255,.18),0_0_40px_-4px_rgba(90,109,255,.9)] md:right-7 md:bottom-7"
          data-cursor="Chat"
        >
          <WhatsAppIcon className="size-6" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
