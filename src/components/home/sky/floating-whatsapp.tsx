'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { wa } from '@/lib/home-sky';
import { Glass } from './glass';

export function SkyWhatsApp() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, 'change', (value) => {
    const contact = document.getElementById('contact');
    const nearContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
    setShow(value > window.innerHeight * 0.8 && !nearContact);
  });

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.6, y: 20, filter: 'blur(8px)' }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="fixed right-5 bottom-5 z-40 md:right-7 md:bottom-7"
        >
          <Glass
            as="a"
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp (opens in a new tab)"
            className="glass-strong grid size-[60px] place-items-center rounded-full text-ink"
          >
            <WhatsAppIcon className="size-7" />
          </Glass>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
